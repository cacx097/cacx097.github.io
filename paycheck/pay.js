export const MINIMUM = 10700
const ten = n => Math.floor(n / 10) * 10
const weeks = 365 / 84

// Fixed repeating schedule, with a five-day full-time comparator.
// Always calculate paid time from work. Breaks extend the planned attendance.
/**
 * @param {{mode:string, wage?:number, hours?:number, days?:number, night?:number,
 * holiday?:number, large?:boolean, attended?:boolean, monthly?:number, withholding?:number,
 * start?:string, end?:string, lastThree?:number|null, ordinary?:number|null,
 * actualBreak?:number|null, waiveFour?:boolean, rate?:number, pensionOn?:boolean,
 * healthOn?:boolean, employmentOn?:boolean, medical?:boolean}} input
 */
export function pay({wage, hours, days, night, holiday, large, attended, mode, monthly,
                     withholding=0, start, end, lastThree, ordinary, actualBreak, waiveFour, rate=22, medical=false,
                     pensionOn=true, healthOn=true, employmentOn=true}) {
  if ((mode === 'business' || mode === 'salary') &&
      (!Number.isSafeInteger(monthly) || monthly < 1 || monthly > 99999999))
    throw Error('월 총액은 1원부터 99,999,999원까지 입력해 주세요.')
  if (mode === 'business') {
    // Paid from 2027-01-01: 2.2%. Insurance, door-to-door, drink delivery and medical services stay at 3.3%.
    if ((rate !== 22 && rate !== 33) || (medical && rate !== 33)) throw Error('원천징수 세율을 선택해 주세요.')
    // Income tax and local tax are each cut below 10 won, as on the withholding receipt.
    // 소득세법 제86조, 시행령 제149조의3. 계속·반복 인적용역은 소액부징수 예외.
    const due = Math.floor(monthly * (rate / 11) / 1000) * 10
    const income = medical && due < 1000 ? 0 : due
    const local = ten(income / 10)
    return {gross:monthly, net:monthly-income-local, cuts:{사업소득세:income, 지방소득세:local},
      weeklyPay:0, premiumPay:0, period:{qualified:false, amount:0}}
  }
  const weekly = hours * days
  const regular = Math.min(Math.min(hours, 8) * days, 40)
  const extra = weekly - regular
  const rest = hours === 4 && waiveFour === true ? 0 : Math.floor(hours / 4) * 30
  const breakMinutes = actualBreak ?? rest
  const stay = hours * 60 + breakMinutes
  if (night > weekly + holiday) throw Error('야간 시간이 한 주 전체 근로시간보다 길어요.')
  if (stay > 1440) throw Error('하루 체류시간은 24시간 이내로 입력해 주세요.')
  const paidRest = attended && regular >= 15 ? regular / 5 : 0
  const premium = large ?
    (extra + night + Math.min(8, holiday)) / 2 + Math.max(0, holiday - 8) : 0
  const baseHours = regular === 40 && paidRest === 8 ? 209 : (regular + paidRest) * weeks
  const hourlyGross = Math.round((baseHours + (extra + holiday + premium) * weeks) * wage)
  const gross = mode === 'hourly' ? hourlyGross : monthly
  const pensionBase = Math.min(6590000, Math.max(410000, Math.floor(gross / 1000) * 1000))
  const health = healthOn ? ten(gross * 3595 / 100000) : 0
  const cuts = {
    국민연금: pensionOn ? ten(pensionBase / 20) : 0, 건강보험: health,
    // 노인장기요양보험법 제9조. 0.9994 / 7.19를 소수점 넷째 자리로 먼저 반올림한다.
    장기요양: ten(health * 139 / 1000), 고용보험: employmentOn ? ten(gross / 100) : 0,
    산재보험: 0, '소득세와 지방세': withholding
  }
  const net = gross - Object.values(cuts).reduce((sum, n) => sum + n, 0)
  if (net < 0) throw Error('월 급여보다 공제액이 커요. 세액과 가입 조건을 확인해 주세요.')
  const period = retirement({start, end, lastThree: lastThree ?? gross * 3,
    ordinary: ordinary ?? wage * regular / 5, eligible: regular >= 15})
  return {gross, net, regular, extra, rest, breakMinutes, stay, cuts, period,
    weeklyPay: Math.round(paidRest * wage), premiumPay: Math.round(premium * wage)}
}

export function retirement({start, end, lastThree, ordinary, eligible}) {
  const first = Date.parse(start), stop = Date.parse(end)
  if (!(stop > first)) throw Error('퇴직일은 입사일 이후로 입력해 주세요.')
  const anniversary = new Date(first)
  anniversary.setUTCFullYear(anniversary.getUTCFullYear() + 1)
  const three = new Date(stop)
  const day = three.getUTCDate()
  three.setUTCDate(1)
  three.setUTCMonth(three.getUTCMonth() - 2, 0)
  three.setUTCDate(Math.min(three.getUTCDate(), day))
  const days = (stop - first) / 86400000
  const windowDays = (stop - three.getTime()) / 86400000
  const daily = Math.max(ordinary, lastThree / windowDays)
  const qualified = eligible && stop >= anniversary.getTime()
  return {days, windowDays, daily, qualified, amount: qualified ? Math.round(daily * 30 * days / 365) : 0}
}
