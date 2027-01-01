import {allocate,allocateLines} from '../tools/math.js'
const el = id => document.getElementById(id)
const won = n => n.toLocaleString('ko-KR')+'원'
let sheet
function render() {
  el('feedback').replaceChildren()
  el('rows').replaceChildren()
  el('copy').disabled = true
  for(const id of ['sum','split','tax','explain','error']) el(id).textContent=''
  el('ratio').style.width='0%'
  if(!el('total').validity.valid || !el('count').validity.valid) {
    el('error').textContent='공급가액은 1조 원 미만, 수량은 100만 개 이내의 양의 정수로 입력해 주세요.'
    return
  }
  const total=el('total').valueAsNumber, n=el('count').valueAsNumber
  el('quantity').value=n
  const byLine=el('basis').value==='line'
  const {rows,vat,quotient,remainder,drift}=(byLine?allocateLines:allocate)(total,n)
  el('sum').textContent=won(total+vat)
  el('ratio').style.width=(100*remainder/n)+'%'
  el('split').textContent=(remainder ? won(quotient+1)+' x '+remainder+'개 · ' : '')+won(quotient)+' x '+(n-remainder)+'개'
  el('tax').textContent='부가세 '+won(vat)+' · 절사 차액 '+won(drift)+' 보정'
  el('explain').textContent='QUOTIENT로 구한 기본 단가는 '+won(quotient)+'이에요. MOD로 남은 '+won(remainder)+'을 '+remainder+'개에 1원씩 배분해요.'
  if(total<n) el('error').textContent='수량이 공급가액보다 커서 단가가 0원인 행이 있어요.'
  const table = [byLine ? ['수량','개당 단가','공급가액','부가세','합계','다시 계산한 세액과 차이'] :
    ['수량','개당 단가','개당 부가세','공급가액','부가세','합계','다시 계산한 세액과 차이']]
  const breakdown=document.createElement('table')
  const header=breakdown.createTHead().insertRow()
  for (const label of ['단가와 수량',byLine?'행 부가세':'개당 세액','합계']) {
    const cell=document.createElement('th')
    cell.scope='col'
    cell.textContent=label
    header.append(cell)
  }
  const body=breakdown.createTBody()
  for (const {qty,unit,tax,vat:lineVat,add} of rows) {
    const supply=unit*qty, vat=byLine?lineVat:tax*qty, program=Math.floor(supply/10), gap=vat-program
    const row=body.insertRow()
    row.insertCell().textContent=won(unit)+' x '+qty.toLocaleString('ko-KR')+'개'
    row.insertCell().textContent=won(byLine?vat:tax)+(add?' (1원 보정)':'')
    row.insertCell().textContent=won(supply+vat)
    if(gap) {
      const note=body.insertRow().insertCell()
      note.colSpan=3
      note.textContent=won(program)+(gap>0?' + ':' - ')+won(Math.abs(gap))+' = '+won(vat)+' (조정 후 행 부가세)'
    }
    table.push(byLine ? [qty,unit,supply,vat,supply+vat,gap] : [qty,unit,tax,supply,vat,supply+vat,gap])
  }
  el('rows').append(breakdown)
  sheet=table.map(row=>row.join('\t')).join('\n')
  el('copy').disabled=false
}
el('quantity').oninput=()=>{el('count').value=el('quantity').value}
document.addEventListener('input',render)
el('copy').onclick=async()=>{
  try {await navigator.clipboard.writeText(sheet); el('feedback').textContent='계산표를 복사했어요.'}
  catch {const area=document.createElement('textarea');area.readOnly=true;area.value=sheet;el('feedback').replaceChildren(area);area.select()}
}
render()
