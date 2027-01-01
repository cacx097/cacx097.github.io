import test from 'node:test'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmdirSync, rmSync, writeFileSync } from 'node:fs'
import { join, posix } from 'node:path'
import { spawnSync } from 'node:child_process'
import { runInNewContext } from 'node:vm'

const base = 'https://cacx097.github.io/'
const read = path => readFileSync(path, 'utf8')
const python = args => spawnSync('python', ['-B', '-X', 'utf8', ...args], {
  encoding: 'utf8',
  env: { ...process.env, PYTHONPATH: process.env.PYTHONPATH || '../global-writing-guard' },
})
const parsed = python(['_tests/pages.py'])
assert.equal(parsed.status, 0, parsed.stderr)
const { pages, urls } = JSON.parse(parsed.stdout)
const pathOf = file => file.replace(/index\.html$/, '')
const tags = (page, name) => page.tags.filter(([tag]) => tag === name).map(([, props]) => props)
const meta = (page, name) => tags(page, 'meta').filter(m => (m.name || m.property) === name).map(m => m.content)
const css = read('site.css')
const manifest = JSON.parse(read('odd-shop/manifest.webmanifest'))

const hub = 'solo-pack/index.html'
const enHub = 'en-pack/index.html'
const enProducts = {
  'en-pack/change-order-demo.html': 'client-scope-change-order-desk',
  'en-pack/invoice-demo.html': 'invoice-to-paid-desk',
  'en-pack/tax-profit-demo.html': 'freelance-tax-profit-desk',
}
const enDemos = Object.keys(enProducts)
const enKits = [enHub, ...enDemos]
const guideHub = 'en-pack/guides/index.html'
// 글마다 체험판 한 곳과 상품 한 곳만 연결한다.
const guideLinks = {
  'en-pack/guides/change-request-before-free-work.html': ['change-order-demo.html', 'client-scope-change-order-desk'],
  'en-pack/guides/real-hourly-rate-after-revisions.html': ['change-order-demo.html', 'client-scope-change-order-desk'],
  'en-pack/guides/overdue-invoice-triage-order.html': ['invoice-demo.html', 'invoice-to-paid-desk'],
  'en-pack/guides/partial-invoice-payment-record.html': ['invoice-demo.html', 'invoice-to-paid-desk'],
  'en-pack/guides/revenue-expenses-tax-reserve-split.html': ['tax-profit-demo.html', 'freelance-tax-profit-desk'],
  'en-pack/guides/three-tools-one-freelance-workflow.html': ['index.html', 'solo-business-os-bundle'],
}
const guides = Object.keys(guideLinks)
const guidePages = [guideHub, ...guides]
const products = {
  'bill-demo': [136120, 136128],
  'bookkeep-demo': [136233],
  'match-demo': [136141, 136143],
  'payroll-demo': [136211],
  'quote-demo': [136149],
  'tax-demo': [136133, 136136],
}
const demos = Object.keys(products).map(dir => dir + '/index.html')
const orbit = 'facet-orbit/index.html'
const games = ['odd-shop', 'ipo-ant-tycoon', 'moving-block-puzzle', 'stardust-bakery', 'facet-orbit'].map(dir => dir + '/index.html')
const collections = ['index.html', 'reel/index.html', hub, enHub, guideHub]
const policies = ['privacy.html', 'odd-shop/privacy.html']
const tools = ['paycheck/index.html','quote/index.html','photo/index.html']
const inventory = [...collections, ...policies, ...games, ...demos, ...enDemos, ...guides, ...tools]

test('실무 계산실의 질문과 무료 도구가 화면과 일치한다', () => {
  for (const file of ['index.html', ...tools]) {
    const page = pages[file]
    const faq = page.schema[0].hasPart.find(p => p['@type'] === 'FAQPage')
    assert.ok(faq.mainEntity.length >= 2)
    for (const q of faq.mainEntity) {
      assert.ok(page.text.includes(q.name))
      assert.ok(page.text.includes(q.acceptedAnswer.text))
    }
    const outbound = tags(page,'a').map(a=>a.href).filter(h=>h.startsWith('https://'))
    assert.deepEqual(outbound.sort(), storeLinks(file).sort())
  }
  assert.deepEqual(pages['index.html'].schema[0].hasPart.filter(p=>p['@type']==='WebApplication').map(p=>p.url).sort(),
    tools.map(file=>base+pathOf(file)).sort())
})
const isKit = file => file === hub || demos.includes(file) || enKits.includes(file) || guidePages.includes(file)
const language = file => file === 'reel/index.html' || enKits.includes(file) || guidePages.includes(file) ? 'en' : 'ko'

test('공개 문서 전체의 언어, 제목, 확대, 대표 주소, 공유 정보, 구조화 데이터와 사이트맵', () => {
  assert.deepEqual(Object.keys(pages).sort(), inventory.toSorted())
  assert.equal(new Set(Object.values(pages).map(p => p.title)).size, inventory.length)
  assert.deepEqual(urls.sort(), Object.keys(pages).map(file => base + pathOf(file)).sort())
  assert.ok(read('robots.txt').includes('Sitemap: ' + base + 'sitemap.xml'))
  for (const [file, page] of Object.entries(pages)) {
    const url = base + pathOf(file)
    assert.equal(tags(page, 'html')[0].lang, language(file))
    assert.deepEqual(meta(page, 'og:locale'), [language(file) === 'en' ? 'en_US' : 'ko_KR'])
    assert.equal(tags(page, 'h1').length, 1, file)
    assert.equal(tags(page, 'title').length, 1)
    assert.equal(meta(page, 'viewport').length, 1)
    assert.match(meta(page, 'viewport')[0], /width=device-width/)
    assert.doesNotMatch(meta(page, 'viewport')[0], /maximum-scale|user-scalable/)
    assert.deepEqual(tags(page, 'link').filter(l => l.rel === 'canonical').map(l => l.href), [url])
    assert.ok(meta(page, 'description')[0]?.length >= 25)
    assert.deepEqual(meta(page, 'og:description'), meta(page, 'description'))
    assert.deepEqual(meta(page, 'og:title'), [page.title])
    assert.deepEqual(meta(page, 'og:url'), [url])
    assert.deepEqual(meta(page, 'og:type'), [guides.includes(file) ? 'article' : 'website'])
    assert.equal(page.schema.length, 1)
    const [data] = page.schema
    assert.equal(data['@context'], 'https://schema.org')
    assert.equal(data.url, url)
    assert.equal(data.name, page.title)
    assert.equal(data.description, meta(page, 'description')[0])
    assert.deepEqual(data.inLanguage, file === 'ipo-ant-tycoon/index.html' ? ['ko', 'en'] : language(file))
    assert.equal(data['@type'], collections.includes(file) ? 'CollectionPage' : policies.includes(file) ? 'WebPage' :
      guides.includes(file) ? 'Article' : games.includes(file) ? 'VideoGame' : 'WebApplication', file)
    if (file.endsWith('index.html')) {
      assert.equal(meta(page, 'og:image').length, 1, file)
      assert.ok(meta(page, 'og:image:alt')[0], file)
    }
  }
})

