import test from 'node:test'
import assert from 'node:assert/strict'
import { runInNewContext } from 'node:vm'
import { page, read } from './dom.mjs'

// linkedom implements HTML parsing and bubbling, but not form validation or printing.
function demo(file, hash = '') {
  const dom = page(file)
  const {document, get, all, Event} = dom
  const window = document.defaultView
  let prints = 0
  window.print = () => ++prints
  for (const element of all('*')) element.scrollIntoView = () => {}
  for (const select of all('select')) {
    Object.defineProperty(select, 'value', {
      get() { return this.querySelector('[selected]')?.value ?? this.querySelector('option')?.value },
      set(v) { for (const o of this.options) o.toggleAttribute('selected', o.value === String(v)) },
    })
  }
  for (const field of all('input')) {
    field.defaultValue = field.value
    field.checked = field.hasAttribute('checked')
  }
  const inputProto = window.HTMLInputElement.prototype
  if (!Object.hasOwn(inputProto, 'valueAsNumber')) {
    Object.defineProperties(inputProto, {
      valueAsNumber: {get() {
        return this.type === 'date' ? Date.parse(this.value) : this.value ? Number(this.value) : NaN
      }},
      validity: {get() {
        const n = this.valueAsNumber
        const bound = (name, fallback) => {
          const raw = this.getAttribute(name)
          if (raw == null) return fallback
          return this.type === 'date' ? Date.parse(raw) : Number(raw)
        }
        const min = bound('min', -Infinity)
        const max = bound('max', Infinity)
        const step = Number(this.getAttribute('step'))
        const delta = (n - (Number.isFinite(min) ? min : 0)) / step
        return {valid: Number.isFinite(n) && n >= min && n <= max &&
          (!step || Math.abs(delta - Math.round(delta)) < 1e-6)}
      }},
    })
  }
  const panel = document.querySelector('.panel')
  if (panel) {
    const query = panel.querySelector.bind(panel)
    panel.querySelector = s => s === 'input:invalid'
      ? [...panel.querySelectorAll('input')].find(e => !e.validity.valid) ?? null : query(s)
  }
  const location = new URL('https://cacx097.github.io/' + file + hash)
  const history = {replaceState(state) { this.state = state }}
  window.location = location
  const frame = document.querySelector('#frame')
  if (frame) Object.defineProperty(frame, 'clientWidth', {value: 288})
  runInNewContext(get('script:not([type])').textContent, {
    document, window, Event, history, location, URLSearchParams, print: window.print,
    ResizeObserver: class {observe() {}},
  }, {filename: file})
  function input(selector, value) {
    const field = get(selector)
    field.value = value
    field.dispatchEvent(new Event('input', {bubbles: true}))
  }
  function print() {
    dom.click('#print')
    assert.equal(prints, 1)
  }
  function store(key) {
    const links = all('a[href^="https://"]')
    assert.ok(links.some(a => a.href.endsWith('/' + key)))
    for (const a of links) {
      assert.ok(!a.closest('[hidden], [inert], [aria-disabled=true]'))
      assert.ok(a.textContent.trim())
      assert.equal(a.rel, 'noopener noreferrer')
    }
  }
  return {...dom, input, print, store}
}

test('견적 수정, 유효하지 않은 수량 차단, 인쇄와 정식판', () => {
  const {text, input, get, print, store} = demo('quote-demo/index.html')
  input('#adjust', '0')
  assert.equal(text('#nums .main dd'), '2,054,800원')
  input('[data-k=qty]', '0')
  assert.ok(get('#print').disabled)
  input('[data-k=qty]', '24')
  input('#mode', 'vat_incl')
  assert.equal(text('#nums .main dd'), '1,868,000원')
  assert.match(text('#doc'), /1,868,000/)
  print()
  store(978073)
})

