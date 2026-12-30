import test from 'node:test'
import assert from 'node:assert/strict'
import { runInNewContext } from 'node:vm'
import { page, read } from './dom.mjs'

// Run the shipped board generator, scoring, controls, dialogs and clock.
// Replace only the WebGL scene factory and use a deterministic clock.
function start() {
  const dom = page('facet-orbit/index.html')
  const {document} = dom
  // linkedom only bubbles events. Run document capture listeners before
  // the target so the physical press and synthetic click follow DOM order.
  const capture = new Map()
  const listen = document.addEventListener.bind(document)
  document.addEventListener = (type, fn, options) => {
    if (!options?.capture) return listen(type, fn, options)
    if (!capture.has(type)) capture.set(type, [])
    capture.get(type).push(fn)
  }
  function press(target, event) {
    for (const fn of capture.get(event.type) ?? []) fn.call(document, event)
    target.dispatchEvent(event)
  }
  document.fonts = { ready: Promise.resolve() }
  let now = 0, interval, nextTick
  const pending = new Map(), storage = new Map([['fo2.mute', '1']])
  const noop = () => {}
  const renderer = {power: noop, chrono: noop, heat: noop, load: noop, layout: noop,
    refresh: noop, focus: noop, snap: noop, mark: noop, gain: noop, top: () => 360, busy: () => false}
  const context = {
    document, window: {addEventListener: noop}, navigator: {}, renderer, AbortController, TextDecoder,
    URL, URLSearchParams, Blob,
    performance: {now: () => now}, setInterval(fn, ms) {interval = {fn, ms}; nextTick = now + ms},
    setTimeout(fn, ms) {pending.set(fn, now + ms); return fn},
    clearTimeout(fn) {pending.delete(fn)},
    localStorage: {getItem: k => storage.get(k) ?? null, setItem: (k,v) => storage.set(k, String(v))},
  }
  const source = read('facet-orbit/orbit.js')
  assert.equal(source.split('var _e=Gf(').length, 2)
  runInNewContext('Math.random = () => 0.25;\n' + source.replace('var _e=Gf(', 'var _e=(()=>renderer)('), context)
  function advance(ms) {
    for (let stop = now + ms; now < stop;) {
      now = Math.min(stop, nextTick)
      if (now === nextTick) {
        nextTick += interval.ms
        interval.fn()
      }
      for (const [fn, when] of pending) if (now >= when) {pending.delete(fn); fn()}
    }
  }
  return {...dom, advance, press}
}