test('장부 체험 검색 정보는 두 세율과 무료 체험을 표시한다', () => {
  const page = pages['bookkeep-demo/index.html']
  assert.match(page.title, /2027년 프리랜서 원천징수 계산기.*2\.2%.*3\.3%/)
  assert.match(meta(page, 'description')[0], /1인 사업자.*무료 간편장부/)
  assert.equal(page.schema[0].isAccessibleForFree, true)
  assert.deepEqual(page.schema[0].offers, { '@type': 'Offer', price: 0, priceCurrency: 'KRW' })
})

test('장부 체험 공유 이미지의 주소와 크기는 전용 PNG와 일치한다', () => {
  const page = pages['bookkeep-demo/index.html']
  const image = 'bookkeep-demo/og-bookkeep-demo.png'
  assert.deepEqual(meta(page, 'og:site_name'), ['장부 키트'])
  assert.deepEqual(meta(page, 'og:image'), [base + image])
  const png = readFileSync(image)
  assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a')
  assert.equal(png.toString('ascii', 12, 16), 'IHDR')
  assert.deepEqual(meta(page, 'og:image:width'), ['1200'])
  assert.deepEqual(meta(page, 'og:image:height'), ['630'])
  assert.equal(png.readUInt32BE(16), 1200)
  assert.equal(png.readUInt32BE(20), 630)
  assert.match(meta(page, 'og:image:alt')[0], /3\.3%.*2\.2%.*1,000,000원/)
})

test('한국어 허브의 공유 정보와 PNG는 무료 체험 6종을 안내한다', () => {
  const page = pages[hub]
  const image = 'solo-pack/preview.png'
  const png = readFileSync(image)
  assert.match(page.title, /6종 무료 체험/)
  assert.deepEqual(meta(page, 'og:site_name'), ['1인 사업자 실무 키트'])
  assert.deepEqual(meta(page, 'og:image'), [base + image])
  assert.deepEqual(meta(page, 'og:image:width'), ['1200'])
  assert.deepEqual(meta(page, 'og:image:height'), ['630'])
  assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a')
  assert.equal(png.toString('ascii', 12, 16), 'IHDR')
  assert.equal(png.readUInt32BE(16), 1200)
  assert.equal(png.readUInt32BE(20), 630)
  const [alt] = meta(page, 'og:image:alt')
  assert.match(alt, /6종 무료 체험.*견적서, 청구·미수금, 입금 대조, 세무자료, 급여, 장부/)
  const orderedDemos = ['quote', 'bill', 'match', 'tax', 'payroll', 'bookkeep']
  const demoHrefs = tags(page, 'a').map(({ href }) => href).filter(href => href.startsWith('../'))
  assert.deepEqual(demoHrefs, orderedDemos.map(name => '../' + name + '-demo/index.html'))
  assert.deepEqual(page.schema[0].hasPart.map(({ url }) => url), orderedDemos.map(name => base + name + '-demo/'))
})

for (const [name, label, alt] of [
  ['bill', '청구·미수금 키트', /1,408,000원.*1,280,000원.*128,000원/],
  ['match', '입금 대조 키트', /12명.*16줄.*미입금 2명.*80,000원.*중복 의심은 1건/],
  ['payroll', '급여 키트', /10,700원.*14시간.*149,800원.*15시간.*192,600원/],
  ['quote', '견적서 키트', /1,800,000원.*180,000원.*1,980,000원/],
  ['tax', '세무자료 키트', /110만 원 일곱 칸.*가상 거래 27건/],
]) {
  test(`${label}의 전용 공유 PNG와 메타데이터가 일치한다`, () => {
    const dir = `${name}-demo`
    const page = pages[`${dir}/index.html`]
    const path = `${dir}/og-${dir}.png`
    assert.deepEqual(meta(page, 'og:site_name'), [label])
    assert.deepEqual(meta(page, 'og:image'), [base + path])
    const png = readFileSync(path)
    assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a')
    assert.equal(png.toString('ascii', 12, 16), 'IHDR')
    assert.equal(png.readUInt32BE(16), 1200)
    assert.equal(png.readUInt32BE(20), 630)
    assert.deepEqual(meta(page, 'og:image:width'), ['1200'])
    assert.deepEqual(meta(page, 'og:image:height'), ['630'])
    assert.match(meta(page, 'og:image:alt')[0], alt)
  })
}

test('장부 계산기는 블로그 세율을 선택하고 다음 입력에서 두 금액을 즉시 갱신한다', () => {
  const source = read('bookkeep-demo/index.html')
  const script = source.split('<script>')[1].split('</script>')[0]
  const nodes = new Map()
  const node = id => {
    if (!nodes.has(id)) nodes.set(id, {
      value: id === 'net' ? '967,000' : '',
      addEventListener(event, callback) { this[event] = callback },
      setAttribute() {},
    })
    return nodes.get(id)
  }
  const rates = [{ value: '3', checked: true }, { value: '2', checked: false }]
  runInNewContext(script, { URLSearchParams, window: { location: { search: '?rate=2.2' } }, document: {
    getElementById: node,
    querySelector: query => query.endsWith(':checked') ? (rates[1].checked ? rates[1] : rates[0]) : rates[1],
    querySelectorAll: () => [],
  } })
  assert.equal(node('net').value, '978,000')
  assert.equal(node('gross').textContent, '1,000,000원')
  assert.equal(node('held').textContent, '22,000원')
  node('net').value = '489000'
  node('net').input()
  assert.equal(node('gross').textContent, '500,000원')
  assert.equal(node('held').textContent, '11,000원')

  for (const text of ['1000000원', ' 1,000,000 원 ', '1, 000,\u00a0000 원']) {
    node('net').value = text
    node('net').input()
    assert.equal(node('gross').textContent, '1,022,480원', text)
    assert.equal(node('held').textContent, '22,480원', text)
    assert.equal(node('err').textContent, '', text)
    node('net').change()
    assert.equal(node('net').value, '1,000,000', text)
  }
  for (const text of ['- 1원', '0원', '백만 원', '1원2', '1,00원', '1,,000 원']) {
    node('net').value = text
    node('net').input()
    assert.match(node('err').textContent, /^1원 이상의 숫자/, text)
    assert.equal(node('gross').textContent, '금액을 입력해 주세요', text)
  }
  node('net').value = ' 100,000,000,000 원 '
  node('net').input()
  assert.equal(node('err').textContent, '')
  node('net').value = ' 100,000,000,001 원 '
  node('net').input()
  assert.equal(node('err').textContent, '1,000억 원까지 계산합니다.')
  assert.equal(node('gross').textContent, '금액을 입력해 주세요')
})

test('청구, 입금 대조, 견적 체험은 기존 가격과 무료 범위를 표시한다', () => {
  for (const [name, copy] of [
    ['bill', ['5줄까지', '지원하지 않습니다', '무료', '크티 상품 페이지에서 확인']],
    ['match', ['20명까지', '인원을 제한하지 않습니다', '0원', '9,900원']],
    ['quote', ['6줄, 인쇄', '용역계약서 인쇄와 워드용 파일(rtf)', '12,900원']],
  ]) {
    const page = pages[`${name}-demo/index.html`]
    for (const line of copy) assert.ok(page.text.includes(line), `${name}: ${line}`)
  }
})

