"""영문 체험. 저장소 루트에서 python -B -X utf8 _tests/en_pack.py (Playwright, PyMuPDF)."""
from datetime import date, timedelta
from pathlib import Path
from urllib.parse import urlsplit

import pymupdf
from playwright.sync_api import sync_playwright

from chromium import ROOT, ORIGIN, errors, g4, inspect, local, watch


def expect(page, **expected):
    for name, value in expected.items():
        actual = page.locator('#' + name).inner_text()
        assert actual == value, (page.url, name, actual, value)


def pdf(page, amount, total, lines, size):
    assert page.locator('dialog[open]').count() == 1
    assert page.locator('.signatures svg').count() == 2
    assert page.locator('#lines > div').count() == lines
    assert page.locator('dialog').evaluate('d => d.scrollWidth <= d.clientWidth')
    expect(page, pdfFee=amount, pdfTotal=total)
    inspect(page, f'주문서 {lines}건')
    data = page.pdf(format=size, print_background=True)
    with pymupdf.open(stream=data, filetype='pdf') as doc:
        assert len(doc) == 1, len(doc)
        text = doc[0].get_text()
        for token in ('Change order', 'Client', 'Freelancer', 'Sample signatures only.', amount, total):
            assert token in text, (token, text)
        assert all(t not in text for t in ('Gumroad', 'Print / Save PDF', 'Reset sample', 'Add change'))
        assert text.count(' h at ') == lines, text
        raster = doc[0].get_pixmap()
        assert raster.pixel(raster.width // 2, raster.height - 70) == (255, 255, 255)


def order(page):
    page.click('#more')
    expect(page, fee='$480')
    page.click('#less')
    expect(page, fee='$360')
    page.click('#preview')
    page.wait_for_selector('dialog[open]')
    assert not urlsplit(page.url).fragment
    pdf(page, '$360.00', '$2,760.00', 1, 'A4')
    page.evaluate("window.addEventListener('beforeprint', () => {window.printStarted = true}, {once:true})")
    page.click('#print')
    assert page.evaluate("window.printStarted === true")
    page.click('#edit')
    inspect(page, '변경 주문')
    page.click('#add')
    page.locator('.hours').last.fill('1.25')
    page.locator('.rate').last.fill('95.50')
    page.locator('.days').last.fill('3')
    page.locator('select').last.select_option(label='Print proof')
    expect(page, total='$479.38', newTotal='$2,879.38', delay='5')
    page.click('#preview')
    assert 'Print proof' in page.inner_text('#lines')
    pdf(page, '$479.38', '$2,879.38', 2, 'Letter')
    page.keyboard.press('Escape')
    page.locator('.remove').last.click()
    for _ in range(4):
        page.click('#add')
    assert page.is_disabled('#add')
    page.click('#preview')
    pdf(page, '$840.00', '$3,240.00', 5, 'Letter')
    page.click('#close')
    page.click('#reset')
    page.fill('.hours', '0')
    assert page.is_disabled('#preview')
    inspect(page, '시간 오류')
    page.fill('.hours', '0.01')
    page.fill('.rate', '0.01')
    assert page.is_disabled('#preview')
    inspect(page, '1센트 미만')
    page.click('#reset')
    expect(page, total='$360.00', count='1 of 5 changes')
    page.click('header .buy')
    page.fill('#rate', '0')
    assert not page.locator('#preview').get_attribute('href')
    inspect(page, '요율 오류')
    page.fill('#rate', '110.50')
    page.fill('#hours', '2.5')
    page.click('#preview')
    page.wait_for_selector('dialog[open]')
    expect(page, pdfFee='$276.25', pdfTotal='$2,676.25')
    page.click('#close')
    page.click('footer a')


def invoice(page):
    expect(page, balance='$500.00', overdue='$500.00', status='7 days overdue')
    page.fill('#paid', '450.05')
    expect(page, balance='$349.95', overdue='$349.95')
    today = date.fromisoformat(page.evaluate("new Date().toLocaleDateString('sv-SE')"))
    for offset, status in ((-1, '1 day overdue'), (0, 'Due today'), (2, 'Due in 2 days')):
        page.fill('#due', (today + timedelta(days=offset)).isoformat())
        expect(page, overdue='$349.95' if offset < 0 else '$0.00', status=status)
        inspect(page, status)
    page.click('#settle')
    expect(page, status='Paid in full', balance='$0.00', overdue='$0.00')
    assert page.is_disabled('#settle')
    inspect(page, '완납')
    page.fill('#invoice', '700')
    expect(page, status='Overpaid by $100.00')
    inspect(page, '초과 입금')
    page.fill('#due', '')
    assert page.is_disabled('#settle')
    inspect(page, '날짜 없음')
    page.click('#reset')
    expect(page, balance='$500.00', status='7 days overdue')


def tax(page):
    expect(page, hourly='$50.00', profit='$2,000.00', target='$500.00', gap='$300.00')
    page.fill('#percent', '30')
    page.fill('#hours', '25')
    expect(page, hourly='$80.00', target='$600.00', gap='$400.00')
    page.fill('#saved', '600')
    expect(page, gap='$0.00')
    inspect(page, '적립 달성')
    page.fill('#income', '200')
    expect(page, hourly='-$8.00', profit='-$200.00', target='$0.00', gap='$0.00')
    inspect(page, '손실과 초과 적립')
    for name, value in [('hours', '0'), ('percent', '100.01'), ('costs', '-1'), ('income', '2.001')]:
        page.click('#reset')
        page.fill('#' + name, value)
        expect(page, hourly='Check inputs')
        inspect(page, name + ' 오류')
    page.click('#reset')
    expect(page, hourly='$50.00', gap='$300.00')


def run(browser, width, height, offline):
    origin = ROOT.as_uri() if offline else ORIGIN
    hub = origin + '/en-pack/index.html'
    with browser.new_context(viewport=dict(width=width, height=height), locale='en-US',
                             is_mobile=width < 600, has_touch=width < 600, offline=offline,
                             timezone_id='America/New_York', service_workers='block') as ctx:
        if not offline:
            ctx.route('**/*', local)
        page = watch(ctx, origin)
        requests = []
        ctx.on('request', lambda req: requests.append((req.url, req.resource_type)))
        page.goto(hub if offline else origin + '/en-pack/')
        assert page.evaluate('navigator.onLine') != offline
        inspect(page, '허브')
        assert page.locator('.future article').count() == 3
        expect(page, upcoming='Coming Jan 4')
        assert 'Planned price $59' in page.inner_text('#bundles')
        assert '$39 once' in page.inner_text('#bundles')
        assert page.locator('.future a, #bundles article:nth-child(2) a').count() == 0
        assert page.locator('a.try').count() == 3
        assert page.locator('#preview').evaluate('el => el.getBoundingClientRect().bottom <= innerHeight')
        if offline:
            order(page)
        else:
            page.fill('#hours', '4.5')
            page.click('#preview')
            page.wait_for_selector('dialog[open]')
            expect(page, pdfFee='$540.00')
            assert not urlsplit(page.url).fragment
            page.click('#close')
            page.click('header .buy')
        for i, action in enumerate((None, invoice, tax)):
            page.locator('.try').nth(i).click()
            page.wait_for_selector('.panel')
            inspect(page, page.title())
            assert page.locator('.offer a').count() == 1
            if offline and action:
                action(page)
            if i == 0 and offline:
                page.fill('.hours', '999')
                page.fill('.rate', '9999')
                expect(page, total='$9,989,001.00')
                inspect(page, '최대 입력')
            page.click('header .buy')
            page.wait_for_url(hub)
        assert len(ctx.pages) == 1
        allowed = {'index.html', 'change-order-demo.html', 'invoice-demo.html', 'tax-profit-demo.html'}
        for url, kind in requests:
            assert kind == 'document' and url.startswith(origin + '/en-pack/'), (url, kind)
            assert url == origin + '/en-pack/' or Path(urlsplit(url).path).name in allowed, url
            assert not urlsplit(url).query and not urlsplit(url).fragment, url
        assert not errors, errors
        print(width, height, '오프라인' if offline else '로컬 응답', '왕복 성공, 문서', len(requests),
              '외부 요청, 오류, 가로 넘침 0')


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(headless=True, args=['--mute-audio', '--disable-background-networking'])
        print('Chromium', browser.version)
        for size in ((390, 844), (1280, 720), (360, 640)):
            for offline in (True, False):
                run(browser, *size, offline)
        browser.close()
    assert not errors, errors
    g4()
