"""저장소 루트에서 python -B -X utf8 _tests/chromium.py (Playwright Chromium)."""
import json
import os
import re
import subprocess
import sys
from pathlib import Path
from tempfile import TemporaryDirectory
from urllib.parse import urlparse

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
HUB = (ROOT / 'solo-pack/index.html').as_uri()
DEMOS = {'quote', 'bill', 'tax', 'payroll', 'match', 'bookkeep'}
KIT_DIRS = {'solo-pack'} | {name + '-demo' for name in DEMOS}
EN_DESKS = {
    'change-order-demo.html': 'client-scope-change-order-desk',
    'invoice-demo.html': 'invoice-to-paid-desk',
    'tax-profit-demo.html': 'freelance-tax-profit-desk',
}
GUMROAD = 'https://cacx.gumroad.com/l/'
ORIGIN = 'https://cacx097.github.io'
ONESTORE = ['moving-block-puzzle', 'stardust-bakery', 'ipo-ant-tycoon']
POLICIES = ['privacy.html', 'odd-shop/privacy.html']
SDK = 'https://h5sdk.onestore.net/lib/v1.2.0/onestore-h5-sdk.min.js'
errors = []
samples = {}


def watch(context, origin, sdk_mode=None):
    def sdk_request(req):
        return (sdk_mode in ('ready', 'cancel', 'blocked') and req.url == SDK
                and (req.method, req.resource_type) in {('HEAD', 'fetch'), ('GET', 'script')}
                and req.frame.url in {ORIGIN + '/' + game + '/' for game in ONESTORE})

    def request(req):
        if not req.url.startswith(origin + '/') and not sdk_request(req):
            errors.append(('외부 요청', req.url))
        if req.url.split('/')[-2] in KIT_DIRS | {'en-pack'} and req.resource_type != 'document':
            errors.append(('별도 리소스', req.url))
        if (req.method != 'GET' and not sdk_request(req)) or req.post_data:
            errors.append(('요청 내용', req.url))
        # Chromium은 파일로 연 정책 문서의 로컬 CSS에 빈 Referer를 붙인다.
        empty_file_referrer = req.url == (ROOT / 'site.css').as_uri() and req.headers.get('referer') == ''
        if 'referer' in req.headers and not empty_file_referrer:
            errors.append(('출처', req.url, req.headers['referer']))

    def console(message):
        if message.type == 'error':
            errors.append(('콘솔', message.text))

    def failed(req):
        if sdk_request(req):
            if sdk_mode == 'cancel' and req.method == 'GET' and req.failure == 'net::ERR_ABORTED':
                return
            if sdk_mode == 'blocked' and req.method == 'HEAD' and req.failure == 'net::ERR_BLOCKED_BY_CLIENT.Inspector':
                return
        errors.append(('실패', req.url, req.failure))

    context.on('request', request)
    context.on('requestfailed', failed)
    context.on('console', console)
    context.add_init_script("""addEventListener('securitypolicyviolation', e =>
      console.error('CSP ' + e.violatedDirective + ' ' + e.blockedURI))""")
    page = context.new_page()
    page.on('pageerror', lambda error: errors.append(('실행', str(error))))
    page.on('websocket', lambda ws: errors.append(('소켓', ws.url)))
    page.set_default_timeout(12000)
    return page


def inspect(page, name):
    page.evaluate('() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)))')
    issues = page.evaluate("""() => {
      const root = document.documentElement
      const issues = []
      if (root.scrollWidth > innerWidth || document.body.scrollWidth > innerWidth)
        issues.push('가로 넘침 ' + root.scrollWidth + '/' + innerWidth)
      for (const el of document.querySelectorAll('input, select, button, a[href]')) {
        if (!el.getClientRects().length) continue
        if (!(el.labels?.length || el.innerText.trim() || el.ariaLabel || el.hasAttribute('aria-labelledby')))
          issues.push('이름 누락 ' + el.outerHTML.slice(0, 100))
      }
      for (const el of document.querySelectorAll('[aria-labelledby],[aria-describedby]')) {
        for (const attr of ['aria-labelledby', 'aria-describedby']) {
          for (const id of (el.getAttribute(attr) || '').split(' '))
            if (id && !document.getElementById(id)) issues.push('참조 오류 ' + id)
        }
      }
      if (document.querySelector('meta[name="referrer"]')?.content !== 'no-referrer')
        issues.push('referrer')
      return issues
    }""")
    assert not issues, (name, issues)
    assert not errors, errors
    # Chromium은 한 행의 셀을 탭으로 잇는다. 각 셀의 문구를 본문과 함께 독립된 줄로 검사한다.
    text = page.locator('body').inner_text().replace('\t', '\n')
    samples.setdefault(text, name)


def check_print(page, name):
    pdf = page.pdf(prefer_css_page_size=True, print_background=True)
    assert len(re.findall(rb'/Type\s*/Page\b', pdf)) == 1, name
    assert re.search(rb'/MediaBox\s*\[0 0 59[45]\.\d+ 84[12]\.\d+\]', pdf), name