function checkLink(href, source) {
  assert.ok(href?.trim(), source)
  const u = new URL(href, base + source)
  assert.equal(u.origin + '/', base)
  assert.ok(!u.username && !u.password && !u.search)
  const file = decodeURIComponent(u.pathname.slice(1)) + (u.pathname.endsWith('/') ? 'index.html' : '')
  assert.ok(existsSync(file), source + ' -> ' + file)
  let dir = '.'
  for (const segment of file.split('/')) {
    assert.ok(readdirSync(dir).includes(segment), file)
    dir = join(dir, segment)
  }
  if (u.hash) assert.ok(pages[file].tags.some(([, p]) => p.id === u.hash.slice(1)), href)
}

function storeLinks(file) {
  if (file === 'index.html' || tools.includes(file)) {
    return ['https://minion.toss.im/pGfjjg7j', ...storeLinks(file === 'paycheck/index.html' ? 'payroll-demo/index.html' : 'quote-demo/index.html')]
  }
  if (guidePages.includes(file)) return file === guideHub ? [] : ['https://cacx.gumroad.com/l/' + guideLinks[file][1]]
  if (enKits.includes(file)) {
    const slugs = file === enHub ? [...Object.values(enProducts), 'solo-business-os-bundle', 'freelance-pricing-retainer-os', 'solo-maker-launch-os'] : [enProducts[file]]
    return slugs.map(s => 'https://cacx.gumroad.com/l/' + s)
  }
  const ids = file === hub ? Object.values(products).flat() : products[posix.dirname(file)] ?? []
  const gigs = { 136120: 978013, 136233: 995351, 136141: 978064, 136211: 978906, 136149: 978073, 136133: 978051 }
  return ids.flatMap(id => [
    'https://ctee.kr/item/store/' + id,
    ...(gigs[id] ? ['https://kmong.com/gig/' + gigs[id]] : []),
  ])
}

function checkHref(file, tag, attrs) {
  if ((isKit(file) || file === orbit) && tag === 'link' && attrs.rel === 'icon' && attrs.href === 'data:,') return
  if (tag === 'a' && storeLinks(file).includes(attrs.href)) {
    assert.equal(attrs.rel, 'noopener noreferrer')
    assert.ok(!('ping' in attrs || 'referrerpolicy' in attrs || 'attributionsrc' in attrs))
    return
  }
  checkLink(attrs.href, file)
}

