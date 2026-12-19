import test from 'node:test'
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

test('게임은 자기 캐시만 교체하고 다른 문서와 외부 요청에 개입하지 않는다', async () => {
  const events = {}, deleted = [], shell = []
  const self = { registration: { scope: base + 'odd-shop/' }, clients: { claim() {} }, skipWaiting() {},
    addEventListener(name, fn) { events[name] = fn } }
  const caches = { keys: async () => ['other-app', 'odd-shop-old'], delete: key => deleted.push(key),
    open: async () => ({ addAll: paths => shell.push(...paths), match: () => 'offline' }) }
  runInNewContext(read('odd-shop/sw.js'), { self, caches, URL, fetch: async () => { throw Error('offline') } })
  await events.install({ waitUntil: p => p })
  await events.activate({ waitUntil: p => p })
  assert.deepEqual(deleted, ['odd-shop-old'])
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