def enter_text(page, field, text):
    field.focus()
    field.select_text()
    page.keyboard.insert_text(text)


def paste_number(page, selector, text):
    field = page.locator(selector)
    field.focus()
    handled = field.evaluate("""(el, text) => {
      const clipboardData = new DataTransfer()
      clipboardData.setData('text/plain', text)
      return !el.dispatchEvent(new ClipboardEvent('paste', {bubbles:true, cancelable:true, clipboardData}))
    }""", text)
    assert handled, selector


def en_pack_polish(browser, width):
    hub = ORIGIN + '/en-pack/index.html'
    with browser.new_context(locale='en-US', is_mobile=True, has_touch=True,
                             viewport={'width': width, 'height': 844}) as context:
        context.route('**/*', local)
        page = watch(context, ORIGIN)
        el = page.locator

        def verify_layout(name):
            assert page.evaluate('innerWidth') == width
            inspect(page, name)
            clipped = el('h1, .primary:visible, .quiet:visible, .cards article, .summary').evaluate_all(
                """items => items.filter(el => {
                  const box = el.getBoundingClientRect()
                  return box.left < 0 || box.right > innerWidth ||
                    (el.clientWidth && el.scrollWidth > el.clientWidth)
                }).map(el => el.textContent.trim())""")
            assert not clipped, (width, name, clipped)
            for button in el('.primary:visible, .quiet:visible').all():
                assert button.bounding_box()['height'] >= 44
                assert button.evaluate("el => getComputedStyle(el).textWrapStyle") == 'balance'

        def verify_links(slugs):
            links = el('a[href^="https://"]').evaluate_all(
                'links => links.map(a => [a.href, a.target, a.rel, a.innerText])')
            assert {url for url, *_ in links} == {GUMROAD + slug for slug in slugs}, links
            for url, target, rel, label in links:
                assert target == '_blank' and rel.split() == ['noopener', 'noreferrer'], url
                if url.endswith(('-retainer-os', '-launch-os')):
                    assert 'editions on Gumroad' in label, url
                else:
                    assert ('$39' if url.endswith('/solo-business-os-bundle') else '$19') in label, url

        def verify_invalid(selector, result, invalid_result, texts):
            for raw in texts:
                paste_number(page, selector, raw)
                assert el(selector).evaluate('field => !field.validity.valid'), raw
                assert el(result).inner_text() == invalid_result and el('#error').inner_text(), raw
                assert not el('#preview:not([disabled]):not([aria-disabled=true]), #settle:enabled').count(), raw

        page.goto(hub)
        verify_layout('영문 체험 허브')
        verify_links([*EN_DESKS.values(), 'solo-business-os-bundle', 'freelance-pricing-retainer-os', 'solo-maker-launch-os'])
        assert el('#hours').evaluate('field => getComputedStyle(field).color') == 'rgb(23, 33, 43)'
        bundle = el('#bundles article').first
        assert 'Invoice to Paid and Tax & Profit' in bundle.inner_text()
        assert 'The Change-Order Desk is sold separately.' in bundle.inner_text()
        assert el('#bundles article').nth(1).locator('a').count() == 0
        assert el('.cards:not(.future) .try').evaluate_all('links => links.map(a => a.getAttribute("href"))') == list(EN_DESKS)
        assert el('#amount').inner_text() == '$360.00'
        verify_invalid('#rate', '#fee', '?', ['-$1.00', 'invalid', '$10,000', '1,20'])
        paste_number(page, '#hours', ' 2.5 ')
        paste_number(page, '#rate', ' $ 1, 234.50 ')
        assert el('#rate').input_value() == '1234.50' and not el('#error').inner_text()
        assert el('#amount').inner_text() == '$3,086.25'
        el('#preview').click()
        el('dialog[open]').wait_for()
        assert el('#pdfFee').inner_text() == '$3,086.25'
        assert el('#pdfTotal').inner_text() == '$5,486.25'
        el('#close').click()
        el('header .buy').click()
        page.wait_for_url(hub)

        for index, (file, slug) in enumerate(EN_DESKS.items()):
            el('.cards:not(.future) .try').nth(index).click()
            page.wait_for_url(ORIGIN + '/en-pack/' + file)
            verify_layout(file)
            verify_links([slug])
            if file == 'change-order-demo.html':
                assert el('#total').inner_text() == '$360.00'
                paste_number(page, '#base', ' $12,\u00a0345.67 ')
                paste_number(page, '.rate', ' $1 234.50 ')
                assert el('#newTotal').inner_text() == '$16,049.17'
                el('#add').click()
                paste_number(page, '.change:last-child .rate', ' $ 2,000.00 ')
                assert el('#total').inner_text() == '$5,703.50'
                verify_invalid('.change:last-child .days', '#total', 'Check inputs', ['-1', '1.5', '366'])
                el('#reset').click()
                assert el('#newTotal').inner_text() == '$2,760.00'
            elif file == 'invoice-demo.html':
                assert el('#balance').inner_text() == '$500.00'
                paste_number(page, '#invoice', ' $1,234.50 ')
                paste_number(page, '#paid', ' $234.25 ')
                assert el('#balance').inner_text() == '$1,000.25'
                verify_invalid('#paid', '#balance', 'Check inputs', ['-1', 'text', '$1,000,000'])
                paste_number(page, '#paid', '0')
                el('#settle').click()
                assert el('#balance').inner_text() == '$0.00' and el('#status').inner_text() == 'Paid in full'
            else:
                assert el('#gap').inner_text() == '$300.00'
                paste_number(page, '#income', '$ 12,345.67 ')
                paste_number(page, '#costs', ' $ 2,345.67 ')
                assert el('#profit').inner_text() == '$10,000.00'
                assert el('#hourly').inner_text() == '$250.00' and el('#gap').inner_text() == '$2,300.00'
                verify_invalid('#percent', '#hourly', 'Check inputs', ['-1', 'text', '100.01'])
                paste_number(page, '#percent', ' 25 ')
                paste_number(page, '#income', '$999,999.99')
                paste_number(page, '#costs', '0')
                paste_number(page, '#hours', '0.01')
                assert el('#hourly').inner_text() == '$99,999,999.00'
                verify_layout('세무 체험 최대 시급')
            el('header .buy').click()
            page.wait_for_url(hub)

    print(f'{width}px 영문 체험 4개 통과, 왕복·상품·붙여넣기·계산·줄바꿈 검사, 오류·외부 요청·넘침 0')


