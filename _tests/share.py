"""Render only the local typographic share cover."""
from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(channel='chrome',headless=True,args=['--mute-audio'])
    page = browser.new_page(viewport={"width":1200,"height":630})
    page.set_content("""<!doctype html><html lang="ko"><meta charset="utf-8">
    <style>
    body {margin:0;padding:64px 84px;background:#103e40;color:#fff;font-family:system-ui;letter-spacing:-3px}
    header {color:#a3f1ca;font-weight:750;font-size:34px;letter-spacing:-2px}
    h1 {font-size:80px;line-height:1.24;margin:58px 0 70px;letter-spacing:-5px}
    div {display:flex;justify-content:space-between;border-top:2px solid #70a397;padding-top:30px;font-size:32px;letter-spacing:-2px}
    b {color:#a3f1ca;margin-right:12px}
    </style><header>실무 계산실</header><h1>급여부터 견적서까지<br>숫자가 맞는지 확인해요</h1>
    <div><span><b>01</b>급여와 주휴수당</span><span><b>02</b>사진 인쇄 배치</span><span><b>03</b>견적 단가 배분</span></div></html>""")
    page.screenshot(path=Path(__file__).resolve().parents[1]/'tools/preview.png')
    browser.close()
