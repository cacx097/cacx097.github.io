import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { userInfo } from 'node:os'
import { read } from './dom.mjs'

// A decimal escape followed by a word boundary looks like a hidden directory.
// Recognize only the complete assertion in the payroll test patch.
const payrollDiff = 'diff --git a/_tests/paycheck-statutory.test.mjs b/_tests/paycheck-statutory.test.mjs'
const literal = '/0\\.9%|0\\.' + '009\\b/'
const assertion = '    assert.doesNotMatch(page, ' + literal + ')'
const pathPattern = /(?:\b[a-z]:[\\/]|\/(?:home|Users)\/|[\\/]\.\w+\d+[\\/]|\.t\d+\b|\bproject-\d+\b)/i

function hasLocalPath(log) {
  let payroll = false
  for (const line of log.split(/\r?\n/)) {
    if (/^(diff --git |commit )/.test(line)) payroll = line === payrollDiff
    const known = payroll && /^[+ -]/.test(line) && line.startsWith(assertion, 1)
    if (pathPattern.test(known ? line.replace(literal, '') : line)) return true
  }
  return false
}

test('급여 시험의 정규식만 구분하고 같은 줄과 다른 파일의 경로는 검출한다', () => {
  const patch = payrollDiff + '\n+' + assertion
  assert.equal(hasLocalPath(patch), false)
  assert.equal(hasLocalPath(patch + ' // decimal check'), false)
  assert.equal(hasLocalPath(payrollDiff + '\n+const dir = "' + literal + '"'), true)
  assert.equal(hasLocalPath('+' + assertion), true)
  assert.equal(hasLocalPath(patch + '\ndiff --git a/app b/app\n+' + assertion), true)
  for (const path of ['Z:' + '\\work', 'D:' + '/docs', '/' + 'home/dev', '/' + 'Users/dev',
                      '\\' + '.009' + '\\build', '/.' + 'data21/file']) {
    assert.ok(hasLocalPath(patch + ' // ' + path))
    assert.ok(hasLocalPath(patch + '\n+' + path))
    assert.ok(hasLocalPath(path + '\n' + patch))
  }
})

test('공개할 커밋의 설명과 전체 패치에 개인 경로나 운영 기록이 없다', () => {
  const git = (...args) => execFileSync('git', args, {encoding:'utf8', maxBuffer:32 * 1024 * 1024})
  const range = 'origin/main..HEAD'
  const revisions = git('rev-list', range).trim() ? [range] : ['-1', 'HEAD']
  const log = git('log', '--no-color', '--format=fuller', '-p', ...revisions)
  assert.match(log, /^diff --git /m)
  assert.equal(hasLocalPath(log), false, '공개 변경 기록에 개인 경로가 있습니다.')
  const patterns = [
    /\b[\w-]+\.jsonl\b|[\w-]+[-_]ops[\\/]data|[\w-]+[-_]briefs[\\/]|docs[\\/](?:reports|internal)[\\/]/i,
    /판매\s*(?:원장|중지)|운영\s*계기판|일일\s*보고|listing[_]url|\bpaus[e]d\b/i,
  ]
  const account = userInfo().username
  if (/^[a-z0-9_-]{5,}$/i.test(account)) patterns.push(new RegExp('\\b' + account + '\\b', 'i'))
  for (const pattern of patterns) assert.equal(pattern.test(log), false, '공개 변경 기록에 개인 정보 또는 운영 기록이 있습니다.')
})

test('Facet Orbit의 한글을 두 내장 한글 글꼴이 각각 모두 지원한다', t => {
  // fontTools with Brotli reads the actual WOFF2 character maps.
  const maps = JSON.parse(execFileSync('python', ['-B', '-X', 'utf8', '-c', `
import base64, io, json, sys
from fontTools.ttLib import TTFont
def coverage(data):
    font = TTFont(io.BytesIO(base64.b64decode(data, validate=True)))
    return ''.join(chr(cp) for cp, name in font.getBestCmap().items() if font.getGlyphID(name))
print(json.dumps({family: coverage(data) for family, data in json.load(sys.stdin).items()}))
`], {
    input: JSON.stringify(Object.fromEntries([...read('facet-orbit/fonts.css')
      .matchAll(/font-family:"(FO (?:Sans|Serif))"[^}]*base64,([A-Za-z0-9+/=]+)\)/g)]
      .map(([, family, data]) => [family, data]))),
    encoding: 'utf8',
  }))
  const source = ['index.html', 'orbit.js', 'style.css'].map(file => read('facet-orbit/' + file)).join('\n')
    .replace(/\\u(?:\{([\da-f]+)\}|([\da-f]{4}))/gi, (_, wide, short) => String.fromCodePoint(parseInt(wide ?? short, 16)))
  assert.ok(source.includes('90초를 다 썼어요') && source.includes('가장 짧은 길이었어요'))
  const hangul = new Set(source.match(/\p{Script=Hangul}/gu))
  for (const family of ['FO Sans', 'FO Serif']) {
    const missing = [...hangul].filter(letter => !maps[family].includes(letter))
    assert.deepEqual(missing, [], family + ' 누락 ' + missing.join(''))
    t.diagnostic(family + ' 한글 ' + hangul.size + '자, 누락 0자')
  }
})