def bill_polish(page):
    el = page.locator
    page.goto(ORIGIN + '/bill-demo/')
    assert [el('#' + part).inner_text() for part in ('supply', 'vat', 'total')] == [
        '1,280,000원', '128,000원', '1,408,000원']
    inspect(page, '청구 체험 기본 화면')
    target = el('#target')
    for amount in (' 967,\u00a0000 원 ', ' ₩ 967 000 원 '):
        enter_text(page, target, amount)
        assert el('#g3').inner_text() == '999,980원' and not el('#err').inner_text(), amount
        target.blur()
        assert target.input_value() == '967,000', amount
    for bad in ('-1원', '0원', '1원2', '9,67원', '금액없음'):
        enter_text(page, target, bad)
        assert target.get_attribute('aria-invalid') == 'true' and el('#err').inner_text(), bad
        assert el('#g3').inner_text() == '금액을 입력해 주세요', bad
    enter_text(page, target, ' 967,000,000,001 원 ')
    assert el('#g3').inner_text() == '한도 초과' and el('#g2').inner_text() != '한도 초과'
    enter_text(page, target, ' 978,000,000,000 원 ')
    # 청구액 1조 원과 실수령액이 같은 더 낮은 청구액이 있다.
    assert el('#g2').inner_text() == '999,999,999,980원'
    inspect(page, '청구 체험 한도 내 금액')
    over = ' 978,000,000,001 원 '
    enter_text(page, target, over)
    target.blur()
    assert target.input_value() == over and target.get_attribute('aria-invalid') == 'true'
    assert el('#g2').inner_text() == '한도 초과' and '1조 원' in el('#err').inner_text()
    inspect(page, '청구 체험 한도 초과')


def match_polish(page):
    el = page.locator
    page.goto(ORIGIN + '/match-demo/')
    assert el('input').count() == 0
    assert el('#rawPeople tr').count() == 12 and el('#rawBank tr').count() == 16
    inspect(page, '입금 대조 체험 기본 화면')
    el('#run').click()
    assert el('#nums dd').all_inner_texts() == ['400,000원', '2명', '1명', '1명', '1건']
    assert el('#nums small').all_inner_texts() == ['8명', '80,000원', '10,000원 부족', '50,000원', '50,000원']
    inspect(page, '입금 대조 체험 첫 결과')


def quote_polish(page):
    el = page.locator
    page.goto(ORIGIN + '/quote-demo/')
    assert el('#nums dd').all_inner_texts() == ['1,800,000원', '180,000원', '1,980,000원']
    inspect(page, '견적 체험 기본 화면')
    price, qty, adjust = el('[data-k=price]').first, el('[data-k=qty]').first, el('#adjust')
    for field, text in ((price, ' ₩ 56,\u00a0000.4 원 '), (qty, ' 24.00 '), (adjust, ' 68,\u00a0000 원 ')):
        enter_text(page, field, text)
        assert el('#nums .main dd').inner_text() == '1,980,000원' and not el('#err').inner_text(), text
        field.blur()
    assert price.input_value() == '56,000' and adjust.input_value() == '68,000'
    for field, good, rejected in (
        (price, '56000', ('-1원', '1원2', '1,00원', '금액없음', ' 100,000,000,000 원 ')),
        (qty, '24', ('-1', '2.001', '0.000000001', '24원', ' 1,000,000,001 ')),
        (adjust, '68000', ('-1원', '1,00원', '금액없음', ' 1,868,001 원 ')),
    ):
        for bad in rejected:
            enter_text(page, field, bad)
            assert el('#print').is_disabled() and el('#err').inner_text(), bad
        enter_text(page, field, good)
        assert el('#print').is_enabled(), good
    enter_text(page, qty, ' 1 ')
    enter_text(page, price, ' 100,000,000,000 원 ')
    assert el('#print').is_disabled() and '견적 합계' in el('#err').inner_text()
    el('#mode').select_option('none')
    enter_text(page, adjust, ' 524,000 원 ')
    assert el('#nums .main dd').inner_text() == '100,000,000,000원'
    inspect(page, '견적 체험 최대 유효 금액')


