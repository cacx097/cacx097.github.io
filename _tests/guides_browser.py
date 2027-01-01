"""Open the guides in headless Chromium. Run from Pages: python -B -X utf8 _tests/guides_browser.py [screenshot folder]

Requests stay on local files. Store links are checked but not opened.
"""
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

from chromium import ORIGIN, ROOT, errors, g4, inspect, local, samples, watch
from en_pack import expect

HUB = ORIGIN + '/en-pack/index.html'
GUIDES = sorted(p.name for p in (ROOT / 'en-pack/guides').glob('*.html') if p.name != 'index.html')
MEASURE = """() => {
  const small = [...document.querySelectorAll('a[href]')].filter(a => !a.matches('.skip'))
    .map(a => [a.innerText.trim(), a.getBoundingClientRect()])
    .filter(([, r]) => r.height < 43.5 || r.width < 43.5).map(([t]) => t)
  const scrolling = [...document.querySelectorAll('.scroll')].filter(e => e.scrollWidth > e.clientWidth + 1).length
  const split = [...document.querySelectorAll('td,th')].filter(e => e.scrollWidth > e.clientWidth + 1).length
  return {small, scrolling, split, h1: document.querySelectorAll('h1').length}
}"""


def examples(page):
    def fill(**values):
        for field, value in values.items():
            page.fill('#' + field, str(value))

    page.goto(ORIGIN + '/en-pack/change-order-demo.html')
    expect(page, total='$360.00', newTotal='$2,760.00', delay='2')
    fill(base=1200)
    page.fill('.hours', '8')
    page.fill('.rate', '50')
    expect(page, total='$400.00', newTotal='$1,600.00')
    fill(base=1480)
    page.fill('.hours', '2.5')
    page.fill('.rate', '96')
    page.fill('.days', '1')
    expect(page, total='$240.00', newTotal='$1,720.00', delay='1')
    inspect(page, 'Photo job fee')

    page.goto(ORIGIN + '/en-pack/invoice-demo.html')
    expect(page, balance='$500.00')
    for total, paid, due in [(800, 500, '$300.00'), (1850, 550, '$1,300.00'),
                             (1850, 1270, '$580.00'), (1720, 1200, '$520.00')]:
        fill(invoice=total, paid=paid)
        expect(page, balance=due)
        inspect(page, 'Invoice ' + due)

    page.goto(ORIGIN + '/en-pack/tax-profit-demo.html')
    fill(income=7800, costs=1550, hours=100, percent=22, saved=525)
    expect(page, profit='$6,250.00', hourly='$62.50', target='$1,375.00', gap='$850.00')
    inspect(page, 'Quarterly budget')
    fill(income=3880, costs=700, hours=80, percent=20, saved=550)
    expect(page, profit='$3,180.00', target='$636.00', gap='$86.00')
    fill(income=4400)
    expect(page, target='$740.00', gap='$190.00')
    fill(saved=636)
    expect(page, gap='$104.00')
    inspect(page, 'Photo job paid')


def run(browser, width, shots):
    with browser.new_context(locale='en-US', viewport={'width': width, 'height': 844},
                             is_mobile=width < 600, has_touch=width < 600) as context:
        context.route('**/*', local)
        page = watch(context, ORIGIN)
        page.goto(HUB)
        inspect(page, f'hub {width}')
        if shots:
            page.locator('#guides').scroll_into_view_if_needed()
            page.screenshot(path=shots / f'hub-{width}.png')
        page.locator('a[href="guides/index.html"]').click()
        page.wait_for_url(ORIGIN + '/en-pack/guides/index.html')
        for name in ['index.html', *GUIDES]:
            page.goto(ORIGIN + '/en-pack/guides/' + name)
            inspect(page, name)
            got = page.evaluate(MEASURE)
            assert got == {'small': [], 'scrolling': 0, 'split': 0, 'h1': 1}, (name, width, got)
            if shots:
                page.screenshot(path=shots / f'{name[:-5]}-{width}.png', full_page=True)
            if name == 'index.html':
                continue
            store = page.locator('.next .buy')
            target = store.get_attribute('href')
            price = '$39' if target.endswith('/solo-business-os-bundle') else '$19'
            assert price in store.inner_text()
            page.locator('.next .primary').click()
            page.wait_for_load_state()
            assert '/en-pack/' in page.url and '/guides/' not in page.url, page.url
            assert page.locator('a[href^="https://cacx.gumroad.com/l/"]:visible').count(), page.url
            assert any(price in link.inner_text() for link in page.locator(f'a[href="{target}"]:visible').all())
            inspect(page, f'{name} -> demo')
        examples(page)
        print(f'{width}px guides 7, hub entry, 6 demo buttons. No overflow, outside request or console error.')


if __name__ == '__main__':
    folder = Path(sys.argv[1]) if len(sys.argv) > 1 else None
    if folder:
        folder.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        chromium = pw.chromium.launch(headless=True, args=['--mute-audio', '--disable-gpu', '--disable-background-networking'])
        for size in (320, 360, 1280):
            run(chromium, size, folder)
        chromium.close()
    assert not errors, errors
    # The worksheet keeps three reviewed sums that start alike. Every other screen gets no exception.
    worksheet = {t: n for t, n in samples.items() if n == 'revenue-expenses-tax-reserve-split.html'}
    assert worksheet
    for text in worksheet:
        del samples[text]
    g4()
    samples.clear()
    samples.update(worksheet)
    g4(preserve=('$7,800 less $1,550', '$1,375 less $525', '$6,250 less $1,375'))