test('청구서 역산, 축소 미리보기와 인쇄', () => {
  const {text, get, input, print, store} = demo('bill-demo/index.html')
  input('#target', '967,000원')
  assert.equal(text('#g3'), '999,980원')
  assert.match(text('#w3'), /32,980원/)
  assert.match(text('#paper'), /1,408,000/)
  assert.ok(Math.abs(Number(get('#paper').style.zoom) * 210 * 96 / 25.4 - 288) < 0.1)
  print()
  store(978013)
})

test('장부 입금액 변경과 환불 선택 복구', () => {
  const {text, input, click, store} = demo('bookkeep-demo/index.html')
  input('#net', '483500')
  assert.equal(text('#gross'), '500,000원')
  click('#run')
  click('[data-answer=same]')
  assert.match(text('#answered'), /100,000원/)
  click('#undo')
  click('[data-answer=apart]')
  assert.match(text('#answered'), /70,000원/)
  store(995351)
})

test('입금 대조와 반환 확인', () => {
  const {text, click, all, store} = demo('match-demo/index.html')
  click('#run')
  assert.deepEqual(all('#nums dd').map(e => e.textContent), ['400,000원','2명','1명','1명','1건'])
  click('[data-value=person]')
  click('[data-kind=refund]')
  click('[data-value=returned]')
  assert.match(text('#items'), /돌려받아/)
  store(978064)
})

test('세무 거래 27건과 중복 지출의 두 처리 결과', () => {
  const {text, click, all, store} = demo('tax-demo/index.html')
  click('#run')
  assert.equal(all('#rows tbody tr').length, 27)
  click('[data-answer=same]')
  assert.equal(text('#nums dd'), '2,113,300원')
  click('#undo')
  click('[data-answer=apart]')
  assert.equal(text('#nums dd'), '2,223,300원')
  store(978051)
})

test('근무 예시와 결근 변경이 급여명세서에 반영된다', () => {
  const {text, click, store} = demo('payroll-demo/index.html')
  assert.equal(text('.take b'), '1,055,290원')
  click('[data-pick=short]')
  assert.equal(text('#nums dd'), '0원')
  click('[data-pick=min]')
  const take = text('.take b')
  click('#cal button')
  assert.notEqual(text('.take b'), take)
  store(978906)
})

test('영문 모음에 입력한 시간과 단가가 변경 견적과 인쇄에 이어진다', () => {
  const hub = demo('en-pack/index.html')
  hub.input('#hours', '4')
  hub.input('#rate', '125.50')
  assert.equal(hub.text('#amount'), '$502.00')
  const href = hub.get('#preview').getAttribute('href')
  assert.equal(href, 'change-order-demo.html#preview/4/125.5')
  const {text, print, click, store} = demo('en-pack/change-order-demo.html', href.slice(href.indexOf('#')))
  assert.equal(text('dialog[open] #pdfTotal'), '$2,902.00')
  print()
  click('#edit')
  store('client-scope-change-order-desk')
  hub.input('#rate', '0')
  assert.ok(!hub.get('#preview').hasAttribute('href'))
})

test('영문 청구 금액과 완납 처리', () => {
  const {input, text, click, store} = demo('en-pack/invoice-demo.html')
  input('#invoice', '1234.50')
  input('#paid', '234.25')
  assert.equal(text('#balance'), '$1,000.25')
  click('#settle')
  assert.equal(text('#status'), 'Paid in full')
  assert.equal(text('#balance'), '$0.00')
  store('invoice-to-paid-desk')
})

test('영문 비용과 적립 부족액, 오류 회복', () => {
  const {input, text, store} = demo('en-pack/tax-profit-demo.html')
  input('#income', '12345.67')
  input('#costs', '2345.67')
  assert.equal(text('#profit'), '$10,000.00')
  input('#percent', '100.01')
  assert.equal(text('#hourly'), 'Check inputs')
  input('#percent', '25')
  assert.equal(text('#gap'), '$2,300.00')
  store('freelance-tax-profit-desk')
})