def check_card_wrapping(page, selector):
    card = page.locator(selector)
    for item in [card.locator('h2'), *card.locator('a').all()]:
        assert item.evaluate('(el) => getComputedStyle(el).textWrapStyle') == 'balance'
        box = item.bounding_box()
        assert 0 <= box['x'] and box['x'] + box['width'] <= page.viewport_size['width']
        if item.get_attribute('href') is not None:
            assert box['height'] >= 44


def hub_polish(page):
    hub_url = ORIGIN + '/solo-pack/'
    page.goto(hub_url)
    inspect(page, '한국어 체험 허브 좁은 화면')
    cards = page.locator('.kits > li')
    rows = page.locator('.cmp tbody tr:not(.pack)')
    expected = [
        ('quote', '견적서 무료 체험', '12,900원', 136149, None),
        ('bill', '청구 키트 무료 체험', '12,900원', 136120, 136128),
        ('match', '입금 대조 무료 체험', '9,900원', 136141, 136143),
        ('tax', '세무자료 무료 체험', '9,900원', 136133, 136136),
        ('payroll', '급여 키트 무료 체험', '12,900원', 136211, None),
        ('bookkeep', '장부 키트 무료 체험', '12,900원', 136233, None),
    ]
    assert cards.count() == rows.count() == len(expected)
    assert page.locator('h1').inner_text() == '실무 키트 6종 무료 체험'
    assert page.locator('h1').evaluate('(el) => getComputedStyle(el).textWrapStyle') == 'balance'
    clipped = page.locator('.hero h1, .hero p, .kits li > *, .cmp tbody th, .cmp tbody td, .cmp a').evaluate_all("""items => {
      const clipped = []
      for (const item of items) {
        const box = item.getBoundingClientRect()
        const text = document.createRange()
        text.selectNodeContents(item)
        const outside = rect => rect.left < Math.max(0, box.left) - 1
          || rect.right > Math.min(innerWidth, box.right) + 1
          || rect.top < box.top - 1 || rect.bottom > box.bottom + 1
        if ([...text.getClientRects()].some(outside)) clipped.push(item.innerText)
      }
      return clipped
    }""")
    assert not clipped, clipped
    for index, (name, label, price, paid, free) in enumerate(expected):
        card, row = cards.nth(index), rows.nth(index)
        check_card_wrapping(page, f'.kits > li:nth-child({index + 1})')
        link = card.get_by_role('link', name=label, exact=True)
        assert row.locator('th').inner_text() == name.upper() + '-KIT'
        assert row.locator('.n').inner_text() == price
        gig = [978073, 978013, 978064, 978051, 978906, 995351][index]
        products = [paid] if free is None else [free, paid]
        assert row.locator('a').last.get_attribute('href') == f'https://kmong.com/gig/{gig}'
        assert row.locator('a').evaluate_all('links => links.slice(0,-1).map(a => a.href)') == [
            f'https://ctee.kr/item/store/{product}' for product in products
        ]
        for store_link in row.locator('a').all():
            assert store_link.bounding_box()['height'] >= 44
        assert link.get_attribute('href') == f'../{name}-demo/index.html'
        link.click()
        page.wait_for_url(f'{ORIGIN}/{name}-demo/index.html')
        page.go_back()
        assert page.url == hub_url
    assert page.locator('.cmp .pack .n').inner_text() == '29,900원'
    assert '등록 준비 중' in page.locator('.cmp .pack').inner_text()
    assert '71,400원' in page.locator('section[aria-labelledby="h-cmp"]').inner_text()
    assert not errors, errors
    print(f'{page.viewport_size["width"]}px 한국어 허브: 6개 체험 링크 왕복, 가격 6개와 크티 링크 9개와 크몽 링크 6개, 버튼 높이와 글자 잘림 검사 통과')