test('체험 링크는 오프라인 문서로 왕복하고 상품 주소는 각 키트에 맞는 것만 허용한다', () => {
  assert.deepEqual(pages[hub].schema[0].hasPart.map(p => p.url).sort(), demos.map(f => base + pathOf(f)))
  for (const file of [hub, ...demos]) {
    const hrefs = tags(pages[file], 'a').map(a => a.href).filter(h => !h.startsWith('#'))
    const internal = file === hub ? demos : [hub]
    assert.deepEqual(hrefs.sort(), [...internal.map(f => '../' + f), ...storeLinks(file)].sort(), file)
    assert.match(pages[file].css, /:focus-visible\s*\{outline:3px/)
    assert.match(pages[file].css, /overflow-wrap:anywhere/)
    assert.doesNotMatch(pages[file].css, /100vw|overflow-x:\s*hidden|url\s*\(|@import/i)
    assert.doesNotMatch(read(file), /\b(?:fetch|sendBeacon|WebSocket|XMLHttpRequest|EventSource|localStorage|sessionStorage|indexedDB)\b/)
  }
})

test('영문 체험 3종과 실제 판매 중인 상품만 연결하고 입력을 별도 저장소에 기록하거나 보내지 않는다', () => {
  assert.deepEqual(pages[enHub].schema[0].hasPart.map(p => p.url), enDemos.map(file => base + file))
  for (const file of enKits) {
    const links = tags(pages[file], 'a').map(a => a.href)
    const internal = file === enHub ? enDemos : [enHub]
    for (const target of [...internal.map(f => posix.basename(f)), ...storeLinks(file)]) {
      assert.ok(links.includes(target), file + ' -> ' + target)
    }
    assert.deepEqual([...new Set(links.filter(h => h.startsWith('https:')))].sort(), storeLinks(file).sort())
    assert.doesNotMatch(read(file), /[가-힣ㄱ-ㅎㅏ-ㅣ]|[—–•]|\*\*|\b(?:fetch|sendBeacon|WebSocket|XMLHttpRequest|EventSource|localStorage|sessionStorage|indexedDB|innerHTML|document\.cookie)\b/)
    assert.match(pages[file].css, /:focus-visible\s*\{outline:3px/)
    assert.doesNotMatch(pages[file].css, /overflow-x:\s*hidden|100vw/)
    assert.ok(tags(pages[file], 'script').every(s => !s.src))
    assert.throws(() => checkHref(file, 'a', { href: storeLinks(file)[0] + '?x=1', rel: 'noopener noreferrer' }))
    assert.throws(() => checkHref(file, 'a', { href: storeLinks(file)[0], rel: 'noopener' }))
  }
})

test('영문 안내 6편은 심사한 원고 그대로이며 체험판과 상품으로 이어진다', () => {
  const built = python(['_tests/guides.py', '--check'])
  assert.equal(built.status, 0, built.stderr)
  assert.ok(tags(pages[enHub], 'a').some(a => a.href === 'guides/index.html'))
  const flat = s => s.replace(/\s+/g, ' ').trim()
  const inbound = {}
  for (const file of guidePages) {
    const page = pages[file]
    const links = tags(page, 'a').map(a => a.href)
    const others = guides.filter(f => f !== file && links.includes(posix.basename(f)))
    assert.equal(others.length, file === guideHub ? guides.length : 3, file)
    for (const other of others) inbound[other] = (inbound[other] ?? 0) + 1
    assert.deepEqual(links.filter(h => h.startsWith('https:')), storeLinks(file))
    assert.doesNotMatch(read(file), /[가-힣ㄱ-ㅎㅏ-ㅣ]|[—–•]|\*\*|<(?:form|iframe|input)\b/)
    assert.match(page.css, /:focus-visible\s*\{outline:3px/)
    assert.doesNotMatch(page.css, /overflow-x\s*:\s*hidden|100vw/i)
    if (file === guideHub) {
      assert.deepEqual(page.schema[0].hasPart.map(p => p.url), guides.map(f => base + f))
      continue
    }
    assert.ok(links.includes('../' + guideLinks[file][0]), file)
    assert.equal(page.schema[0].headline, page.title)
    const shown = flat(page.text.join(' '))
    const source = read('_tests/guides/' + posix.basename(file, '.html') + '.txt').trim().split(/\r?\n/)
    assert.equal(source.pop(), base + 'en-pack/' + guideLinks[file][0].replace('index.html', ''))
    for (const line of source) {
      const cells = line.startsWith('| ') ? line.split('|') : [line]
      for (const cell of cells) if (!/^[\s-]*$/.test(cell)) assert.ok(shown.includes(flat(cell)), file + ': ' + cell)
    }
  }
  for (const file of guides) assert.ok(inbound[file] >= 3, file)
})

test('영문 4개 페이지의 공용 OG PNG, 좁은 화면 스타일 및 상품 구성', () => {
  const path = 'en-pack/og-en-pack.png'
  const png = readFileSync(path)
  assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a')
  const size = [png.readUInt32BE(16), png.readUInt32BE(20)]
  assert.deepEqual(size, [1200, 630])
  for (const file of enKits) {
    const page = pages[file]
    assert.deepEqual(meta(page, 'og:site_name'), ['Freelance Desks'])
    assert.deepEqual(meta(page, 'og:image'), [base + path])
    assert.deepEqual(meta(page, 'og:image:width'), [String(size[0])])
    assert.deepEqual(meta(page, 'og:image:height'), [String(size[1])])
    assert.match(meta(page, 'og:image:alt')[0], /three free demos.*\$360.*\$500.*\$300/)
    assert.match(page.css, /@media\(max-width:(?:380|480)px\)/)
    assert.match(page.css, /(?:\.primary|h1)[^{}]*\{[^}]*text-wrap:balance/)
    for (const link of tags(page, 'a').filter(a => storeLinks(file).includes(a.href))) {
      assert.equal(link.target, '_blank', file)
    }
  }
  const bundle = pages[enHub].text.join(' ')
  assert.match(bundle, /\$39 once.*Invoice to Paid and Tax & Profit.*The Change-Order Desk is sold separately\./s)
})

test('영문 숫자 붙여넣기 규칙은 금액을 정규화하고 잘못된 표기는 계산에 넣지 않는다', () => {
  for (const file of enKits) {
    const listener = read(file).match(/document\.addEventListener\('paste',[\s\S]+?\n\}\)/)?.[0]
    assert.ok(listener, file)
    const added = new Map()
    runInNewContext(listener, { document: { addEventListener: (name, fn) => added.set(name, fn) }, Event })
    const paste = added.get('paste')
    for (const [raw, value] of [
      [' $ 1, 234.50 ', '1234.50'],
      ['9\u202f001', '9001'],
      ['.25', '.25'],
      ['-2', '-2'],
      ['1,00.00', ''],
      ['1 2', ''],
      ['12USD', ''],
      ['2e2', ''],
      ['$$25', ''],
    ]) {
      const field = { type: 'number', value: '120', dispatchEvent: event => {
        assert.equal(event.type, 'input')
        assert.equal(event.bubbles, true)
      } }
      let handled = false
      paste({ target: field, clipboardData: { getData: type => {
        assert.equal(type, 'text/plain')
        return raw
      } }, preventDefault: () => { handled = true } })
      assert.equal(handled, true, file)
      assert.equal(field.value, value, file + ' ' + raw)
    }
  }
})

test('다른 상품, 전송 속성, 외부 리소스와 빈 아이콘을 가장한 링크를 거부한다', () => {
  const file = 'bill-demo/index.html'
  const href = storeLinks(file)[0]
  const rel = 'noopener noreferrer'
  for (const target of [href + '?x=1', href + '#x', storeLinks('tax-demo/index.html')[0], 'data:,', '//external.invalid/']) {
    assert.throws(() => checkHref(file, 'a', { href: target, rel }))
  }
  assert.throws(() => checkHref(file, 'a', { href }))
  assert.throws(() => checkHref(file, 'a', { href, rel, ping: href }))
  assert.throws(() => checkHref(file, 'link', { href, rel: 'preload' }))
  assert.throws(() => checkHref(file, 'link', { href: 'data:,x', rel: 'icon' }))
})

test('링크, 조각 주소, 설치 정보, 이미지 크기, 게임과 정책 진입 경로', () => {
  for (const [file, page] of Object.entries(pages)) {
    const ids = page.tags.map(([, p]) => p.id).filter(Boolean)
    assert.equal(new Set(ids).size, ids.length)
    for (const [tag, p] of page.tags) {
      if ('href' in p) checkHref(file, tag, p)
      if ('src' in p) checkLink(p.src, file)
      if ('poster' in p) checkLink(p.poster, file)
      for (const key of ['ping', 'srcset', 'attributionsrc']) assert.ok(!(key in p), file)
      assert.notEqual(p['http-equiv']?.toLowerCase(), 'refresh')
      for (const id of [p.for, p['aria-describedby'], p['aria-labelledby']].filter(Boolean).join(' ').split(/\s+/).filter(Boolean)) {
        assert.ok(ids.includes(id), file + ' #' + id)
      }
      if (p.property === 'og:image') checkLink(p.content, file)
    }
    for (const img of tags(page, 'img')) assert.ok(+img.width && +img.height && 'alt' in img)
  }
  for (const href of ['odd-shop/', 'privacy.html', 'odd-shop/privacy.html', 'solo-pack/', 'en-pack/']) {
    assert.ok(tags(pages['index.html'], 'a').some(a => a.href === href))
  }
  for (const file of ['index.html', hub]) {
    for (const part of pages[file].schema[0].hasPart) if (part.url) checkLink(part.url, file)
  }
  const ant = JSON.parse(read('ipo-ant-tycoon/manifest.webmanifest'))
  for (const href of [ant.id, ant.start_url, ant.scope, ...ant.icons.map(i => i.src)]) checkLink(href, 'ipo-ant-tycoon/manifest.webmanifest')
  for (const href of [manifest.start_url, manifest.scope, ...manifest.icons.map(i => i.src)]) {
    checkLink(href, 'odd-shop/manifest.webmanifest')
  }
  for (const icon of manifest.icons) {
    const png = readFileSync('odd-shop/' + icon.src)
    assert.equal(png.readUInt32BE(16) + 'x' + png.readUInt32BE(20), icon.sizes)
  }
  assert.match(pages['privacy.html'].text.join(' '), /gmail\.readonly/)
  assert.equal(tags(pages['index.html'], 'script').filter(s => s.src).length, 0)
  assert.doesNotMatch(css, /@import|url\(/)
})

// 배포 의무가 있는 원문에서만 글꼴 저작권자의 고지 한 곳을 구분한다.
function publicSource(file) {
  const source = read(file).replaceAll('\r\n', '\n')
  if (file.replaceAll('\\', '/') !== 'facet-orbit/FONT-LICENSES.txt') return source
  assert.equal(createHash('sha256').update(source).digest('hex'),
    'eea1c5835100e42f66325dfaa1f04d8280e2ee172034eb5522c94fe2866eb648')
  return source.replace('(astigma@astigmatic.com)', '')
}

test('정적 파일에 개인 연락처, 계좌, 식별번호, 내부 파일 주소를 싣지 않는다', () => {
  const sensitive = /[\w.+-]+@[\w.-]+\.[a-z]{2,}|mailto:|(?:^|\D)01[016789][ .-]?\d{3,4}[ .-]?\d{4}(?!\d)|\b\d{6}-[1-4]\d{6}\b|(?:계좌번호|실명|도로명주소)\s*[:：]|[a-z]:[\\/]users[\\/]|file:\/\/|\/(?:users|home)\/[^/]+\/|localhost:\d+/i
  for (const file of readdirSync('.', { recursive: true })) {
    if (file.startsWith('.') || file.startsWith('_') || !/\.(html|css|js|webmanifest|xml|txt)$/.test(file)) continue
    assert.equal(sensitive.test(publicSource(file)), false, file)
  }
})

function light(hex) {
  const v = hex.match(/../g).map(h => parseInt(h, 16) / 255).map(n => n <= .04045 ? n / 12.92 : ((n + .055) / 1.055) ** 2.4)
  return v[0] * .2126 + v[1] * .7152 + v[2] * .0722
}

function contrast(a, b) {
  return (Math.max(a, b) + .05) / (Math.min(a, b) + .05)
}

test('대비 공식은 흑백 21:1, 동일 색 1:1이며 순서와 무관하다', () => {
  assert.equal(contrast(light('000000'), light('ffffff')), 21)
  assert.equal(contrast(light('ffffff'), light('000000')), 21)
  assert.equal(contrast(light('252220'), light('252220')), 1)
})

test('360px 단일 열, 줄바꿈, 키보드 초점, 양쪽 색상 모드의 글자 대비', () => {
  for (const text of [css, pages['odd-shop/index.html'].css]) {
    assert.equal(text.split('{').length, text.split('}').length)
    assert.match(text, /:focus-visible\s*\{[^}]*outline: 3px/)
    assert.match(text, /overflow-wrap: anywhere/)
    assert.doesNotMatch(text, /100vw|overflow-x:\s*hidden/)
  }
  assert.match(css, /@media \(max-width: 36rem\)[^{]*\{\s*\.shop\s*\{\s*grid-template-columns: minmax\(0, 1fr\);/)
  assert.match(css, /flex-wrap: wrap/)
  assert.match(css, /min-height: 44px/)
  assert.match(css, /prefers-color-scheme: dark/)
  const palettes = [...css.matchAll(/:root\s*\{([^}]+)\}/g)]
  assert.equal(palettes.length, 2)
  for (const [, rules] of palettes) {
    const colors = Object.fromEntries([...rules.matchAll(/--([\w-]+): #([\da-f]{6});/gi)].map(([, k, v]) => [k, light(v)]))
    for (const bg of ['paper', 'shelf', 'button']) {
      for (const fg of bg === 'button' ? ['on-button'] : ['ink', 'muted', 'link', 'focus']) {
        assert.ok(contrast(colors[bg], colors[fg]) >= 4.5, bg + ' ' + fg)
      }
    }
  }
})

function lifetime(handler) {
  let pending
  handler({ waitUntil(promise) { pending = promise } })
  assert.ok(pending, '서비스 워커가 작업 완료까지 기다려야 한다')
  return pending
}

test('게임은 자기 캐시만 교체하고 다른 문서와 외부 요청에 개입하지 않는다', async () => {
  const events = {}, deleted = [], shell = []
  const self = { registration: { scope: base + 'odd-shop/' }, clients: { claim() {} }, skipWaiting() {},
    addEventListener(name, fn) { events[name] = fn } }
  const caches = { keys: async () => ['other-app', 'odd-shop-old', 'odd-shop-mx7n25e1', 'odd-shop-static-2'],
    delete: key => deleted.push(key),
    open: async () => ({ addAll: paths => shell.push(...paths), match: () => 'offline',
      keys: async () => [{ url: self.registration.scope + 'index.html' }] }) }
  runInNewContext(read('odd-shop/sw.js'), { self, caches, URL, fetch: async () => { throw Error('offline') } })
  await lifetime(events.install)
  await lifetime(events.activate)
  assert.deepEqual(deleted, ['odd-shop-mx7n25e1', 'odd-shop-static-2'])
  let offline
  events.fetch({ request: { method: 'GET', mode: 'navigate', url: base + 'odd-shop/' },
    respondWith(p) { offline = p } })
  assert.equal(await offline, 'offline')
  for (const path of shell) checkLink(path, 'odd-shop/sw.js')
  for (const asset of ['src', 'href']) {
    const value = pages['odd-shop/index.html'].tags.map(([, tag]) => tag[asset]).find(v => v?.includes('/assets/'))
    assert.ok(shell.includes(value))
  }
  for (const url of [base, base + 'odd-shop/privacy.html', 'https://example.invalid/']) {
    events.fetch({ request: { method: 'GET', url }, respondWith: () => assert.fail(url) })
  }
})

for (const [name, page] of Object.entries(pages)) {
  test(name + ' 실제 문구의 G4 검사', () => {
    const tmp = mkdtempSync('_tests/copy-')
    try {
      const file = join(tmp, 'copy.txt')
      const text = [page.title, ...meta(page, 'description'), ...meta(page, 'og:image:alt'), ...page.text]
      for (const [, attrs] of page.tags) {
        for (const key of ['aria-label', 'alt', 'placeholder', 'title']) if (attrs[key]) text.push(attrs[key])
      }
      if (name === 'odd-shop/index.html') text.push(manifest.description)
      if (name === orbit) {
        // Include the 2.1.3 guidance and end-of-run labels written by the game.
        const labels = [...read('facet-orbit/orbit.js').matchAll(/"([^"\n\\]*[가-힣][^"\n\\]*)"/g)]
        assert.ok(labels.some(([, label]) => label === '90초를 다 썼어요'))
        text.push(...labels.map(([, label]) => label))
      }
      if (name === orbit || name === 'index.html' || isKit(name)) {
        assert.doesNotMatch(text.join('\n'), /[—–•]|\*\*/)
      }
      writeFileSync(file, text.join('\n'))
      // 심사한 계산표의 식 세 칸만 원문 그대로 둔다. 다른 반복 표현은 계속 걸러낸다.
      const sums = name === 'en-pack/guides/revenue-expenses-tax-reserve-split.html'
        ? ['$7,800 less $1,550', '$1,375 less $525', '$6,250 less $1,375'].flatMap(s => ['--preserve', s]) : []
      const result = python(['-m', 'gwg', 'check', file, '--mode', 'public', '--platform', 'generic', '--no-record', ...sums])
      assert.ok(result.stdout, result.stderr)
      const report = JSON.parse(result.stdout)
      const issues = [report.hard_hits, report.must_check, report.ai_tell_warnings, report.time_warnings].flat()
      if (issues.length) console.log(name, issues)
      assert.equal(report.hard_count, 0, name)
      assert.equal(result.status, 0, name + ': ' + report.status)
    } finally {
      rmSync(join(tmp, 'copy.txt'), { force: true })
      rmdirSync(tmp)
    }
  })
}

test('기존 공개 문서와 정적 리소스의 경로 및 대소문자가 정확하다', () => {
  const expected = ['/', '/index.html', '/privacy.html', '/site.css', '/robots.txt', '/sitemap.xml',
    '/odd-shop/', '/odd-shop/index.html', '/odd-shop/privacy.html', '/odd-shop/sw.js',
    '/odd-shop/manifest.webmanifest', '/odd-shop/icons/icon-192.png', '/odd-shop/icons/icon-512.png',
    '/odd-shop/assets/index-BgWTF39X.js', '/odd-shop/assets/index-Cgi1LCJt.css']
  for (const path of expected) {
    checkLink(path, 'index.html')
    const file = path.slice(1) + (path.endsWith('/') ? 'index.html' : '')
    assert.ok(readFileSync(file).length, path)
  }
  assert.match(read('_config.yml'), /exclude:\s+- _tests\s+- docs/)
  assert.deepEqual(read('robots.txt').trim().split(/\r?\n/).filter(Boolean), ['User-agent: *', 'Allow: /', 'Sitemap: ' + base + 'sitemap.xml'])
})

const sdk = 'https://h5sdk.onestore.net/lib/v1.2.0/onestore-h5-sdk.min.js'
const formerSdk = 'onestore-h5-sdk-1.2.0.min.js'
const gameScripts = {
  'ipo-ant-tycoon/index.html': ['./onestore.js', './game.js'],
  'stardust-bakery/index.html': ['./onestore.js', './game.js'],
  'moving-block-puzzle/index.html': ['./assets/onestore.js', './assets/index-BrKNLq6Y.js'],
}
const loaders = Object.entries(gameScripts).map(([file, [src]]) => posix.join(posix.dirname(file), src))
const sri = bytes => 'sha256-' + createHash('sha256').update(bytes).digest('base64')

test('결맞춤 3D 2.1.3는 지정한 실행본과 글꼴, 저작권 고지, 공유 사진만 담고 하위 경로 안에서 실행한다', () => {
  const page = pages[orbit]
  assert.deepEqual(readdirSync('facet-orbit').sort(), [
    'FONT-LICENSES.txt', 'THREE-LICENSE.txt', 'fonts.css', 'index.html', 'orbit.js', 'share.jpg', 'style.css',
  ])
  assert.equal(page.schema[0].softwareVersion, '2.1.3')
  assert.deepEqual(meta(page, 'og:image'), [base + 'facet-orbit/share.jpg'])
  assert.equal(readFileSync('facet-orbit/share.jpg').readUInt16BE(0), 0xffd8)
  assert.deepEqual(tags(page, 'link').filter(l => l.rel === 'stylesheet').map(l => l.href), ['fonts.css', 'style.css'])
  assert.deepEqual(tags(page, 'script').filter(s => s.src).map(s => s.src), ['orbit.js'])
  assert.equal(tags(page, 'base').length, 0)
  const csp = tags(page, 'meta').find(m => m['http-equiv'] === 'Content-Security-Policy').content
  assert.match(csp, /^default-src 'none'; base-uri 'none'; object-src 'none'; form-action 'none'; connect-src 'none'; img-src data:; font-src data:; style-src 'self'; script-src( 'sha256-[A-Za-z0-9+/]{43}='){2}$/)
  // 게시용 2.1.3의 실제 바이트를 고정한다. CSP와 SRI는 별도로 대조한다.
  const js = read('facet-orbit/orbit.js')
  assert.doesNotMatch(js, / style=|h5sdk\.onestore\.net|\b(?:fetch|sendBeacon|WebSocket|XMLHttpRequest|EventSource|import)\s*\(/)
  assert.equal(createHash('sha256').update(js).digest('hex'),
    '2db085f9b7231ae0ff4a96108739b6090d00e4e8313cc3aa4096c36dfb26b5ab')
  assert.equal(createHash('sha256').update(publicSource('facet-orbit/THREE-LICENSE.txt')).digest('hex'),
    'bfe119ea4fd413f5f7ca3fcd63adb0c4a073ed39daa2fe7d3e6b769e21272601')
})

function checkScript(file, source) {
  if (loaders.includes(file)) {
    const statement = "const { createSDK } = await import('" + sdk + "')"
    const probe = "fetch('" + sdk + "',"
    assert.ok(source.includes(statement), file)
    assert.ok(source.includes(probe), file)
    assert.match(source, /method: 'HEAD', credentials: 'omit', redirect: 'error', referrerPolicy: 'no-referrer'/)
    assert.match(source, /try\s*\{[\s\S]*?const \{ createSDK \} = await import\([^)]+\)\s+const sdk = createSDK\(\)[\s\S]*\}\s*catch\s*\{/)
    assert.doesNotMatch(source, /ONEstoreH5/)
    source = source.replace(statement, '').replace(probe, '')
    assert.doesNotMatch(source, /\b(?:import|fetch)\s*\(|https?:|['"\x60]\/\//i)
  }
  assert.equal(/https?:\/\/(?!www\.w3\.org\/|react\.dev\/errors\/|cacx097\.github\.io\/odd-shop\/)/.test(source), false, file)
}

test('원스토어 세 게임만 공식 SDK 모듈을 한 번씩 불러오고 로컬 사본은 두지 않는다', () => {
  assert.equal(existsSync(formerSdk), false)
  for (const [file, scripts] of Object.entries(gameScripts)) {
    const modules = tags(pages[file], 'script').filter(s => s.src)
    assert.deepEqual(modules.map(s => s.src), scripts)
    assert.ok(modules.every(s => s.type === 'module'))
    const loader = posix.join(posix.dirname(file), scripts[0])
    checkScript(loader, read(loader))
  }
})

test('SDK 주소 변형, 허용하지 않은 게임과 체험판의 SDK 사용을 거부한다', () => {
  const source = read(loaders[0])
  for (const url of [sdk + '?v=1', sdk + '.bak', sdk.replace('v1.2.0', 'latest'), sdk.replace('https:', '')]) {
    assert.throws(() => checkScript(loaders[0], source.replace(sdk, url)))
  }
  assert.throws(() => checkScript(loaders[0], source + "\nimport('" + sdk + "')"))
  for (const file of [hub, ...demos, ...policies, 'odd-shop/index.html']) {
    assert.throws(() => checkScript(file, source))
    assert.doesNotMatch(read(file), /h5sdk\.onestore\.net|ONEstoreH5|onestore-h5-sdk/i)
  }
})

for (const [file, page] of Object.entries(pages)) {
  test(file + ' 정책을 리소스보다 먼저 적용하고 허용한 인라인 코드와 게임 자산을 대조한다', () => {
    const policy = tags(page, 'meta').filter(t => t['http-equiv'] === 'Content-Security-Policy')
    assert.equal(policy.length, 1)
    const csp = policy[0].content
    assert.deepEqual(meta(page, 'referrer'), ['no-referrer'])
    const source = read(file).replaceAll('\r\n', '\n')
    const firstResource = source.search(/<(link|script|style|img|video)\b/i)
    assert.ok(source.indexOf('Content-Security-Policy') < firstResource)
    assert.ok(source.indexOf('no-referrer') < firstResource)
    const usesSdk = Object.hasOwn(gameScripts, file)
    assert.doesNotMatch(csp, /unsafe-|[*]|frame-ancestors|report-|nonce-/i)
    assert.deepEqual(csp.match(/https?:[^\s;]*/gi) ?? [], usesSdk ? [sdk, sdk] : [])
    const directives = Object.fromEntries(csp.split('; ').map(s => [s.split(' ')[0], s.split(' ').slice(1)]))
    assert.equal(Object.keys(directives).length, csp.split(';').length)
    for (const key of ['default-src', 'base-uri', 'object-src', 'form-action']) assert.deepEqual(directives[key], ["'none'"])
    for (const [key, values] of Object.entries(directives)) {
      for (const value of values) {
        if (usesSdk && ['script-src', 'connect-src'].includes(key) && value === sdk) continue
        if ((key === 'img-src' && isKit(file)) || (file === orbit && ['font-src', 'img-src'].includes(key))) assert.equal(value, 'data:')
        else assert.match(value, /^'(none|self|sha256-[A-Za-z0-9+/]{43}=)'$/)
      }
    }
    const external = tags(page, 'script').filter(s => s.src)
    const expected = []
    for (const [, tag, body] of source.matchAll(/<(script|style)\b[^>]*>([\s\S]*?)<\/\1>/g)) {
      if (!body.trim()) continue
      const token = "'" + sri(body) + "'"
      assert.ok(directives[tag + '-src'].includes(token), tag)
      expected.push(token)
    }
    assert.doesNotMatch(source, /\s(?:on\w+|style)\s*=|javascript:/i)
    if (file === 'odd-shop/index.html') {
      assert.deepEqual(external.map(s => s.src), ['./assets/index-BgWTF39X.js'])
      const hash = sri(readFileSync(posix.join('odd-shop', external[0].src)))
      assert.equal(external[0].integrity, hash)
      assert.ok(directives['script-src'].includes("'" + hash + "'"))
      expected.push("'" + hash + "'")
      assert.ok(directives['script-src'].includes("'self'"))
      for (const key of ['worker-src', 'connect-src', 'manifest-src']) assert.deepEqual(directives[key], ["'self'"])
      const style = tags(page, 'link').find(l => l.rel === 'stylesheet').href
      assert.doesNotMatch(read('odd-shop/' + style), /@import|url\s*\(/i)
      assert.deepEqual(directives['font-src'], ["'none'"])
    } else {
      assert.deepEqual(external.map(s => s.src), file === orbit ? ['orbit.js'] : gameScripts[file] ?? [])
      assert.deepEqual(directives['connect-src'] ?? directives['default-src'], usesSdk ? [sdk] : ["'none'"])
      if (usesSdk) {
        assert.ok(directives['script-src'].includes(sdk))
        assert.deepEqual(directives['worker-src'], ["'self'"])
      }
      for (const script of external) {
        const hash = sri(readFileSync(posix.join(posix.dirname(file), script.src)))
        assert.equal(script.integrity, hash)
        assert.ok(directives['script-src'].includes("'" + hash + "'"))
        expected.push("'" + hash + "'")
      }
      for (const token of directives['script-src']) assert.ok(expected.includes(token) || (usesSdk && token === sdk))
    }
    if (isKit(file)) {
      assert.deepEqual(directives['connect-src'], ["'none'"])
      assert.deepEqual(directives['img-src'], ['data:'])
      assert.ok(!csp.includes("'self'"))
      assert.deepEqual(tags(page, 'link').map(l => l.rel).sort(), ['canonical', 'icon'])
      assert.equal(tags(page, 'script').filter(s => s.type !== 'application/ld+json').length, file === hub || guidePages.includes(file) ? 0 : 1)
    }
    assert.equal(expected.length, (csp.match(/sha256-/g) ?? []).length)
  })
}

test('본문 건너뛰기와 정책 문서의 키보드 초점 및 언어 정보', () => {
  for (const file of inventory) {
    const page = pages[file]
    const [skip] = tags(page, 'a')
    const [main] = tags(page, 'main')
    assert.equal(skip.class, 'skip')
    assert.equal(skip.href, '#' + main.id)
    assert.equal(main.tabindex, '-1')
    assert.ok([page.schema[0].inLanguage].flat().includes(language(file)))
    assert.deepEqual(meta(page, 'og:locale'), [language(file) === 'ko' ? 'ko_KR' : 'en_US'])
  }
  assert.match(css, /forced-colors: active/)
})

function checkStylesheet(file, source) {
  // 배경이 필요한 두 게임만 같은 폴더에 있는 지정된 그림을 사용한다.
  const sheets = {
    'ipo-ant-tycoon/index.html': ['ant-bg', 'ant-crew', 'ant-fx', 'ant-ui'],
    'stardust-bakery/index.html': ['bread', 'guests', 'icons', 'naru', 'oven', 'sky'],
  }
  assert.doesNotMatch(source, /@import|https?:|image-set\s*\(/i)
  const paths = new Set()
  const rest = source.replace(/url\((art-[a-z-]+\.webp)\)/g, (_, path) => {
    paths.add(path)
    return ''
  })
  assert.doesNotMatch(rest, /url\s*\(/i, file)
  assert.deepEqual([...paths].sort(), (sheets[file] ?? []).map(name => 'art-' + name + '.webp'))
  for (const path of paths) checkLink(path, file)
}

test('게임 배경 그림에 외부 요청이나 경로 이탈을 추가할 수 없다', () => {
  const path = 'ipo-ant-tycoon/index.html'
  checkStylesheet(path, pages[path].css)
  for (const bad of ['url(//example.invalid/x)', 'url(../art-ant-bg.webp)', 'url(art-other.webp)', '@import "extra.css"']) {
    assert.throws(() => checkStylesheet(path, pages[path].css + bad))
  }
})

test('정적 자산과 설명에서 외부 전송 및 내부 주소나 연락처의 인코딩 흔적을 검사한다', () => {
  const contact = /mailto:|(?:tel|sms):(?=[+\d(%\s])|[\w.+-]+@[\w.-]+\.[a-z]{2,}/i
  for (const uri of ['tel:+', 'tel:0', 'sms:%2B', 'mailto:']) assert.ok(contact.test(uri))
  assert.equal(contact.test('search:!0,tel:!0'), false)
  for (const [file, page] of Object.entries(pages)) checkStylesheet(file, page.css)
  for (const file of readdirSync('.', { recursive: true })) {
    if (/^[._]|^docs[\\/]/.test(file) || !/\.(html|css|js|webmanifest|xml|txt|svg|json)$/.test(file)) continue
    const source = publicSource(file).replace(/%40|&#(?:64|x40);|\\u0040/gi, '@')
    assert.equal(contact.test(source), false, file)
    assert.equal(/(?:127\.0\.0\.1|localhost|0\.0\.0\.0):\d+|\.t3[\\/]|sourceMappingURL=|\/private\//i.test(source), false, file)
    if (file.endsWith('.css')) {
      const path = file.replaceAll('\\', '/')
      let sheet = source
      if (path === 'facet-orbit/fonts.css') {
        assert.equal(createHash('sha256').update(source).digest('hex'),
          '1ee18943fb6aefdb552a4f4bc5c2f3369b11d8bda0ef2440d1eff79ccba03ef1')
        const embedded = /url\(data:font\/woff2;base64,[A-Za-z0-9+/]+=*\)/g
        assert.equal(source.match(embedded)?.length, 3)
        sheet = source.replace(embedded, '')
      }
      assert.equal(/url\(/i.test(sheet), false, file)
      checkStylesheet(path, sheet)
    }
    if (file.endsWith('.js')) checkScript(file.replaceAll('\\', '/'), source)
  }
})

function simulated(scope = base + 'odd-shop/') {
  const events = {}, deleted = [], keys = new Map(), requests = []
  const self = { registration: { scope }, clients: { claim() {} },
    addEventListener(name, fn) { events[name] = fn } }
  const caches = {
    keys: async () => [...keys.keys()],
    delete: async name => deleted.push(name),
    open: async name => ({
      keys: async () => keys.get(name).map(url => ({ url })),
      match: async url => 'cached ' + url,
    }),
  }
  const fetch = async request => {
    requests.push(request.url)
    if (request.offline) throw Error('offline')
    return 'online'
  }
  runInNewContext(read('odd-shop/sw.js'), { self, caches, URL, Response, fetch })
  const activate = () => lifetime(events.activate)
  const get = (path, options = {}) => {
    let reply
    events.fetch({ request: { method: 'GET', url: scope + path, ...options }, respondWith(p) { reply = p } })
    return reply
  }
  return { keys, deleted, scope, activate, get, requests, caches }
}

test('개미 게임의 캐시는 무결성 검사 대상 파일을 모두 담고 다른 설치와 섞인 기록을 보존한다', async () => {
  const events = {}, deleted = [], shell = []
  const scope = base + 'ipo-ant-tycoon/'
  const legacy = 'ant-post-793ce2933ba76cda'
  const prefix = 'ant-post:' + scope + ':static:'
  const previous = prefix + '1'
  const self = { registration: { scope }, addEventListener(name, fn) { events[name] = fn } }
  const entries = [{ url: scope + 'index.html' }, { url: base + 'other/index.html' }]
  const scoped = [{ url: scope + 'index.html' }, { url: base + formerSdk }, { url: base + 'other.js' }]
  const caches = {
    keys: async () => [legacy, 'ant-post-other', previous, prefix + '2', prefix + '3', 'ant-post:' + base + ':static:1'],
    delete: async key => deleted.push(key),
    open: async key => ({
      addAll: async paths => {
        assert.equal(key, prefix + '2')
        shell.push(...paths)
      },
      keys: async () => key === previous ? scoped : entries,
      match: async url => url,
    }),
  }
  runInNewContext(read('ipo-ant-tycoon/sw.js'), { self, caches, URL })
  await lifetime(events.install)
  for (const file of shell) {
    assert.ok(new URL(file, scope).href.startsWith(scope), file)
    checkLink(file, 'ipo-ant-tycoon/sw.js')
  }
  for (const src of gameScripts['ipo-ant-tycoon/index.html']) assert.ok(shell.includes(src))
  await lifetime(events.activate)
  assert.deepEqual(deleted, [])
  entries.pop()
  scoped.pop()
  await lifetime(events.activate)
  assert.deepEqual(deleted, [legacy, previous])
  for (const url of [base, scope + 'other/', 'https://example.invalid/', sdk, base + formerSdk]) {
    events.fetch({ request: { method: 'GET', mode: 'navigate', url }, respondWith: () => assert.fail(url) })
  }
  let response
  events.fetch({ request: { method: 'GET', mode: 'navigate', url: scope }, respondWith: p => { response = p } })
  assert.equal(await response, scope + 'index.html')
})

test('동일 출처의 비슷한 이름, 다른 설치 경로, 섞인 기록과 현재 캐시를 지키고 이전 버전만 정리한다', async () => {
  const { scope, keys, activate, deleted } = simulated()
  const prefix = 'odd-shop:' + scope + ':static:'
  for (const name of ['odd-shop-old', 'odd-shop-today', 'odd-shop-static-20', 'odd-shop:' + scope + 'sub/:static:2',
    prefix + '2', prefix + '3', prefix + '4', prefix + '2:other']) keys.set(name, [scope + 'index.html'])
  keys.set('odd-shop-static-2', [scope + 'index.html', base + 'other/'])
  keys.set('odd-shop-mx7n25e1', [base + 'other/index.html'])
  await activate()
  assert.deepEqual(deleted, [prefix + '2', prefix + '3'])
})

test('게임 셸 목록 밖의 주소가 하나라도 섞인 이전 캐시를 보존한다', async () => {
  const { scope, keys, activate, deleted } = simulated()
  const prefix = 'odd-shop:' + scope + ':static:'
  const index = scope + 'index.html'
  keys.set('odd-shop-static-2', [index, scope + 'sub-app/data.json'])
  keys.set(prefix + '2', [index, scope + 'privacy.html'])
  keys.set('odd-shop-mx7n25e1', [index, scope + 'index.html?from=sub-app'])
  keys.set(prefix + '1', [index, scope + 'icons/icon-192.png'])
  await activate()
  assert.deepEqual(deleted, [prefix + '1'])
})

test('현재 워커보다 낮은 숫자 버전의 캐시만 정리한다', async () => {
  const { scope, keys, activate, deleted } = simulated()
  const prefix = 'odd-shop:' + scope + ':static:'
  for (const version of ['1', '2', '3', '4', '5', '10', '2x', '']) {
    keys.set(prefix + version, [scope + 'index.html'])
  }
  await activate()
  assert.deepEqual(deleted, [prefix + '1', prefix + '2', prefix + '3'])
})

test('별도 설치에서는 이전 공개판 캐시 이름도 지우지 않는다', async () => {
  const { scope, keys, activate, deleted } = simulated(base + 'other/')
  keys.set('odd-shop-static-2', [scope + 'index.html'])
  await activate()
  assert.deepEqual(deleted, [])
})

test('검색 조건이 붙은 게임만 오프라인 첫 화면으로 열며 정책과 부분 파일은 통과시킨다', async () => {
  const { scope, get, requests } = simulated()
  for (const path of ['', 'index.html']) {
    assert.equal(await get(path + '?from=home', { mode: 'navigate', offline: true }), 'cached ' + scope + path)
    assert.equal(await get(path, { mode: 'navigate' }), 'online')
  }
  assert.equal(requests.length, 4)
  assert.equal(get('privacy.html?x=1', { mode: 'navigate' }), undefined)
  assert.equal(get('index.html', { method: 'POST' }), undefined)
  assert.equal(get('icons/icon-192.png', { headers: new Headers({ Range: 'bytes=0-5' }) }), undefined)
})

test('저장소를 못 열어도 연결된 기기에서는 게임 파일과 문서를 읽는다', async () => {
  const { caches, get } = simulated()
  caches.open = async () => { throw Error('blocked') }
  assert.equal(await get('icons/icon-192.png'), 'online')
  assert.equal(await get('', { mode: 'navigate' }), 'online')
  assert.equal((await get('', { mode: 'navigate', offline: true })).type, 'error')
})
