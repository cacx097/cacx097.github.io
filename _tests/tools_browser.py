"""Measure every sitemap entry locally and exercise the three calculators in Chromium."""
import struct
import sys
from pathlib import Path
from xml.etree import ElementTree

import pymupdf
from playwright.sync_api import expect, sync_playwright

from chromium import ORIGIN, ROOT, errors, g4, inspect, local, watch


def payroll(page):
    page.select_option('#mode', 'salary')
    page.fill('#monthly', '2884000')
    assert '14,410원' in page.text_content('#cuts')
    page.select_option('#mode', 'business')
    for rate, gross, net in [('22', '1000000', '978,000원'), ('33', '1000000', '967,000원'),
                             ('medical', '33333', '33,333원'), ('medical', '33334', '32,234원')]:
        page.select_option('#rate', rate)
        page.fill('#monthly', gross)
        assert page.inner_text('#net') == net
        inspect(page, '사업소득 ' + rate)
    page.fill('#monthly', '0')
    assert page.is_disabled('#text') and page.is_disabled('#picture') and not page.inner_text('#net')
    page.click('button[type=reset]')
    expect(page.locator('#gross')).to_have_text('세전 2,236,300원')
    inspect(page, '급여 초기화')


def photo(page):
    assert page.inner_text('#count') == '30장 · 5열 6행'
    assert '413 x 531 px' in page.inner_text('#pixels')
    page.select_option('#stock', '101.6,152.4')
    page.fill('#w', '210')
    page.wait_for_selector('#save:disabled')
    assert page.is_disabled('#print') and page.is_hidden('#sheet')
    page.select_option('#preset', '35,45')
    page.wait_for_selector('#save:enabled')
    # Use a local image, never a personal photo. Check the printed sheet, not just its label.
    page.set_input_files('#file', ROOT / 'tools/preview.png')
    expect(page.locator('#fileStatus')).to_contain_text('1200 x 630')
    with page.expect_download() as download:
        page.click('#save')
    data = download.value.path().read_bytes()
    assert struct.unpack_from('>II', data, 16) == (1200, 1800)
    assert data.count(b'pHYs') == 1 and struct.unpack_from('>IIB', data, 41) == (11811, 11811, 1)
    with pymupdf.open(stream=page.pdf(prefer_css_page_size=True), filetype='pdf') as pdf:
        assert len(pdf) == 1
        box = pdf[0].rect
        assert abs(box.width - 288) < 1 and abs(box.height - 432) < 1, box
        assert pdf[0].get_images()
    inspect(page, '인화지 4 x 6')


def quote(page):
    assert page.inner_text('#sum') == '1,100,000원'
    assert page.inner_text('#tax') == '부가세 100,000원 · 절사 차액 1원 보정'
    assert '14,285원 + 1원 = 14,286원' in page.inner_text('#rows')
    # Deny clipboard access in the test page and verify the manual copy fallback.
    page.evaluate("Object.defineProperty(navigator, 'clipboard', {value: undefined})")
    page.click('#copy')
    table = page.locator('#feedback textarea').input_value().splitlines()
    assert table[1:] == ['1\t142858\t142858\t14286\t157144\t1', '6\t142857\t857142\t85714\t942856\t0']
    page.select_option('#basis', 'unit')
    assert '차액 5원 보정' in page.inner_text('#tax')
    assert '57,142원 + 2원 = 57,144원' in page.inner_text('#rows')
    assert '28,571원 - 1원 = 28,570원' in page.inner_text('#rows')
    inspect(page, '낱개 보정')
    page.fill('#total', '999999999999')
    page.fill('#count', '1000000')
    assert page.inner_text('#sum') == '1,099,999,999,998원'
    inspect(page, '견적 최댓값')
    page.fill('#count', '0')
    assert page.is_disabled('#copy') and not page.inner_text('#sum')


def run(browser, width, shots):
    with browser.new_context(locale='ko-KR', viewport={'width': width, 'height': 844},
                             service_workers='block', is_mobile=width < 600, has_touch=width < 600) as ctx:
        ctx.route('**/*', local)
        page = watch(ctx, ORIGIN)
        urls = [loc.text for loc in ElementTree.parse(ROOT / 'sitemap.xml').findall('{*}url/{*}loc')]
        assert len(urls) == len(set(urls)) and ORIGIN + '/' in urls
        for url in urls:
            page.goto(url)
            page.evaluate('document.fonts.ready')
            sizes = page.evaluate('[innerWidth, document.documentElement.scrollWidth, document.body.scrollWidth]')
            assert sizes[0] == width and max(sizes) == width, (url, sizes)
            assert not errors, errors
        print(f'{width}px 사이트맵 {len(urls)}쪽 가로 넘침 0px')
        for directory, check in [('paycheck', payroll), ('photo', photo), ('quote', quote)]:
            page.goto(ORIGIN + '/')
            inspect(page, '계산실')
            if shots:
                page.screenshot(path=shots / f'home-{width}.png')
            page.click(f'#tools a[href="{directory}/"]')
            page.wait_for_url(ORIGIN + '/' + directory + '/')
            inspect(page, directory)
            if shots:
                page.screenshot(path=shots / f'{directory}-{width}.png')
            check(page)
        assert not errors, errors
        print(f'{width}px 급여, 인화지 PDF와 PNG, 견적표 복사 및 입력 오류 처리 통과')


if __name__ == '__main__':
    folder = Path(sys.argv[1]) if len(sys.argv) > 1 else None
    with sync_playwright() as pw:
        browser = pw.chromium.launch(headless=True, args=['--mute-audio', '--disable-background-networking',
                                                          '--enable-unsafe-swiftshader'])
        for size in (320, 360, 1280):
            run(browser, size, folder)
        browser.close()
    g4()