def exercise(page, name):
    el = page.locator
    if name == 'quote':
        assert el('#nums .main dd').inner_text() == '1,980,000원'
        check_print(page, name)
        el('#adjust').fill('0')
        assert el('#nums .main dd').inner_text() == '2,054,800원'
        el('#mode').select_option('vat_incl')
        assert el('#nums .main dd').inner_text() == '1,868,000원'
        el('#add').click()
        assert el('#nums .main dd').inner_text() == '1,968,000원'
        el('[data-del="3"]').click()
        el('[data-k=qty]').first.fill('0')
        assert el('#print').is_disabled() and el('#err').inner_text()
        inspect(page, name + ' 입력 오류')
        el('[data-k=qty]').first.fill('24')
        assert el('#print').is_enabled()
    elif name == 'bill':
        assert el('#total').inner_text() == '1,408,000원'
        check_print(page, name)
        el('#target').fill('0')
        assert el('#target').get_attribute('aria-invalid') == 'true' and el('#err').inner_text()
        inspect(page, name + ' 입력 오류')
        el('#target').fill('967000')
        # 999,980원과 1,000,000원 모두 967,000원이 남는다. 청구서는 최솟값을 고른다.
        assert el('#g3').inner_text() == '999,980원'
        assert '32,980원' in el('#w3').inner_text()
        assert not el('#err').inner_text()
    elif name == 'bookkeep':
        assert el('#gross').inner_text() == '1,000,000원'
        assert el('#held').inner_text() == '33,000원'
        el('#net').fill('0')
        assert el('#err').inner_text()
        inspect(page, name + ' 입력 오류')
        el('#net').fill('967000')
        el('[name=rate][value="2"]').check()
        assert el('#gross').inner_text() != '1,000,000원'
        el('#run').click()
        el('[data-answer=same]').click()
        assert '100,000원' in el('#answered').inner_text()
        inspect(page, name + ' 동일 환불')
        el('#undo').click()
        el('[data-answer=apart]').click()
        assert '70,000원' in el('#answered').inner_text()
    elif name == 'tax':
        assert el('#raw').inner_text() == '3,697,100원'
        el('#run').click()
        assert el('#rows tbody tr').count() == 27
        el('[data-answer=same]').click()
        assert el('#nums dd').first.inner_text() == '2,113,300원'
        inspect(page, name + ' 동일 지출')
        el('#undo').click()
        el('[data-answer=apart]').click()
        assert el('#nums dd').first.inner_text() == '2,223,300원'
    elif name == 'payroll':
        # 2027년 1월 예시. 총액과 보험료부터 고정해 다른 공제의 오류가 상쇄되지 않게 한다.
        assert el('#slip tr.sum td').all_inner_texts() == ['1,177,000', '121,710']
        assert el('#slip tr').filter(has_text='고용보험').locator('td').all_inner_texts() == [
            '11,770', '월 보수 1,177,000원의 1.0%']
        assert el('.take b').inner_text() == '1,055,290원'
        el('[data-pick=short]').click()
        assert el('#nums dd').first.inner_text() == '0원'
        inspect(page, name + ' 단시간')
        el('[data-pick=min]').click()
        initial = el('.take b').inner_text()
        el('#cal button').first.click()
        assert el('.take b').inner_text() != initial
    elif name == 'match':
        el('#run').click()
        assert el('#nums dd').nth(1).inner_text() == '2명'
        inspect(page, name + ' 대조')
        el('[data-value=person]').click()
        el('[data-kind=refund]').click()
        el('[data-value=returned]').click()
        assert '돌려받아' in el('#items').inner_text()
    inspect(page, name + ' 결과')


def bookkeep_from_blog(page):
    url = ORIGIN + '/bookkeep-demo/'
    el = page.locator
    page.goto(url + '?rate=2.2')
    assert el('[name=rate][value="2"]').is_checked()
    assert el('#net').input_value() == '978,000'
    assert el('#gross').inner_text() == '1,000,000원'
    assert el('#held').inner_text() == '22,000원'
    assert el('#parts').inner_text() == '소득세 20,000원, 지방소득세 2,000원'
    assert el('.rev + .buy .compare h2').all_text_contents() == [
        '무료 체험판으로 되는 것', '정식 키트 12,900원',
    ]
    buy = page.get_by_role('link', name='크티에서 12,900원 키트 보기')
    assert buy.is_visible() and buy.bounding_box()['height'] >= 44
    assert buy.get_attribute('href') == 'https://ctee.kr/item/store/136233'
    inspect(page, '장부 블로그 첫 화면')

    el('#net').fill('489000')
    assert el('#gross').inner_text() == '500,000원'
    assert el('#held').inner_text() == '11,000원'
    assert page.url == url + '?rate=2.2'
    inspect(page, '장부 블로그 입력 결과')

    net = el('#net')
    for value in ('1000000원', ' 1,000,000 원 '):
        net.select_text()
        page.keyboard.insert_text(value)
        assert el('#gross').inner_text() == '1,022,480원', value
        assert el('#held').inner_text() == '22,480원', value
        assert net.get_attribute('aria-invalid') == 'false', value
        net.press('Tab')
        assert net.input_value() == '1,000,000', value
    net.select_text()
    page.keyboard.insert_text(' 100,000,000,001 원 ')
    assert net.get_attribute('aria-invalid') == 'true'
    assert el('#err').inner_text() == '1,000억 원까지 계산합니다.'
    inspect(page, '장부 블로그 한도 초과')

    net.fill('489000')
    el('[name=rate][value="3"]').check()
    assert el('#net').input_value() == '489,000'
    assert el('#held').inner_text() != '11,000원'
    el('#net').fill('1,00')
    assert el('#net').get_attribute('aria-invalid') == 'true'
    assert el('#gross').inner_text() == '금액을 입력해 주세요'
    el('#net').fill('978000')
    assert el('#net').get_attribute('aria-invalid') == 'false'
    assert not el('#err').inner_text()

    for query in ('?rate=3.3', '?rate=22', '?amount=978000'):
        page.goto(url + query)
        assert el('[name=rate][value="3"]').is_checked(), query
        assert el('#net').input_value() == '967,000', query
        assert el('#held').inner_text() == '33,000원', query


