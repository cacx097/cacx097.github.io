import test from 'node:test'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmdirSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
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

test('공개된 네 문서의 언어, 제목, 확대, 대표 주소, 공유 정보, 구조화 데이터와 사이트맵', () => {
  assert.deepEqual(Object.keys(pages).sort(), ['index.html', 'odd-shop/index.html', 'odd-shop/privacy.html', 'privacy.html'])
  assert.equal(new Set(Object.values(pages).map(p => p.title)).size, 4)
  assert.deepEqual(urls.sort(), Object.keys(pages).map(file => base + pathOf(file)).sort())
  assert.ok(read('robots.txt').includes('Sitemap: ' + base + 'sitemap.xml'))
  for (const [file, page] of Object.entries(pages)) {
    const url = base + pathOf(file)
    assert.equal(tags(page, 'html')[0].lang, 'ko')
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
    assert.deepEqual(meta(page, 'og:type'), ['website'])
    assert.equal(page.schema.length, 1)
    const [data] = page.schema
    assert.equal(data['@context'], 'https://schema.org')
    assert.equal(data.url, url)
    assert.equal(data.name, page.title)
    assert.equal(data.description, meta(page, 'description')[0])
    assert.equal(data['@type'], file === 'index.html' ? 'CollectionPage' : file.endsWith('privacy.html') ? 'WebPage' : 'VideoGame')
    if (file.endsWith('index.html')) assert.ok(meta(page, 'og:image:alt')[0])
  }
})

function checkLink(href, source) {
  assert.ok(href?.trim(), source)
  const u = new URL(href, base + source)
  assert.equal(u.origin + '/', base)
  assert.ok(!u.username && !u.password && !u.search)
  const file = decodeURIComponent(u.pathname.slice(1)) + (u.pathname.endsWith('/') ? 'index.html' : '')
  assert.ok(existsSync(file), source + ' -> ' + file)
  const entries = readdirSync(file.includes('/') ? file.slice(0, file.lastIndexOf('/')) : '.')
  assert.ok(entries.includes(file.split('/').at(-1)), file)
  if (u.hash) assert.ok(pages[file].tags.some(([, p]) => p.id === u.hash.slice(1)), href)
}

