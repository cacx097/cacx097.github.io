import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { pay } from '../paycheck/pay.js'

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8').replaceAll('\r\n','\n')

test('실제 급여 페이지의 인라인 코드와 CSP가 모듈 판본과 일치한다', () => {
  const html = read('paycheck/index.html')
  const body = read('paycheck/pay.js').replaceAll('export ', '') + '\n' + read('paycheck/main.js').split('\n').slice(1).join('\n')
  assert.ok(html.includes('<script type="module">\n' + body + '</script>'))
  for (const page of [html, read('payroll-demo/index.html')]) {
    const csp = page.match(/script-src ([^;]+);/)[1]
    const hashes = [...page.matchAll(/<script[^>]*>(.*?)<\/script>/gs)].map(([,js]) =>
      "'sha256-" + createHash('sha256').update(js).digest('base64') + "'")
    assert.equal(csp,hashes.join(' '))
    assert.doesNotMatch(page, /0\.9%|0\.009\b/)
  }
})

test('월 보수와 의료보건 소액부징수의 바로 전후를 비교한다', () => {
  const args = {mode:'salary',hours:8,days:5,wage:10700,night:0,holiday:0,attended:true,start:'2026-01-01',end:'2027-01-01'}
  for (const [monthly,ei] of [[3000999,30000],[3001000,30010],[99999999,999990]]) {
    assert.equal(pay({...args,monthly}).cuts.고용보험,ei)
  }
  for (const [monthly,medical,net] of [[33333,false,32253],[33333,true,33333],[33334,true,32234]]) {
    assert.equal(pay({mode:'business',rate:33,monthly,medical}).net,net)
  }
})