def kit_card(page, name, prices, terms):
    el = page.locator
    el('.kit-link').click()
    assert page.url.endswith('#kit'), name
    card = el('#kit').bounding_box()
    width = page.viewport_size['width']
    assert page.evaluate('innerWidth') == width and 0 <= card['x'] < card['x'] + card['width'] <= width, name
    gig = {'급여': 978906, '세무자료': 978051}[name]
    assert el('#kit .btn').count() == len(prices) + 1
    assert el('#kit .btn').nth(1).get_attribute('href') == f'https://kmong.com/gig/{gig}'
    links = el('#kit .btn[href^="https://ctee.kr/"]')
    assert links.count() == len(prices), name
    for link, (text, item) in zip(links.all(), prices):
        assert link.inner_text() == text, name
        assert link.get_attribute('href') == f'https://ctee.kr/item/store/{item}', name
        rect = link.bounding_box()
        assert rect['height'] >= 44 and card['x'] <= rect['x'] < rect['x'] + rect['width'] <= card['x'] + card['width'], name
    assert el('#kit .vs').evaluate("""(table, terms) => terms.every(term => {
      const cell = [...table.querySelectorAll('td')].find(td => td.textContent.includes(term));
      if (!cell) return false;
      const range = document.createRange(), from = cell.textContent.indexOf(term);
      range.setStart(cell.firstChild, from);
      range.setEnd(cell.firstChild, from + term.length);
      return range.getClientRects().length === 1;
    })""", terms), name
    inspect(page, name + ' 정식 키트')


def payroll_polish(page):
    el = page.locator
    page.goto(ORIGIN + '/payroll-demo/')
    assert el('#weekExample dt').all_text_contents() == ['주 14시간', '주 15시간']
    assert el('#weekExample dd').all_text_contents() == ['149,800원', '192,600원']
    assert el('#weekExample small').all_text_contents() == ['주휴수당 0원', '주휴수당 32,100원 (3시간)']
    el('[data-pick=short]').click()
    wage = el('#wage')
    assert wage.input_value() == '10,700'
    assert el('#nums .main dd').inner_text() == '0원'
    for value in ('10700원', ' 10,700 원 ', '10,\u00a0700 원', '10 700원'):
        wage.select_text()
        page.keyboard.insert_text(value)
        assert wage.get_attribute('aria-invalid') == 'false' and not el('#err').inner_text(), value
        assert el('#nums .main dd').inner_text() == '0원', value
        wage.press('Tab')
        assert wage.input_value() == '10,700', value
    wage.fill(' 40,000 원 ')
    assert wage.get_attribute('aria-invalid') == 'false' and el('#nums').is_visible()
    for value in ('-10,700원', '만 원', '0원', '10,,700원', '10,70원', '10원700', '10,700시간', '10.7원'):
        wage.fill(value)
        assert wage.get_attribute('aria-invalid') == 'true' and not el('#nums').is_visible(), value
        assert el('#err').inner_text() == '시급을 숫자로 적어 주세요.', value
    wage.fill(' 40,001 원 ')
    assert wage.get_attribute('aria-invalid') == 'true' and not el('#nums').is_visible()
    assert el('#err').inner_text() == '이 체험은 시급 40,000원까지 계산합니다.'
    inspect(page, '급여 시급 초과')

    el('[data-pick=short]').click()
    el('#days input[value="3"]').uncheck()
    el('#end').select_option('930')
    el('#brk').select_option('30')
    assert el('#cal td.rest').all_inner_texts() == ['3\n시간'] * 5
    assert el('#nums .main dd').inner_text() == '160,500원'
    assert el('#nums .main small').inner_text() == '5주, 주마다 3시간'
    inspect(page, '급여 주 15시간')
    kit_card(page, '급여', [('크티 정식판 12,900원 자세히 보기', 136211)], ['휴일근무와', '사라집니다'])