test('첫 화면 조작 안내, 첫 회전, 초기화, 네 수 완성, 재도전과 다음 판', () => {
  const {click, text, get, all, advance} = start()
  assert.match(text('#facts'), /면을 눌러.*화살표/)
  assert.match(read('facet-orbit/style.css'), /#plinth\{[^}]*animation:rise 1s \.12s/)
  click('#begin')
  assert.match(text('#tag'), /001$/)
  assert.equal(text('#par'), '4')
  const guide = text('#guide')
  assert.match(guide, /시계 방향/)
  const turn = () => click(text('#guide').includes('반시계') ? '#left' : '#right')
  turn()
  assert.equal(text('#moves'), '1')
  click('#reset')
  assert.equal(text('#moves'), '0')
  assert.equal(text('#guide'), guide)
  for (const action of ['#retry', '#next']) {
    for (let step = 1; step <= 4; step++) {
      if (step > 1) click('#hint')
      turn()
      assert.equal(text('#moves'), String(step))
    }
    advance(1500)
    assert.ok(get('dialog').open)
    assert.equal(all('.stars i:not(.dim)').length, 3)
    assert.deepEqual(all('.figures dd').map(e => e.textContent), ['4 / 4', '×9', '9050'])
    click(action)
    assert.equal(text('#moves'), '0')
    assert.match(text('#tag'), action === '#retry' ? /001$/ : /002$/)
  }
})

test('90초 소진 후 재도전하면 새 시계와 점수로 시작한다', () => {
  const {click, text, get, advance} = start()
  click('[data-mode=rush]')
  click('#go')
  assert.equal(text('#time'), '90')
  advance(89950)
  assert.ok(!get('dialog').open)
  advance(50)
  assert.equal(text('dialog[open] #modalTitle'), '90초를 다 썼어요')
  assert.equal(text('#next'), '한 번 더')
  advance(300)
  click('#next')
  assert.equal(text('#time'), '90')
  assert.ok(!get('dialog').open)
  advance(1000)
  assert.equal(text('#time'), '89')
})

test('태엽을 소진하면 결과가 바로 나타나고 재도전 시 태엽이 차 있다', () => {
  const {click, text, get, advance} = start()
  click('[data-mode=endless]')
  click('#go')
  const initial = runDownSpring({click, get, text})
  assert.equal(text('dialog[open] #modalTitle'), '태엽이 멈췄어요')
  advance(300)
  click('#next')
  assert.equal(Number(text('#reserve')), initial)
  assert.ok(!get('dialog').open)
})

test('첫 손동작과 뒤따르는 클릭은 한 수로 처리하고 키보드로 되돌린다', () => {
  const {click, text, get, Event, document, press} = start()
  click('#begin')
  const button = text('#guide').includes('반시계') ? '#left' : '#right'
  press(get(button), Object.assign(new Event('pointerdown', {bubbles:true}), {button:0, isPrimary:true}))
  assert.equal(text('#moves'), '1')
  click(button)
  assert.equal(text('#moves'), '1')
  press(document, Object.assign(new Event('keydown'), {code:'KeyZ', key:'z'}))
  assert.equal(text('#moves'), '0')
})

test('최소 수 모드에서 수를 소진해도 초기화 직후 다시 돌릴 수 있다', () => {
  const {click, get, text} = start()
  click('[data-mode=exact]')
  click('#go')
  const par = Number(text('#rest'))
  assert.ok(par >= 2 && get('#hint').disabled)
  const turn = direction => {
    if (get(direction).disabled) click('#home')
    click(direction)
  }
  for (let i = 0; i < par; i++) turn(i % 2 ? '#left' : '#right')
  assert.equal(text('#rest'), '0')
  assert.match(text('#guide'), /수를 모두/)
  click('#reset')
  assert.equal(Number(text('#rest')), par)
  turn('#right')
  assert.equal(Number(text('#rest')), par - 1)
})

function runDownSpring({click, get, text}) {
  const initial = Number(text('#reserve'))
  assert.ok(initial > 0)
  for (let i = 0; i < initial * 3 && !get('dialog').open; i++) {
    if (get('#left').disabled) click('#home')
    click(i % 2 ? '#left' : '#right')
  }
  return initial
}

for (const mode of ['rush', 'endless']) {
  test(mode + ' 결과창은 299ms까지 두 버튼을 막고 300ms부터 처음 화면으로 돌아간다', () => {
    const {click, get, advance, text} = start()
    click('[data-mode=' + mode + ']')
    click('#go')
    if (mode === 'rush') advance(90000)
    else runDownSpring({click, get, text})
    for (const elapsed of [0, 299]) {
      advance(elapsed)
      for (const action of ['#next', '#retry']) {
        click(action)
        assert.ok(get('dialog').open)
        assert.equal(get('main').dataset.screen, 'play')
      }
    }
    advance(1)
    click('#retry')
    assert.ok(!get('dialog').open)
    assert.equal(get('main').dataset.screen, 'title')
  })
}

test('보호 시간 안에 누른 손을 300ms 뒤에 떼어도 재도전하지 않는다', () => {
  const {click, get, advance, Event, press} = start()
  click('[data-mode=rush]')
  click('#go')
  advance(90299)
  const button = get('#next')
  press(button, new Event('pointerdown'))
  advance(2)
  press(button, Object.assign(new Event('click'), {detail:1}))
  assert.ok(get('dialog').open)
  press(button, new Event('pointerdown'))
  press(button, Object.assign(new Event('click'), {detail:1}))
  assert.ok(!get('dialog').open)
})
