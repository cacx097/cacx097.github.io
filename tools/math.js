export function allocate(total, count) {
  if (!Number.isSafeInteger(total) || !Number.isSafeInteger(count) || count < 1 || total < 1)
    throw RangeError('공급가액과 수량은 양의 정수로 입력해 주세요.')
  const quotient = Math.floor(total/count)
  const remainder = total%count
  const vat = Math.floor(total/10)
  // At most two unit prices. Give the extra won to the largest fractional VAT first.
  const bands = [[quotient+1,remainder],[quotient,count-remainder]].filter(([,n])=>n)
  const drift = vat - bands.reduce((sum,[unit,n])=>sum+Math.floor(unit/10)*n,0)
  let left = drift
  const rows = []
  for (const [unit,n] of bands.sort(([a],[b])=>b%10-a%10)) {
    const adjusted = Math.min(left,n)
    left -= adjusted
    for (const [qty,add] of [[adjusted,1],[n-adjusted,0]]) {
      if (qty) rows.push({qty,unit,tax:Math.floor(unit/10)+add,add})
    }
  }
  return {quotient,remainder,vat,drift,rows}
}

// One tax amount per printed row, floor(unit*qty/10), the value an invoice program recalculates.
// Two rows at most, so the gap to the total VAT is 0 or 1 won.
export function allocateLines(total, count) {
  const {quotient,remainder,vat} = allocate(total,count)
  const rows = [[quotient+1,remainder],[quotient,count-remainder]].filter(([,n])=>n)
    .map(([unit,qty])=>({qty,unit,vat:Math.floor(unit*qty/10),add:0}))
  const drift = vat - rows.reduce((sum,r)=>sum+r.vat,0)
  if (drift) {
    const row = rows.reduce((a,b)=>b.unit*b.qty%10>a.unit*a.qty%10?b:a)
    row.vat += drift
    row.add = drift
  }
  return {quotient,remainder,vat,drift,rows}
}

export const px = mm => Math.round(mm*300/25.4)
export function layout(w,h,pw,ph,gap,margin,scale) {
  if (![w,h,pw,ph,scale].every(x=>Number.isFinite(x)&&x>0) ||
      ![gap,margin].every(x=>Number.isFinite(x)&&x>=0)) throw RangeError('치수를 확인해 주세요.')
  const width = w*scale/100, height = h*scale/100
  const cols = Math.max(0,Math.floor((pw-2*margin+gap)/(width+gap)+1e-9))
  const rows = Math.max(0,Math.floor((ph-2*margin+gap)/(height+gap)+1e-9))
  const left = (pw-cols*width-(cols-1)*gap)/2
  const top = (ph-rows*height-(rows-1)*gap)/2
  return {width,height,cols,rows,left,top,count:cols*rows}
}