def tax_polish(page):
    el = page.locator
    page.goto(ORIGIN + '/tax-demo/')
    assert el('#before tbody tr').count() == 27
    el('#run').click()
    assert el('#rows tbody tr').count() == 27
    initial = el('#nums dd').all_inner_texts()

    same = el('[data-answer=same]')
    same.evaluate("button => { button.dataset.answer = 'invalid'; button.click(); button.dataset.answer = 'same'; }")
    assert el('#choices').is_visible() and el('#nums dd').all_inner_texts() == initial

    same.click()
    same_totals = el('#nums dd').all_inner_texts()
    assert same_totals[0] == '2,113,300원'
    el('#rowBox summary').click()
    office = page.get_by_role('checkbox', name=re.compile('알파문구 역삼점'))
    office.evaluate("input => { const id = input.dataset.row; delete input.dataset.row; input.dispatchEvent(new Event('change', { bubbles: true })); input.dataset.row = id; }")
    assert el('#nums dd').all_inner_texts() == same_totals
    office.uncheck()
    assert el('#nums dd').first.inner_text() == '2,091,300원'
    assert office.evaluate('input => input === document.activeElement')
    office.check()
    assert el('#nums dd').all_inner_texts() == same_totals
    inspect(page, '세무자료 포함 변경')

    el('#undo').click()
    el('[data-answer=apart]').click()
    assert el('#nums dd').first.inner_text() == '2,223,300원'
    el('#run').click()
    assert el('#choices').is_visible() and el('#nums dd').all_inner_texts() == initial
    kit_card(page, '세무자료', [('크티 정식판 9,900원 자세히 보기', 136133), ('무료 체험판 0원으로 내 파일 열기', 136136)],
             ['제한하지', '사라집니다'])


def offline(browser, width):
    with browser.new_context(offline=True, locale='ko-KR', viewport={'width': width, 'height': 844},
                             is_mobile=width < 600, has_touch=width < 600) as context:
        page = watch(context, ROOT.as_uri())
        page.goto(HUB)
        assert not page.evaluate('navigator.onLine')
        inspect(page, 'solo-pack')
        links = page.locator('.kits a')
        assert links.count() == len(DEMOS)
        visited = set()
        for i in range(links.count()):
            href = links.nth(i).get_attribute('href')
            name = re.fullmatch(r'\.\./([a-z]+)-demo/index\.html', href)[1]
            links.nth(i).click()
            page.wait_for_url((ROOT / href[3:]).as_uri())
            assert not page.evaluate('navigator.onLine')
            page.keyboard.press('Tab')
            assert page.locator('a.skip:focus').count() == 1, name
            page.keyboard.press('Enter')
            assert page.locator('main:focus').count() == 1, name
            inspect(page, name)
            exercise(page, name)
            page.locator('footer a').click()
            page.wait_for_url(HUB)
            visited.add(name)
        assert visited == DEMOS
        for policy in POLICIES:
            page.goto((ROOT / policy).as_uri())
            assert not page.evaluate('navigator.onLine')
            inspect(page, policy)
            page.go_back()
            assert page.url == HUB
        assert not errors, errors
        print(f'{width}px 오프라인 허브 + {len(visited)}종 왕복, 정책 2개, 계산과 A4 두 장 각 1페이지, 오류·외부 요청·넘침 0')


def local(route):
    # 공개 서버로 전송하지 않고, 같은 경로의 작업 사본으로 응답한다.
    url = route.request.url
    resource = urlparse(url).path
    path = (ROOT / ('index.html' if resource == '/' else resource.lstrip('/'))).resolve()
    if not url.startswith(ORIGIN + '/') or ROOT not in path.parents:
        errors.append(('외부 요청', url))
        route.abort()
        return
    route.fulfill(path=path / 'index.html' if path.is_dir() else path)


def play(page, game):
    page.locator('button:visible').first.wait_for()
    inspect(page, game + ' 첫 화면')
    if game == 'moving-block-puzzle':
        page.locator('button[data-k="48"]').click()
        page.locator('[data-furniture]').first.wait_for()
    else:
        action = {'stardust-bakery': '첫 두 판 굽기', 'ipo-ant-tycoon': '첫 배달로 두 주 받기',
                  'odd-shop': '하루 장사 시작'}[game]
        button = page.get_by_role('button', name=action)
        button.click()
        button.wait_for(state='hidden')
    assert not page.locator('#error:not(:empty)').count(), game
    inspect(page, game + ' 첫 조작')


def served(browser, width):
    with browser.new_context(service_workers='block', locale='ko-KR',
                             viewport={'width': width, 'height': 844}) as context:
        context.route('**/*', local)
        page = watch(context, ORIGIN)
        page.goto(ORIGIN + '/solo-pack/')
        inspect(page, 'solo-pack')
        for i in range(6):
            page.locator('.kits a').nth(i).click()
            page.wait_for_load_state()
            inspect(page, page.url)
            page.locator('footer a').click()
            page.wait_for_url(ORIGIN + '/solo-pack/index.html')
        bookkeep_from_blog(page)
        for policy in POLICIES:
            page.goto(ORIGIN + '/' + policy)
            inspect(page, policy)
        for game in [*ONESTORE, 'odd-shop']:
            page.goto(ORIGIN + '/' + game + '/')
            play(page, game)
        print(f'{width}px 로컬 응답 허브와 6종, 장부 블로그 경로, 정책 2개, 게임 4종 첫 조작, 오류·외부 요청·넘침 0')


