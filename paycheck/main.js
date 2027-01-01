import {pay, MINIMUM} from './pay.js'
const el = id => document.getElementById(id)
const fieldById = id => {
  const field = el(id)
  if (!(field instanceof HTMLInputElement || field instanceof HTMLSelectElement)) throw Error(id)
  return field
}
const put = (id, t) => { el(id).textContent = t }
const won = n => n.toLocaleString('ko-KR') + '원'
const time = m => [Math.floor(m/60) ? Math.floor(m/60)+'시간' : '', m%60 ? m%60+'분' : ''].join(' ').trim() || '0분'
let lines = []
function update() {
  const mode = fieldById('mode').value
  const business = mode === 'business'
  el('employee').hidden = el('benefits').hidden = business
  el('independent').hidden = !business
  el('monthlyRow').hidden = mode === 'hourly'
  el('waiver').hidden = Number(fieldById('hours').value) !== 4
  const waiver = el('waiveFour')
  if (el('waiver').hidden && waiver instanceof HTMLInputElement) waiver.checked = false
  put('amountLabel', business ? '한 번에 받은 세전 금액 (원)' : '세전 월 총액 (원)')
  put('wageLabel', mode === 'salary' ? '통상시급 (원)' : '시급 (원)')
  put('feedback','')
  el('fallback').replaceChildren()
  const kind = fieldById('rate').value
  const medical = kind === 'medical'
  const rate = medical ? 33 : Number(kind)
  /** @type {Parameters<typeof pay>[0]} */
  const args = {mode, rate, medical, large: fieldById('large').value === 'yes'}
  const form = el('payform')
  for (const field of form.querySelectorAll('input')) {
    if (field.closest('[hidden]')) continue
    if (!field.validity.valid) throw Error(field.closest('label').textContent.trim() + ' 입력 범위를 확인해 주세요.')
    args[field.id] = field.type === 'checkbox' ? field.checked : field.type === 'date' ? field.value :
      field.value === '' ? null : field.valueAsNumber
  }
  const r = pay(args)
  const alerts = []
  put('netlabel', business ? medical && !r.cuts.사업소득세 ? '의료보건 · 원천징수 0원' : rate / 10 + '% 공제 후' : args.withholding ? '월 예상 실수령액' : '월 실수령 추정 · 소득세 입력 전')
  put('net',won(r.net))
  put('gross','세전 '+won(r.gross))
  put('deduct','공제 '+won(r.gross-r.net))
  const pct = (100*r.net/r.gross).toFixed(1)+'%'
  put('share',pct)
  el('ratio').style.width = pct
  lines = [el('netlabel').textContent, won(r.net), el('gross').textContent, el('deduct').textContent]
  if (business) {
    const detail = '소득세 '+won(r.cuts.사업소득세)+' · 지방소득세 '+won(r.cuts.지방소득세)
    alerts.push(detail)
    lines.push(detail)
  }
  if (!business) {
    put('weekly', won(r.weeklyPay))
    put('bonus', won(r.premiumPay))
    put('retire',won(r.period.amount))
    put('hOut',time(args.hours*60))
    put('stay','체류 '+time(r.stay)+' · 휴게 '+time(r.breakMinutes))
    put('contract','주 소정 '+r.regular+'시간 · 연장 '+r.extra+'시간')
    el('workRatio').style.width = 100*args.hours*60/r.stay+'%'
    put('term','근속 '+r.period.days+'일 · 직전 '+r.period.windowDays+'일 기준 · 적용 일급 '+won(Math.round(r.period.daily)))
    el('cuts').replaceChildren(...Object.entries(r.cuts).map(([key,val])=>{
      const row = document.createElement('div')
      row.className = 'line'
      row.textContent = key
      const b = document.createElement('b')
      b.textContent = won(val)
      row.append(b)
      return row
    }))
    if (args.wage < MINIMUM) alerts.push('2027년 최저시급 10,700원보다 낮아요.')
    if (r.breakMinutes < r.rest) alerts.push('법정 휴게 기준보다 '+(r.rest-r.breakMinutes)+'분 부족해요.')
    if (r.regular < 15) alerts.push('주 소정근로가 15시간 미만이에요. 가입한 보험만 선택해 주세요.')
    if (args.large && r.extra+args.holiday > 12) alerts.push('주 연장근로 한도를 확인해 주세요.')
    lines.push('하루 실근로 '+time(args.hours*60)+' · 주 '+args.days+'일',el('stay').textContent,'주휴 '+won(r.weeklyPay)+' · 주 가산 '+won(r.premiumPay),'퇴직금 '+won(r.period.amount)+' · '+r.period.days+'일')
  }
  put('warning',alerts.join(' '))
}
function render() {
  try {update()} catch (error) {
    lines = []
    for (const id of ['net','share','gross','deduct','weekly','bonus','retire','cuts','stay','contract','term','hOut']) put(id,'')
    el('ratio').style.width = el('workRatio').style.width = '0%'
    put('warning',error.message)
  }
  for (const id of ['text', 'picture']) el(id).toggleAttribute('disabled', !lines.length)
}
el('payform').oninput = render
el('payform').onsubmit = e => e.preventDefault()
el('payform').onreset = () => requestAnimationFrame(render)
render()
el('text').onclick = async () => {
  const text = ['2027 급여 계산 예시',...lines].join('\n')
  try {await navigator.clipboard.writeText(text); put('feedback','텍스트를 복사했어요.')}
  catch {
    const box = document.createElement('textarea')
    box.readOnly = true
    box.value = text
    el('fallback').replaceChildren(box)
    box.select()
    put('feedback','선택한 내용을 직접 복사해 주세요.')
  }
}
el('picture').onclick = async () => {
  const c = document.createElement('canvas')
  c.width = 1000
  c.height = 220 + lines.length * 100
  const ctx = c.getContext('2d')
  ctx.fillStyle = '#113e40'
  ctx.fillRect(0,0,c.width,c.height)
  ctx.fillStyle = '#9cf3cb'
  ctx.font = 'bold 40px sans-serif'
  ctx.fillText('2027   /   급여 계산 예시',66,90)
  lines.forEach((line,i)=>{
    ctx.fillStyle = i===1 ? '#aaf6c9' : '#ffffff'
    ctx.font = 'bold '+(i===1?78:43)+'px sans-serif'
    ctx.fillText(line,66,210+i*100,875)
  })
  const png = new Promise(resolve=>c.toBlob(resolve))
  try {
    await navigator.clipboard.write([new ClipboardItem({'image/png':png})])
    put('feedback','급여 카드를 이미지로 복사했어요.')
  } catch {
    c.setAttribute('aria-label','급여 계산 결과')
    const link = document.createElement('a')
    link.href = c.toDataURL()
    link.download = 'paycheck.png'
    link.textContent = '급여 카드 저장'
    el('fallback').replaceChildren(c,link)
    put('feedback','복사가 제한된 환경이에요. 아래에서 급여 카드를 저장해 주세요.')
  }
}