test('링크, 조각 주소, 설치 정보, 이미지 크기, 게임과 정책 진입 경로', () => {
  for (const [file, page] of Object.entries(pages)) {
    const ids = page.tags.map(([, p]) => p.id).filter(Boolean)
    assert.equal(new Set(ids).size, ids.length)
    for (const [, p] of page.tags) {
      if ('href' in p) checkLink(p.href, file)
      if ('src' in p) checkLink(p.src, file)
      if (p.property === 'og:image') checkLink(p.content, file)
    }
    for (const img of tags(page, 'img')) assert.ok(+img.width && +img.height && 'alt' in img)
  }
  for (const href of ['odd-shop/', 'privacy.html', 'odd-shop/privacy.html']) {
    assert.ok(tags(pages['index.html'], 'a').some(a => a.href === href))
  }
  for (const part of pages['index.html'].schema[0].hasPart) if (part.url) checkLink(part.url, 'index.html')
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

test('정적 파일에 개인 연락처, 계좌, 식별번호, 내부 파일 주소를 싣지 않는다', () => {
  const sensitive = /[\w.+-]+@[\w.-]+\.[a-z]{2,}|mailto:|(?:^|\D)01[016789][ .-]?\d{3,4}[ .-]?\d{4}(?!\d)|\b\d{6}-[1-4]\d{6}\b|(?:계좌번호|실명|도로명주소)\s*[:：]|[a-z]:[\\/]users[\\/]|file:\/\/|\/(?:users|home)\/[^/]+\/|localhost:\d+/i
  for (const file of readdirSync('.', { recursive: true })) {
    if (file.startsWith('.') || file.startsWith('_') || !/\.(html|css|js|webmanifest|xml|txt)$/.test(file)) continue
    assert.equal(sensitive.test(read(file)), false, file)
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

test('G4가 각 페이지의 실제 문구를 검사한다', () => {
  const tmp = mkdtempSync('_tests/copy-')
  try {
    for (const [name, page] of Object.entries(pages)) {
      const file = join(tmp, 'copy.txt')
      const text = [page.title, ...meta(page, 'description'), ...meta(page, 'og:image:alt'), ...page.text]
      if (name === 'odd-shop/index.html') text.push(manifest.description)
      writeFileSync(file, text.join('\n'))
      const result = python(['-m', 'gwg', 'check', file, '--mode', 'public', '--platform', 'generic', '--no-record'])
      assert.ok(result.stdout, result.stderr)
      const report = JSON.parse(result.stdout)
      const issues = [report.hard_hits, report.must_check, report.ai_tell_warnings, report.time_warnings].flat()
      if (issues.length) console.log(name, issues)
      assert.equal(report.hard_count, 0, name)
      assert.equal(result.status, 0, name + ': ' + report.status)
    }
  } finally {
    rmSync(join(tmp, 'copy.txt'), { force: true })
    // 새로 만든 빈 폴더만 정리한다.
    rmdirSync(tmp)
  }
})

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

for (const [file, page] of Object.entries(pages)) {
  test(file + ' 정책을 리소스보다 먼저 적용하고 허용한 인라인 코드의 내용까지 대조한다', () => {
    const policy = tags(page, 'meta').filter(t => t['http-equiv'] === 'Content-Security-Policy')
    assert.equal(policy.length, 1)
    const csp = policy[0].content
    assert.deepEqual(meta(page, 'referrer'), ['no-referrer'])
    const source = read(file).replaceAll('\r\n', '\n')
    assert.ok(source.indexOf('Content-Security-Policy') < source.search(/<(link|script|style)\b/))
    for (const key of ['default-src', 'base-uri', 'object-src', 'form-action']) assert.ok(csp.includes(key + " 'none'"))
    assert.doesNotMatch(csp, /unsafe-inline|unsafe-eval|\*|http:|frame-ancestors/)
    const directives = Object.fromEntries(csp.split('; ').map(s => [s.split(' ')[0], s.split(' ').slice(1)]))
    const expected = []
    for (const [, tag, body] of source.matchAll(/<(script|style)\b[^>]*>([\s\S]*?)<\/\1>/g)) {
      if (!body.trim()) continue
      const token = "'sha256-" + createHash('sha256').update(body).digest('base64') + "'"
      assert.ok(directives[tag + '-src'].includes(token), tag)
      expected.push(token)
    }
    assert.equal(expected.length, (csp.match(/sha256-/g) ?? []).length)
    assert.doesNotMatch(source, /\s(?:on\w+|style)\s*=|javascript:/i)
    if (file === 'odd-shop/index.html') {
      assert.ok(directives['script-src'].includes("'self'"))
      for (const key of ['worker-src', 'connect-src', 'manifest-src']) assert.deepEqual(directives[key], ["'self'"])
      const style = tags(page, 'link').find(l => l.rel === 'stylesheet').href
      const imports = Array.from(read('odd-shop/' + style).matchAll(/@import\s+"([^"]+)"/g), m => m[1])
      assert.deepEqual(imports, directives['style-src'].filter(s => s.startsWith('https:')))
      assert.equal(new URL(imports[0]).hostname, 'cdn.jsdelivr.net')
    } else {
      assert.doesNotMatch(csp, /https:/)
      assert.equal(tags(page, 'script').filter(s => s.src).length, 0)
    }
  })
}

test('본문 건너뛰기와 정책 문서의 키보드 초점 및 언어 정보', () => {
  for (const file of ['index.html', 'privacy.html', 'odd-shop/privacy.html']) {
    const page = pages[file]
    const [skip] = tags(page, 'a')
    const [main] = tags(page, 'main')
    assert.equal(skip.class, 'skip')
    assert.equal(skip.href, '#' + main.id)
    assert.equal(main.tabindex, '-1')
    assert.equal(page.schema[0].inLanguage, 'ko')
    assert.deepEqual(meta(page, 'og:locale'), ['ko_KR'])
  }
  assert.match(css, /forced-colors: active/)
})

test('정적 자산과 설명에서 외부 전송 및 내부 주소나 연락처의 인코딩 흔적을 검사한다', () => {
  const contact = /mailto:|(?:tel|sms):(?=[+\d(%\s])|[\w.+-]+@[\w.-]+\.[a-z]{2,}/i
  for (const uri of ['tel:+', 'tel:0', 'sms:%2B', 'mailto:']) assert.ok(contact.test(uri))
  assert.equal(contact.test('search:!0,tel:!0'), false)
  for (const file of readdirSync('.', { recursive: true })) {
    if (/^[._]|^docs[\\/]/.test(file) || !/\.(html|css|js|webmanifest|xml|txt)$/.test(file)) continue
    const source = read(file).replace(/%40|&#(?:64|x40);|\\u0040/gi, '@')
    assert.equal(contact.test(source), false, file)
    assert.equal(/(?:127\.0\.0\.1|localhost|0\.0\.0\.0):\d+|\.t3[\\/]|sourceMappingURL=|\/private\//i.test(source), false, file)
    if (file.endsWith('.css')) assert.equal(/url\(/i.test(source), false, file)
    if (file.endsWith('.js')) assert.equal(/https?:\/\/(?!www\.w3\.org\/|react\.dev\/errors\/|cacx097\.github\.io\/odd-shop\/)/.test(source), false, file)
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

test('동일 출처의 비슷한 이름, 다른 설치 경로, 섞인 기록과 현재 캐시를 지키고 직전 버전만 정리한다', async () => {
  const { scope, keys, activate, deleted } = simulated()
  const prefix = 'odd-shop:' + scope + ':static:'
  for (const name of ['odd-shop-old', 'odd-shop-today', 'odd-shop-static-20', 'odd-shop:' + scope + 'sub/:static:2',
    prefix + '2', prefix + '3', prefix + '2:other']) keys.set(name, [scope + 'index.html'])
  keys.set('odd-shop-static-2', [scope + 'index.html', base + 'other/'])
  keys.set('odd-shop-mx7n25e1', [base + 'other/index.html'])
  await activate()
  assert.deepEqual(deleted, [prefix + '2'])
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
  for (const version of ['1', '2', '3', '4', '10', '2x', '']) {
    keys.set(prefix + version, [scope + 'index.html'])
  }
  await activate()
  assert.deepEqual(deleted, [prefix + '1', prefix + '2'])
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