def embedded(browser, width, mode):
    # SDK 코드는 보관하지 않는다. 테스트 모듈에는 전역 객체 없이 공식 진입점만 둔다.
    calls = []

    def sdk(route):
        calls.append((route.request.frame.url, route.request.method))
        if mode == 'blocked':
            route.abort('blockedbyclient')
            return
        if route.request.method == 'HEAD':
            route.fulfill(status=200, headers={'Access-Control-Allow-Origin': '*'})
            return
        if mode == 'cancel':
            route.abort('aborted')
            return
        route.fulfill(content_type='application/javascript', headers={'Access-Control-Allow-Origin': '*'},
                      body="""export function createSDK() {
                        window.steps = ['create']
                        return {
                          isSupported: () => true,
                          async initializeAsync() { steps.push('init'); return { safeArea: { top: 7 } } },
                          setLoadingProgress(value) { steps.push(value) },
                          async startGameAsync() {
                            steps.push('start')
                            document.documentElement.dataset.sdkStarted = 'true'
                          }
                        }
                      }""")

    with browser.new_context(service_workers='block', locale='ko-KR', offline=mode == 'offline',
                             viewport={'width': width, 'height': 844}) as context:
        context.route('**/*', local)
        if mode != 'offline':
            context.route(SDK, sdk)
        page = watch(context, ORIGIN, mode)
        expected = []
        for game in ONESTORE:
            url = ORIGIN + '/' + game + '/'
            host = (f'<body style="margin:0"><iframe name="game" src="{url}" referrerpolicy="no-referrer" '
                    'style="border:0;width:100%;height:100%"></iframe></body>')
            if mode in ('cancel', 'blocked'):
                with page.expect_event('requestfailed', predicate=lambda r: r.url == SDK) as blocked:
                    page.set_content(host)
                assert blocked.value.failure == ('net::ERR_ABORTED' if mode == 'cancel'
                                                 else 'net::ERR_BLOCKED_BY_CLIENT.Inspector')
            else:
                page.set_content(host)
            frame = page.frame(name='game')
            assert frame.url == url and frame.evaluate('navigator.onLine') == (mode != 'offline')
            if mode == 'ready':
                frame.locator('html[data-sdk-started]').wait_for(state='attached')
                assert frame.evaluate('window.steps') == ['create', 'init', 0, 100, 'start']
                assert frame.evaluate("document.documentElement.style.getPropertyValue('--sdk-top')") == '7px'
            play(frame, game)
            if mode != 'offline':
                expected.append((url, 'HEAD'))
            if mode in ('ready', 'cancel'):
                expected.append((url, 'GET'))
            assert calls == expected, (mode, calls)
        print(f'{width}px 삽입 게임 3종 {mode}, 첫 조작 성공, SDK 요청 {len(calls)}건, 그 외 외부 요청·오류 0')


def g4(*, preserve=()):
    env = dict(os.environ, PYTHONPATH=str(ROOT.parent / 'global-writing-guard'))
    assert samples
    for quote in preserve:
        assert quote and any(quote in text for text in samples), quote
    failures = []
    with TemporaryDirectory(dir=ROOT / '_tests') as tmp:
        path = Path(tmp) / 'screen.txt'
        for text, name in samples.items():
            quotes = [arg for quote in preserve if quote in text for arg in ('--preserve', quote)]
            path.write_text(text, encoding='utf-8')
            result = subprocess.run([sys.executable, '-B', '-X', 'utf8', '-m', 'gwg', 'check', str(path),
                                     '--mode', 'public', '--platform', 'generic', '--no-record', *quotes],
                                    capture_output=True, encoding='utf-8', env=env)
            assert result.stdout, result.stderr
            report = json.loads(result.stdout)
            if result.returncode or report['hard_count'] or report['must_check']:
                failures.append((name, result.returncode, report['hard_hits'], report['must_check']))
    assert not failures, failures
    print(f'G4 동적 화면 {len(samples)}건 Hard 0, 확인 필요 0, 종료 0')


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(headless=True, args=['--mute-audio', '--disable-gpu', '--disable-background-networking'])
        print('Chromium', browser.version)
        for size in (320, 360):
            with browser.new_context(locale='ko-KR', viewport={'width': size, 'height': 844},
                                     is_mobile=True, has_touch=True) as context:
                context.route('**/*', local)
                page = watch(context, ORIGIN)
                hub_polish(page)
                bookkeep_from_blog(page)
                payroll_polish(page)
                tax_polish(page)
                for polish, card in ((bill_polish, '.compare'), (match_polish, '.buy'), (quote_polish, '.buy')):
                    polish(page)
                    check_card_wrapping(page, card)
            print(f'{size}px 한국어 체험 6종 검사 통과, 오류·외부 요청·넘침 0')
            en_pack_polish(browser, size)
        for size in (390, 1280):
            offline(browser, size)
            served(browser, size)
            for scenario in ('ready', 'blocked', 'cancel', 'offline'):
                embedded(browser, size, scenario)
        browser.close()
    assert not errors, errors
    g4()
