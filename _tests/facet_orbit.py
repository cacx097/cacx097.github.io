"""결맞춤 3D 하위 경로 실플레이. python -B -X utf8 _tests/facet_orbit.py"""
import json

from playwright.sync_api import expect, sync_playwright

from chromium import ORIGIN, errors, g4, inspect, local, watch

URL = ORIGIN + '/facet-orbit/'


def check_screen(page, name):
    inspect(page, name)
    assert page.url == URL
    overflow = page.evaluate("""() => {
      const bad = []
      for (const el of document.querySelectorAll('main, canvas, button, h1, h2, #guide, #stats, dialog[open]')) {
        if (!el.getClientRects().length) continue
        const r = el.getBoundingClientRect()
        if (r.left < -0.5 || r.right > innerWidth + 0.5 || el.scrollWidth > el.clientWidth + 1)
          bad.push([el.id || el.innerText, r.left, r.right, el.scrollWidth, el.clientWidth])
      }
      return bad
    }""")
    assert not overflow, (name, overflow)
    assert page.locator('#scene').evaluate("""canvas => {
      const gl = canvas.getContext('webgl2')
      return gl && !gl.isContextLost() && gl.drawingBufferWidth > 0 && gl.drawingBufferHeight > 0
    }"""), name


def play(browser, width, height):
    mobile = width < 600
    with browser.new_context(viewport=dict(width=width, height=height), locale='ko-KR',
                             is_mobile=mobile, has_touch=mobile, service_workers='block') as ctx:
        ctx.route('**/*', local)
        requests = []
        ctx.on('request', lambda req: requests.append(req.url))
        page = watch(ctx, ORIGIN)
        press = page.tap if mobile else page.click
        page.goto(URL)
        page.wait_for_selector('#begin:not(:empty)')
        schema = json.loads(page.locator('script[type="application/ld+json"]').text_content())
        assert schema['softwareVersion'] == '2.1.3'
        page.evaluate('document.fonts.ready')
        assert page.evaluate('[innerWidth,innerHeight]') == [width, height]
        assert page.inner_text('#relic') == '십육면체 기어 코어'
        assert page.inner_text('[data-mode="daily"]') == '오늘의 유물'
        check_screen(page, '첫 화면')

        press('#begin')
        assert page.inner_text('#tag').endswith('No. 001')
        assert page.inner_text('#moves') == '0'
        check_screen(page, '첫 판')
        press('#help')
        page.wait_for_selector('#legend .seal')
        colors = page.locator('#legend .seal').evaluate_all('els => els.map(el => getComputedStyle(el).color)')
        assert len(set(colors)) == 6, colors
        check_screen(page, '보석 도움말')
        press('#okay')

        # 화면에 나온 힌트와 실제 회전 버튼만 사용한다.
        par = int(page.inner_text('#par'))
        assert par == 4
        for move in range(1, par + 1):
            press('#hint')
            clue = page.inner_text('#guide')
            assert '시계 방향으로 한 칸' in clue, clue
            press('#left' if '반시계' in clue else '#right')
            assert page.inner_text('#moves') == str(move)
        page.wait_for_selector('dialog[open] #next')
        assert page.locator('.stars i:not(.dim)').count() == 3
        assert page.locator('.figures dd').all_inner_texts() == ['4 / 4', '×9', '9050']
        check_screen(page, '첫 판 완성')
        press('#next')
        assert page.inner_text('#tag').endswith('No. 002')
        press('#lobby')
        press('[data-mode="rush"]')
        assert page.inner_text('#modalTitle') == '90초 연쇄'
        check_screen(page, '90초 연쇄 안내')
        # 게임의 클릭 처리 직후 값을 읽어 느린 환경에서도 시작 초를 놓치지 않는다.
        page.locator('#go').evaluate("""el => el.addEventListener('click', () => {
          window.startSeconds = document.getElementById('time').textContent
        }, {once:true})""")
        press('#go')
        assert page.evaluate('window.startSeconds') == '90'
        assert page.inner_text('#tag') == '90 SECONDS' and page.is_disabled('#hint')
        expect(page.locator('#time')).not_to_have_text('90', timeout=12000)
        seconds = int(page.inner_text('#time'))
        assert 0 < seconds < 90
        check_screen(page, '90초 연쇄 진행')
        assert sorted(requests) == sorted(URL + path for path in ('', 'fonts.css', 'style.css', 'orbit.js')), requests
        assert not errors, errors
        print(f'{width}×{height} {"터치" if mobile else "마우스"} 첫 판 {par}수 별 3개, '
              f'90초 연쇄 {seconds}초, 외부 요청·오류·가로 넘침 0')


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(headless=True, args=[
            '--mute-audio', '--disable-background-networking', '--enable-unsafe-swiftshader'])
        try:
            print('Chromium', browser.version)
            for size in ((360, 780), (390, 844), (1280, 720)):
                play(browser, *size)
        finally:
            browser.close()
    assert not errors, errors
    # 위에서 원본과 대조한 일일 모드 고유명과 첫 판의 연쇄 배수 표기.
    g4(preserve=('오늘의 유물', '×9'))
