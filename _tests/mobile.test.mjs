import test from 'node:test'
import assert from 'node:assert/strict'
import { runInNewContext } from 'node:vm'
import { page, read } from './dom.mjs'

const files = [
  'index.html', 'solo-pack/index.html',
  ...['quote','bill','match','tax','payroll','bookkeep'].map(n => n + '-demo/index.html'),
  'en-pack/index.html', ...['change-order','invoice','tax-profit'].map(n => 'en-pack/' + n + '-demo.html'),
  ...['change-request-before-free-work','real-hourly-rate-after-revisions','overdue-invoice-triage-order',
    'partial-invoice-payment-record','revenue-expenses-tax-reserve-split','three-tools-one-freelance-workflow'].map(n => 'en-pack/guides/' + n + '.html'),
]

// Static constraints only. This does not infer glyph widths or paint order.
function rulesAt(rules, width) {
  return Array.from(rules).flatMap(rule => {
    if (!rule.media) return rule.selectorText ? [rule] : []
    const query = rule.media.mediaText.match(/^\((max|min)-width:\s*([\d.]+)(px|rem)\)$/)
    if (!query) return []
    const limit = Number(query[2]) * (query[3] === 'rem' ? 16 : 1)
    const active = query[1] === 'max' ? width <= limit : width >= limit
    return active ? rulesAt(rule.cssRules, width) : []
  })
}

for (const file of files) test(file + ' 360px 너비, 가림과 판매처 버튼 구조', () => {
  const { document, all, get, click } = page(file)
  if (file === 'tax-demo/index.html') {
    // The jump to the product is part of the generated reconciliation result.
    assert.ok(get('#result').hidden)
    get('#ask').scrollIntoView = () => {}
    runInNewContext(get('script:not([type])').textContent, {document}, {filename: file})
    click('#run')
    assert.ok(!get('#result').hidden)
  }
  if (file === 'index.html') {
    const style = document.createElement('style')
    style.textContent = read(get('link[rel=stylesheet]').getAttribute('href'))
    document.head.append(style)
  }
  const rules = rulesAt(get('style').sheet.cssRules, 360)
  assert.match(get('meta[name=viewport]').content, /width=device-width/)
  // Follow source order for the simple base and breakpoint selectors used by these pages.
  const css = element => {
    const result = {}
    for (const {selectorText,style} of rules) {
      if (/:(before|after|hover|focus|invalid|active|enabled|disabled|has\()|::/.test(selectorText)) continue
      if (element.matches(selectorText)) {
        for (let i = 0; i < style.length; i++) result[style[i]] = style[style[i]]
      }
    }
    return result
  }
  assert.ok(rules.some(r => r.style['overflow-wrap'] === 'anywhere'))
  for (const {selectorText,style} of rules) {
    for (const value of [style.width,style['min-width']]) {
      if (!value || !/^\d+px$/.test(value) || parseInt(value) <= 320) continue
      for (const el of all(selectorText)) {
        if (el.tagName === 'DIALOG') {
          assert.equal(css(el)['max-width'], 'calc(100% - 24px)')
          continue
        }
        const wrapper = el.closest('.scroll')
        assert.ok(wrapper && wrapper !== el && wrapper.getAttribute('tabindex') === '0', selectorText)
        assert.equal(css(wrapper)['overflow-x'], 'auto')
      }
    }
  }
  const actions = all('a[href^="https://"], a[href*="-demo"], a[href$="-pack/"], a.kit-link, a#preview, button#print')
  assert.ok(actions.length)
  for (const link of actions) {
    assert.ok(!link.closest('[hidden],[inert]'), link.outerHTML)
    const style = css(link)
    assert.ok(parseFloat(style['min-height'] ?? style.height) >= 44, link.outerHTML.slice(0,100))
    for (let node = link; node; node = node.parentElement) {
      const s = css(node)
      assert.ok(!['fixed','sticky'].includes(s.position), node.className)
      assert.notEqual(s.display, 'none', node.className)
      assert.notEqual(s.visibility, 'hidden')
      assert.notEqual(s['pointer-events'], 'none')
      assert.notEqual(s['overflow-x'], 'hidden')
      assert.notEqual(s.width, '100vw')
    }
  }
  for (const selector of ['.kits', '.grid', '.columns', '.workspace']) {
    for (const el of all(selector)) assert.equal(css(el)['grid-template-columns'], 'minmax(0,1fr)', selector)
  }
})

test('홈의 두 모음과 계산 페이지에서 판매처 21곳을 찾을 수 있다', () => {
  const urls = file => page(file).all('a[href^="https://"]').map(a => a.href)
  const domestic = files.slice(2,8)
  const english = files.slice(9)
  const rows = page(files[1]).all('.cmp tbody tr:not(.pack)')
  assert.equal(rows.length, domestic.length)
  for (const file of domestic) {
    const kit = file.split('-')[0].toUpperCase() + '-KIT'
    const row = rows.find(tr => tr.querySelector('th').textContent === kit)
    assert.ok(row, kit)
    assert.deepEqual([...row.querySelectorAll('a')].map(a => a.href).sort(), urls(file).sort(), kit)
  }
  for (const card of page(files[8]).all('.cards:not(.future) article')) {
    const file = 'en-pack/' + card.querySelector('.try').getAttribute('href')
    assert.deepEqual(urls(file), [card.querySelector('.buy').href], file)
  }
  const ko = new Set(urls(files[1])), en = new Set(urls(files[8]))
  assert.deepEqual(ko, new Set(domestic.flatMap(urls)))
  assert.equal([...ko].filter(u => u.startsWith('https://ctee.kr/item/store/')).length, 9)
  assert.equal([...ko].filter(u => u.startsWith('https://kmong.com/gig/')).length, 6)
  assert.equal(en.size, 6)
  for (const url of english.flatMap(urls)) assert.ok(en.has(url))
  for (const file of files) {
    for (const a of page(file).all('a')) assert.ok(a.href && a.href !== '#', file)
  }
})
