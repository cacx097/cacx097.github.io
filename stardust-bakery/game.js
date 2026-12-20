"use strict";
const mod0=(()=>{
const streets=['새벽 골목','유리 둑길','솔바람 길','초승 광장','고래 언덕','오로라 길']
const recipes=streets.flatMap((street,i)=>['단팥','버터','밤','치즈','흑임자','꿀'].map((taste,j)=>({
  street,name:['이슬','물결','솔잎','달빛','구름','별가루'][i]+' '+taste+[' 소라빵',' 크루아상',' 식빵',' 꽈배기',' 베이글',' 찐빵'][j],need:i*8+j
})))
const bakers=['나루','보리','마루','소담','루루','도담','모루','밀리','단비','하루','초롱','토리']
const aprons=['달','꽃','체리','밀','해','리본'].flatMap(x=>['자수','물방울','격자','줄무늬'].map(y=>x+' '+y))
const weather=['맑은 밤','비 오는 밤','단체 손님']
const kitchen=[
 ['개인 주문 두 건에 한 판씩 내면 두 판이 필요해요.',true,'손님 한 분에 한 판씩 세어요.'],
 ['네 칸 중 한 칸을 쓰면 반을 썼어요.',false,'네 칸 중 한 칸은 4분의 1이에요.'],
 ['3단계에서 두 초 더 구우면 4단계예요.',true,'한 단계에 2초씩 걸려요.'],
 ['창고에 반죽이 열두 개면 네 초 뒤에 하나 더 쌓여요.',false,'반죽은 열두 개까지 쌓여요.'],
 ['전시용으로 돌린 빵도 별을 받아요.',false,'손님에게 낼 빵은 3단계나 4단계에 꺼내요.']
]
const bakeryPack={schema:1,pack:'bakery',revision:1,locale:'ko-KR',rules:'bake-v1',unit:'star',curve:'baker-v1',
 entities:'recipes.ko.json',crew:'bakers.ko.json',badges:'aprons.ko.json',events:'weather.ko.json',lessons:'kitchen.ko.json',labels:'stall.ko.json',
 visual:'oven.svg',sounds:'crust',card:'bread-card',actions:['batch','bake','serve','repair','openFair'],capabilities:{}}
const limit=Number.MAX_SAFE_INTEGER
const add=(n,k)=>n+Math.min(k,limit-n)
function createKitchen(now,city=1){
  return {pack:'bakery',age:0,city,started:false,anchor:now,dough:2,stars:0,staff:0,loaves:0,minute:0,stalls:0,display:0,
    oven:[null,null,null,null],line:2,weather:0,wait:16,selected:0,served:0,book:[],patterns:[],answers:[],last:[],lost:0}
}
const stage=(s,p)=>Math.min(5,Math.floor((s.age-p.start)/2))
function batch(s,group=false,n=2) {
  if(!Number.isInteger(n)||n<1||n>4||typeof group!=='boolean'||s.fair)return 0
  const slots=s.oven.map((v,i)=>v?-1:i).filter(i=>i>=0)
  const used=Math.min(slots.length,s.dough,n,group?(s.weather===2?4:2):s.line)
  if(!used)return 0
  s.started=true
  for(let j=0;j<used;j++)s.oven[slots[j]]={start:s.age,recipe:s.selected,group}
  s.dough-=used
  if(!group)s.line-=used
  return used
}
function unload(s,i,level){
  const p=s.oven[i],stars=[0,0,0,2,3,0][level]
  if(stars){
    s.combo=Math.min(8,(s.combo||0)+1)
    s.stars=add(s.stars,stars);s.served=add(s.served,1)
    if(!s.book.includes(p.recipe))s.book.push(p.recipe)
  }else {s.combo=0;s.display=add(s.display,1)}
  s.oven[i]=null;s.last.unshift({level,stars,recipe:p.recipe,group:p.group})
  s.last.length=Math.min(4,s.last.length)
}
function serve(s,i) {
  const p=s.oven[i]
  if(!Number.isInteger(i)||!p||stage(s,p)<3)return false
  unload(s,i,stage(s,p))
  return true
}
function production(s,seconds) {
  s.dough=Math.min(12,s.dough+Math.floor((s.age%4+seconds)/4))
  s.loaves=add(s.loaves,s.staff*Math.floor((s.minute+seconds)/60))
  s.minute=(s.minute+seconds)%60
}
function bake(s) {
  if(!s.started||s.fair||s.age>=limit)return false
  production(s,1);s.age++
  s.weather=Math.floor(s.age/30)%3
  if(--s.wait<=0){
    s.lost=add(s.lost,s.line);s.line=s.weather===1?1:s.weather===2?4:2
    s.wait=[16,22,12][s.weather]
  }
  s.oven.forEach((p,i)=>{if(p&&stage(s,p)===5)unload(s,i,5)})
  return true
}
function kitchenReturn(s,now) {
  if(!Number.isSafeInteger(now)||now<s.anchor)return 0
  const seconds=!s.started||s.fair||s.interruption?0:Math.min(43200,Math.floor((now-s.anchor)/1000))
  const added=Math.min(limit-s.loaves,s.staff*Math.floor((s.minute+seconds)/60))
  s.loaves+=added;s.minute=(s.minute+seconds)%60
  s.dough=Math.min(12,s.dough+Math.floor(seconds/4))
  s.anchor=now;s.interruption=null
  if(seconds)s.news={seconds,added}
  return added
}
function kitchenAction(s,cmd,value){
  if(s.pack!=='bakery'||s.fair)return false
  switch(cmd){
    case 'batch':return !!batch(s,value===1,value===1?4:2)
    case 'bake':return bake(s)
    case 'serve':return serve(s,value)
    case 'deliver':{
      const used=Math.min(s.loaves,limit-s.stars)
      if(!used)return false
      s.stars+=used;s.loaves-=used;break
    }
    case 'hire':{
      const cost=15+5*s.staff
      if(s.staff>=12||s.stars<cost)return false
      s.staff++;s.stars-=cost;break
    }
    case 'repair':
      if(s.stalls>=51||s.stars<20)return false
      s.stars-=20;s.stalls++
      if(s.stalls%2===0&&s.stalls<=48&&!s.patterns.includes(s.stalls/2-1))s.patterns.push(s.stalls/2-1)
      break
    case 'recipe':
      if(!Number.isInteger(value)||!recipes[value]||recipes[value].need>s.stalls)return false
      s.selected=value;break
    case 'openFair':
      if(s.stalls!==51)return false
      s.fair=true;break
    default:return false
  }
  return true
}
function nextCity(s,now){
  if(!s.fair||s.city>=limit)return null
  return {...createKitchen(Math.max(now,s.anchor),s.city+1),stalls:Math.min(2,s.city)*4,book:s.book.slice(),patterns:s.patterns.slice(),answers:s.answers.slice()}
}

return {streets,recipes,bakers,aprons,weather,kitchen,bakeryPack,createKitchen,stage,batch,serve,bake,kitchenReturn,kitchenAction,nextCity}
})();
const mod1=(()=>{
function renderer(canvas,live,reduced){
  const ctx=canvas.getContext('2d')
  let frame=0,start=-1000,label='',celebrate=false,view,last=''
  function paint(model,alpha=0){
    if(!model||!ctx)return
    const ratio=Math.min(2,globalThis.devicePixelRatio||1)
    const w=canvas.clientWidth,h=canvas.clientHeight
    if(!w||!h)return
    if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){
      canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)
    }
    ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,w,h)
    const t=performance.now()-start
    ctx.save()
    if(!reduced.matches&&t<100&&celebrate)ctx.translate(1.5*(1-t/100)*Math.sin(t),0)
    model.draw?.(ctx,w,h,reduced.matches?1:alpha)
    ctx.restore()
    if(reduced.matches||t>650)return
    if(celebrate){
      ctx.fillStyle='#ffce66'
      for(let i=0;i<24;i++){
        const x=i%2?w-9-(i*7%24):7+i*7%24
        ctx.fillRect(x,((i*31+t*.22)%h),2+Math.sin(i+t*.02),5)
      }
    }
    if(t<480){
      ctx.globalAlpha=1-t/480;ctx.font='bold 15px system-ui';ctx.fillStyle='#ffce66'
      ctx.fillText(label,12,38-t*20/480,w-24);ctx.globalAlpha=1
    }
  }
  function loop(){
    frame=0
    const elapsed=performance.now()-start
    paint(view,Math.min(1,elapsed/200))
    if(!reduced.matches&&elapsed<=650)frame=requestAnimationFrame(loop)
  }
  function stop(){if(frame)cancelAnimationFrame(frame);frame=0}
  function refresh(){stop();loop()}
  reduced.addEventListener?.('change',refresh)
  globalThis.addEventListener?.('resize',refresh)
  return {paint,update(v){view=v;if(!frame)loop()},
    announce(text,id,big=false){
      if(last===id)return
      last=id;live.textContent=text;label=text;celebrate=big;start=performance.now()
      if(!frame)loop()
    },
    stop,dispose(){stop();view=null;reduced.removeEventListener?.('change',refresh);globalThis.removeEventListener?.('resize',refresh)}}
}
function button(action,label,value='',kind='',disabled=false) {
  return '<button type="button" data-a="'+action+'" data-v="'+value+'" class="'+kind+'" '+(action==='tab'&&kind==='active'?'aria-current="page"':'')+' '+(disabled?'disabled':'')+'>'+label+'</button>'
}
function escapeHTML(s){
  return String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
}
function card(title,content=''){return '<article><h2>'+title+'</h2>'+content+'</article>'}
const row=(...items)=>'<div class="row">'+items.join('')+'</div>'
const note=t=>'<p>'+t+'</p>'
const main=(a,l,v='',off=false)=>button(a,l,v,'primary',off)
const navBar=(tabs,tab)=>tabs.map((x,i)=>button('tab',x,i,tab===i?'active':'')).join('')
function gesture(start,end){return Math.hypot(end.x-start.x,end.y-start.y)<=9}

return {renderer,button,escapeHTML,card,row,note,main,navBar,gesture}
})();
const mod2=(()=>{
function dayKey(ms) {
  if (!Number.isSafeInteger(ms) || ms < 0) throw RangeError('clock')
  return Math.floor((ms+32400000)/86400000)
}
function roll(s,channel,k,m) {
  let x=(s.day+1009+9176*channel+65537*k+131*s.salt)%2147483647 || 1
  for (let i=0;i<4;i++) x=x*48271%2147483647
  return x%m
}

return {dayKey,roll}
})();
const mod3=(()=>{
const { dayKey }=mod2

const duration=180000
const stamp=day=>new Date(day*86400000).toISOString().slice(0,10)

// Separate streams keep the menu, events and lessons stable across locales and retries.
function draw(day,stream,size,count=3){
  let x=(day+1)^Math.imul(stream+1,0x9e3779b1)
  const pool=Array.from({length:size},(_,i)=>i)
  return Array.from({length:count},()=>{
    x=(x+0x9e3779b9)|0
    let z=Math.imul(x^(x>>>16),0x21f0aaad)
    z=Math.imul(z^(z>>>15),0x735a2d97)
    return pool.splice(((z^(z>>>15))>>>0)%pool.length,1)[0]
  })
}
const within=(x,max)=>Number.isSafeInteger(x)&&x>=0&&x<=max
function validSprint({sprint:r,streak:h}){
  if(h!=null&&(!within(h.day,99999999)||!Number.isSafeInteger(h.best)||Math.abs(h.best)>1000000||
     !within(h.days,h.day+1)||!h.days))return false
  if(r==null)return true
  return within(r.start,8639999900000000)&&Array.isArray(r.moves)&&r.moves.length<=3&&
    r.moves.every(m=>within(m,5))&&(r.pick===null||within(r.pick,2))&&typeof r.done==='boolean'&&
    (!r.done||r.pick===null)&&(r.moves.length<3||r.done)
}
function seconds(r,now){
  return r.done?0:Math.max(0,Math.ceil((duration-Math.max(now-r.start,0))/1000))
}
function score(r,deck){
  const results=r.moves.map((move,i)=>{
    const round=deck.rounds[i]
    return {points:round.values[move>>1],right:Boolean(move&1)===round.truth,why:round.why}
  })
  const base=results.reduce((sum,a)=>sum+a.points,0)
  const hits=results.filter(a=>a.right).length
  return {results,base,hits,total:base+hits*deck.bonus}
}
function finishSprint(s,deck){
  const r=s.sprint
  if(r.done)return
  r.done=true;r.pick=null
  const day=dayKey(r.start),h=s.streak
  if(!r.moves.length||h&&h.day>day)return
  const total=score(r,deck).total
  if(h?.day===day)h.best=Math.max(h.best,total)
  else s.streak={day,days:h?.day===day-1?h.days+1:1,best:total}
}
// A move contains only the choice and answer. Rebuild points from the pinned day.
function move(s,deck,action,value,now){
  const r=s.sprint
  if(!r||r.done)return false
  if(!seconds(r,now)){finishSprint(s,deck);return false}
  const turn=r.moves.length
  if(action==='pick'&&r.pick===null&&[0,1,2].some(n=>value===turn+'-'+n)){
    r.pick=Number(value.at(-1))
  }else if(action==='solve'&&r.pick!==null&&[0,1].some(n=>value===turn+'-'+n)){
    r.moves.push(2*r.pick+Number(value.at(-1)))
    r.pick=null
    if(r.moves.length===3)finishSprint(s,deck)
  }else return false
  return true
}
function resultCard(r,deck,days,en){
  if(!r?.done||!r.moves.length)return ''
  const {total,hits}=score(r,deck)
  return [deck.title,stamp(dayKey(r.start))+' KST', '🏁 '+deck.format(total)+'  ✨ '+hits+'/3',
    '🔥 '+days+(en?' day streak':'일 연속')].join('\n')
}

return {duration,stamp,draw,validSprint,seconds,score,finishSprint,move,resultCard}
})();
const mod4=(()=>{
const { recipes,kitchen }=mod0
const { draw }=mod3

const groups=['산책 나온 가족','막차를 기다리는 손님','야간 공연단','소풍 가는 친구들','밤샘 탐험대','별을 보는 모임']
function ovenDeck(day){
  const ids=draw(day,30,recipes.length),events=draw(day,31,groups.length),tips=draw(day,32,kitchen.length)
  const lines=draw(day,33,5)
  return {
    title:'오늘의 야시장 오븐 러시',base:'납품',bonus:2,format:n=>'별 '+n,unit:'레시피 팁',
    rules:'특선 빵마다 화덕 네 칸을 써요. 노릇한 빵은 별 2개, 바삭한 빵은 별 3개예요. 손님은 원하는 빵만 한 판씩 사요. 팁을 맞히면 별 2개를 더 받아요.',
    hint:'도전에서 모은 별은 기록에만 남아요.',
    rounds:ids.map((id,i)=>{
      const early=lines[i],late=4-early
      const [question,truth,why]=kitchen[tips[i]]
      return {name:recipes[id].name,clue:groups[events[i]]+' · 노릇한 빵 '+early+'명, 바삭한 빵 '+late+'명',
        options:['노릇하게 네 판','두 판씩 나눠 굽기','바삭하게 네 판'],
        values:[4,2,0].map(n=>2*Math.min(n,early)+3*Math.min(4-n,late)),
        question,truth,why}
    })
  }
}

return {ovenDeck}
})();
const mod5=(()=>{
const areas=['game','cosmetics','entitlements']
function namespace(host,pack,profile='local'){
  if(![host,pack,profile].every(v=>typeof v==='string'&&/^[a-z0-9_-]{1,80}$/i.test(v))) throw Error('namespace')
  return [host,pack,profile,'1'].join('/')
}
const encode=x=>JSON.stringify(x,(_,v)=>{
  if(typeof v==='number'&&(!Number.isFinite(v)||Math.abs(v)>Number.MAX_SAFE_INTEGER))throw Error('number')
  return typeof v==='bigint'?{$int:String(v)}:v
})
const decode=x=>JSON.parse(x,(key,v)=>{
  if(['__proto__','prototype','constructor'].includes(key)) throw Error('key')
  if(v&&typeof v==='object'&&Object.hasOwn(v,'$int')){
    if(Object.keys(v).length!==1||typeof v.$int!=='string'||! /^-?(0|[1-9]\d{0,39})$/.test(v.$int))throw Error('integer')
    return BigInt(v.$int)
  }
  return v
})
function migrate(data,space){
  if(data.space!==space||![0,1].includes(data.schema)||data.game?.pack!==space.split('/')[1])throw Error('incompatible')
  if(data.schema===0)return {...data,schema:1,cosmetics:{},entitlements:{}}
  return data
}
function parse(raw,space,validate){
  const decoded=decode(raw)
  if(/[<>]/.test(encode(decoded)))throw Error('markup')
  const v=migrate(decoded,space)
  if(!Number.isSafeInteger(v.revision)||v.revision<0||!validate(v.game)||areas.some(k=>!v[k]||typeof v[k]!=='object'))throw Error('invalid')
  return v
}
function recover(row,space,validate=()=>true){
  if(row===undefined)return {revision:0,empty:true}
  // Intact foreign or newer records are not damage.
  try{
    const header=decode(row.active)
    if(header.schema>1||header.space!=null&&header.space!==space||header.game?.pack!=null&&header.game.pack!==space.split('/')[1])
      return {readOnly:true,reason:'incompatible',backup:row}
  }catch{}
  try{
    const v=parse(row.active,space,validate)
    if(v.revision!==row.head)throw Error('revision')
    return v
  }catch{
    try{
      const old=row.head===1&&row.previous===null?{revision:0,cosmetics:{},entitlements:{}}:parse(row.previous,space,validate)
      const cmd=decode(row.journal)
      if(old.revision+1!==row.head||cmd.revision!==row.head||cmd.space!==space||!cmd.receipt)throw Error('gap')
      const v=parse(encode({...old,...cmd}),space,validate)
      return {...v,recovered:true,backup:row.active}
    }catch{return {readOnly:true,reason:'damaged',backup:row}}
  }
}
function transact(row,space,revision,receipt,patch,validate=()=>true){
  const old=recover(row,space,validate)
  if(old.readOnly||revision!==old.revision||!receipt||old.receipt===receipt)throw Error('conflict')
  if(Object.keys(patch).some(k=>!areas.includes(k)))throw Error('area')
  const delta={...patch,revision:revision+1,receipt,space,schema:1}
  const previous={...old}
  delete previous.empty;delete previous.backup;delete previous.recovered
  const active=encode({cosmetics:{},entitlements:{},...previous,...delta})
  parse(active,space,validate)
  return {head:revision+1,previous:row?encode(previous):null,active,journal:encode(delta),backup:old.backup??row?.backup}
}
// One read/write transaction serializes the revision check and both generations.
// Reuse the game's validation, revision checks and recovery journal.
async function storage(space,validate){
  const key='lantern/'+space+'/main'
  let area
  try { area=globalThis.localStorage; area.getItem(key) }
  catch { return {session:true,load:async()=>({empty:true,revision:0})} }
  function read(){
    const raw=area.getItem(key)
    return raw===null?undefined:decode(raw)
  }
  return {
    load:()=>recover(read(),space,validate),
    async save(revision,receipt,patch){
      function commit(){
        const row=transact(read(),space,revision,receipt,patch,validate)
        area.setItem(key,encode(row))
        return {ok:true,revision:row.head}
      }
      try {
        return navigator.locks ? await navigator.locks.request(key,commit) : commit()
      } catch(e){return saveError(e)}
    }
  }
}

function saveError(e){
  return {ok:false,reason:e.name==='QuotaExceededError'?'quota':e.message==='conflict'?'conflict':'unavailable'}
}

// Only display settings may fall back to synchronous storage. Neither game progress nor
// entitlements are imported from it. Restore a damaged copy from its twin.
function preferences(space,initial,area){
  const keys=['mute','light','en'],prefix='lantern/'+space+'/prefs'
  const normalize=x=>Object.fromEntries(keys.map(k=>[k,x?.[k]===true]))
  try{area??=globalThis.localStorage}catch{}
  function read(key){
    try{
      const value=JSON.parse(area?.getItem(key))
      if(keys.every(k=>typeof value?.[k]==='boolean'))return normalize(value)
    }catch{}
  }
  function save(value){
    const data=JSON.stringify(normalize(value))
    for(const key of [prefix,prefix+'/copy'])try{area?.setItem(key,data)}catch{}
  }
  const value=read(prefix)||read(prefix+'/copy')||normalize(initial)
  save(value)
  return {value,save}
}

return {namespace,encode,decode,migrate,recover,transact,storage,saveError,preferences}
})();
const mod6=(()=>{
// Release bonuses sit above bake-v1 so its baseline simulations stay reproducible.
const { batch,serve,bake,kitchenAction,kitchenReturn,createKitchen }=mod0
const { ovenDeck }=mod4
const { namespace }=mod5

const noGuests='지금은 기다리는 손님이 없어요. 다음 손님을 기다리거나 단체 주문을 사용해 보세요.'
async function bakerySpace(host,pack,profile){
  const local=namespace(host,pack,profile)
  try{
    const key=await globalThis.window?.bakeryHost?.profile
    if(typeof key==='string'&&/^kitchen2_[a-zA-Z0-9_-]{1,240}$/.test(key))
      return local.replace('/kitchen2/','/'+key+'/')
  }catch{}
  return local
}
const dailyOven=day=>({...ovenDeck(day),base:'납품'})
function payout(p,level,combo=0){
  return level===3||level===4?level-1+(p.personal?1:0)+(combo===7?4:0):0
}
function loadTrays(s,group=false,n=2){
  const empty=s.oven.map(p=>!p)
  const used=batch(s,group,n)
  if(used)s.oven.forEach((p,i)=>{if(empty[i]&&p)p.personal=!group&&s.age>0})
  return used
}
function serveTray(s,i){
  const p=s.oven[i],combo=s.combo||0
  if(!serve(s,i))return false
  const last=s.last[0]
  if(last.stars){
    s.combo=combo%8+1
    const stars=payout(p,last.level,combo)
    s.stars=Math.min(Number.MAX_SAFE_INTEGER,s.stars+(stars-last.stars))
    last.stars=stars
  }
  return true
}
function order(s,a,v){
  if(s.pack!=='bakery'||s.fair)return false
  if(a==='batch')return !!loadTrays(s,v===1,v===1?4:2)
  if(a==='serve')return serveTray(s,v)
  return kitchenAction(s,a,v)
}
function resumeKitchen(s,now){
  const added=kitchenReturn(s,now)
  if(!added)s.news=null
  return added
}
const releaseKitchen={createKitchen,batch:loadTrays,serve:serveTray,bake,kitchenReturn:resumeKitchen}

return {noGuests,bakerySpace,dailyOven,payout,order,resumeKitchen,releaseKitchen}
})();
const mod7=(()=>{
const { stage }=mod0
const { payout }=mod6

const arches=[127,290,455,621]
function sceneModel(s,u){
  const slots=s.oven.map(p=>{
    if(!p)return null
    const level=stage(s,p)
    return {level,recipe:p.recipe,group:p.group,start:p.start,
      frame:[0,1,1,2,3,4][level],stars:payout(p,level,s.combo)}
  })
  return {intro:!s.started,slots,tab:u.tab,selected:s.selected,line:s.line,wait:s.wait,
    weather:s.weather,stalls:s.stalls,dough:s.dough,combo:s.combo||0,stars:s.stars,
    served:s.served,display:s.display,lost:s.lost,staff:s.staff,age:s.age,
    fair:!!s.fair,light:!!s.options?.light,
    guests:Array.from({length:s.line},(_,i)=>({kind:(i+Math.floor(s.age/16)*2+s.lost)%4,urgent:s.wait<=4})),
    personal:s.line===1?'개인 한 판':'개인 두 판',group:s.weather===2?'단체 네 판':'단체 두 판'}
}

// Use the same physical rectangles for painting and for the native DOM controls.
function layout(w,h){
  const wide=w/h>=1.16, width=wide?w*.70:w
  const roof=h*(wide?.206:.185), counter=h*(wide?.53:.477)
  const brick=h*(wide?.59:.522), bottom=h*(wide?1:.724)
  const left=width*.185, span=width-left
  const ow=span/756,oh=(bottom-brick)/282
  const ovens=arches.map(x=>[left+x*ow,brick+158*oh,160*ow,166*oh])
  const desk=wide?[width,0,w-width,h]:[0,bottom,w,h-bottom]
  const [x,y,dw,dh]=desk
  const tray=wide?[x+3,y,dw-3,dh*.255]:[x,y,dw*.56,dh*.70]
  const tools=wide?[[x+dw*.5,h*.414,dw*.82,h*.282],[x+dw*.5,h*.732,dw*.82,h*.282]]:
    [[w*.658,y+dh*.405,w*.222,dh*.77],[w*.884,y+dh*.405,w*.222,dh*.77]]
  return {wide,width,roof,counter,brick,bottom,left,span,ow,oh,ovens,desk,tray,tools}
}

return {arches,sceneModel,layout}
})();
const mod8=(()=>{
const { layout }=mod7
const { recipes,weather }=mod0

const mix=(a,b,t)=>a+(b-a)*t
const wave=Math.sin
function glow(c,x,y,r,alpha,color='255,184,61'){
  const g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,'rgba('+color+','+alpha+')')
  g.addColorStop(1,'rgba('+color+',0)')
  c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
}
function caption(c,text,x,y,size,width,ink='#ffefc4',rim='#53291a'){
  c.font='900 '+size+'px system-ui, sans-serif'
  c.lineJoin='round';c.textAlign='center';c.textBaseline='middle'
  c.lineWidth=size*.24;c.strokeStyle=rim;c.fillStyle=ink
  c.strokeText(text,x,y,width);c.fillText(text,x,y,width)
}

function paint(c,assets,atlas,m,L,h,t,fx){
  const {wide,width:w,roof,counter,brick,bottom,left,span,ow,oh,ovens,desk,tray,tools}=L
  const unit=Math.min(h/576,w/360)
  const cut=(name,src,...dst)=>c.drawImage(assets[name],...src,...dst)
  function sprite(name,id,x,y,bw,bh=bw,opacity=1,stretch=1){
    const rect=atlas[name][id],scale=Math.min(bw/rect[2],bh/rect[3])
    const sw=rect[2]*scale,sh=rect[3]*scale*stretch
    c.globalAlpha=Math.max(0,Math.min(1,opacity))
    cut(name,rect,x-sw/2,y-sh/2,sw,sh)
    c.globalAlpha=1
  }
  const icon=(id,...args)=>sprite('icons',id,...args)
  const spark=(x,y,r,n)=>icon(2,x,y,r*(.74+.26*wave(t*4+n)))
  const light=(x,y,r,n)=>glow(c,x,y,r,.67+.12*wave(t*4+n))
  const since=key=>t-(fx[key]??-100)
  const jump=since('sale')<.65
  const burn=since('burn')<.85
  const push=since('load')<.48
  const skyHeight=wide?w*1.33:counter*2.05
  cut('sky',[0,0,756,1344],0,0,w,skyHeight)
  if(wide){
    // Hide the cut between sky and alley under the opaque canopy.
    const seam=roof+(counter-roof)*.205
    cut('sky',[0,330,756,235],0,seam,w,counter-seam)
  }
  if(m.light){c.fillStyle='#ffe4a344';c.fillRect(0,0,w,counter)}
  for(let i=0;i<32;i++){
    const x=(i*137%727+10)/756*w,y=(i*83%191)/200*roof
    spark(x,y,(4+i%7)*unit,i)
  }
  // First two rows follow the painted cords. The rest hang in the alley.
  const lamps=[[140,212],[210,213],[293,207],[377,189],[465,161],[551,125],
    [267,262],[319,278],[373,290],[427,296],[482,299],[540,296]]
  if(wide){
    c.strokeStyle='#483445';c.lineWidth=1.6*unit;c.beginPath()
    for(let i=0;i<=48;i++)c.lineTo(w*i/48,roof*(.28+.44*wave(Math.PI*i/48))-10*unit)
    c.stroke()
  }
  for(let i=0;i<51;i++){
    let x,y,r
    if(i<12){
      x=lamps[i][0]/756*w;y=lamps[i][1]/1344*skyHeight;r=(i<6?25:15)*w/756
      if(!wide&&i>=6){
        x=w*(.146+(i-6)*.14);y=roof+(counter-roof)*.36
        icon(i<m.stalls?17:16,x,y,2*r,2*r,i<m.stalls?1:.36)
      }
      if(wide){
        x=w*(.32+i*.049);y=roof*(.28+.44*wave(x/w*Math.PI));r=11*unit
        icon(i<m.stalls?17:16,x,y,2*r,2*r,i<m.stalls?1:.5)
      }
    }else{
      const j=i-12,k=Math.floor(j/13),u=(j%13+.5)/13
      x=(.125+.75*u)*w;y=mix(roof,counter,.43+k*.135+.09*wave(u*Math.PI))
      r=(.010-k*.0015)*w
      icon(i<m.stalls?17:16,x,y,2*r,2*r,i<m.stalls?1:.33)
    }
    if(i<m.stalls)light(x,y,r*2.7,i)
  }
  if(m.weather===1){
    for(let i=0;i<46;i++)icon(20,(i*89%101)/101*w,(i*53+t*170*unit)%counter,8*unit,12*unit,.62)
  }
  const gap=counter-roof, face=Math.min(w*.209,gap*.44), spacing=Math.min(w*.224,face*1.22, w*.76/Math.max(1,m.line))
  function guest(kind,index,count,urgent,exit=false){
    const progress=exit?since('exit')/.42:Math.min(1,since('arrival')/.4)
    const x=w*.5+(index-(count-1)/2)*spacing+(exit?-w*progress:w*(1-progress)**2*.42)
    const bob=wave(t*3.26+index*1.8)*face*.024
    const happy=m.fair||jump||exit&&!fx.lost
    const y=counter-face*.45+bob-(happy?face*.05:0)
    const alpha=exit?1-progress:progress
    sprite('guests',kind*3+(happy?2:urgent?1:0),x,y,face,face*1.1,alpha,1+bob/face)
    const bx=x+face*.34+(urgent?wave(t*27)*1.4*unit:0),by=counter-gap*.535+bob*.55
    const r=face*.213
    icon(12,bx,by,r*2.6,r*2.2,alpha)
    if(exit||happy)icon(fx.lost&&exit?15:13,bx,by-r*.12,r*1.36,r*1.3,alpha)
    else{
      sprite('bread',m.selected%6*5+2,bx,by-r*.13,r*1.55,r*1.25,alpha)
      c.strokeStyle=urgent?'#ff7957':'#8fe4c5';c.lineWidth=Math.max(2,unit*2.1)
      c.beginPath();c.arc(bx,by-r*.1,r*1.08,-Math.PI/2,Math.PI*(2*Math.min(1,m.wait/[16,22,12][m.weather])-.5));c.stroke()
      if(urgent)icon(14,x+face*.36,y-face*.08,face*.22)
    }
    if(m.weather===1)icon(21,x-face*.58,y-face*.49,face*.53)
  }
  if(since('exit')<.42)fx.departed.forEach((p,i)=>guest(p.kind,i,fx.departed.length,false,true))
  m.guests.forEach((p,i)=>guest(p.kind,i,m.line,p.urgent))
  if(m.weather===2)icon(22,w*.164,roof+gap*.40,w*.135,gap*.14)
  if(!m.line){
    const text='다음 손님 '+m.wait+'초 · 단체 주문 가능'
    caption(c,text,w/2,counter-gap*.25,14*unit,w*.72)
  }
  for(let i=0;i<m.staff;i++)sprite('naru',0,w*(.157+i*.061),counter-gap*.055,w*.055,gap*.125,.7)
  // Arch interiors. Their alpha mask is the painted foreground itself.
  c.fillStyle='#542219';c.fillRect(0,brick,w,bottom-brick)
  ovens.forEach(([x,y,bw,bh],i)=>{
    const p=m.slots[i],ready=p?.level>=3
    const pulse=.5+.5*wave(t*(p?.level===4?12:6)+i)
    glow(c,x,y+bh*.24,bh*.85,.78+pulse*.15,'255,117,25')
    const scale=since('in'+i)<.18?1.3:1
    const flame=3+(Math.floor(t*8)+i)%3
    const fh=bh*(.45+(flame-3)*.085)*scale
    icon(flame,x,y+bh*.365-fh*.5,bw*.62,fh,.84)
    glow(c,x,y+bh*.27,bw*.38,.37+.1*pulse)
    if(ready)light(x,y,bw*.68,i)
    const charred=!p&&since('out'+i)<.83&&fx['burnt'+i]
    if(!p&&!charred)return
    if(p&&since('in'+i)<.29)return
    const level=charred?5:p.level,recipe=charred?fx['bread'+i]:p.recipe
    const age=since('stage'+i),pop=age<.19?1-.16*Math.cos(age*31)*(1-age/.19):1
    const size=bw*(level<2?.49:.60)
    const frame=charred?4:p.frame
    if(level>=1&&level<=4&&age<.2){
      const prior=[0,0,1,1,2][level]
      sprite('bread',recipe%6*5+prior,x,y+bh*.136,size,bh*.52,1-age*5,pop)
    }
    sprite('bread',recipe%6*5+frame,x,y+bh*.136,size,bh*.52,Math.min(1,age*5),pop)
    if(recipe>=6&&!charred)icon(32+recipe%4,x+size*.1,y,size*.29)
    if(level>=2)for(let j=0;j<3;j++){
      const a=(t*1.12+j/3+i*.1)%1
      icon(charred?8:6+j%2,x+bw*.11*wave(j*4+t*3),y-bh*.54*a,bw*(.13+a*.18),bh*.31,(1-a)*.72)
    }
  })
  const canopy=gap*.303,post=gap*.30
  // Keep the lanterns round on tablets by stretching only the center.
  const side=wide?Math.min(w*.14,post*1.56):w/756*110
  function stall(y,sh,dy,dh){
    cut('oven',[0,y,110,sh],0,dy,side,dh)
    cut('oven',[110,y,536,sh],side,dy,w-2*side,dh)
    cut('oven',[646,y,110,sh],w-side,dy,side,dh)
  }
  stall(324,134,roof,canopy+.4)
  stall(458,72,roof+canopy,post+.4)
  stall(530,187,roof+canopy+post,brick-roof-canopy-post+1)
  for(let j=0;j<4;j++)cut('oven',[0,717,175,73],0,brick+j*(bottom-brick)/4,left+1,(bottom-brick)/4+.4)
  cut('oven',[0,717,756,282],left,brick,span,bottom-brick)
  for(const x of [side*.54,w-side*.52])light(x,roof+(brick-roof)*.41,42*unit,x)
  const strip=brick+oh*36
  const start=left+span*.215
  c.strokeStyle='#4f261d';c.lineWidth=2*unit;c.beginPath()
  c.moveTo(start-span*.048,strip-10*unit);c.quadraticCurveTo(left+span*.585,strip+4*unit,w-span*.04,strip-10*unit);c.stroke()
  for(let i=0;i<8;i++){
    const x=start+i*span*.094,y=strip+wave(i/7*Math.PI)*6*unit
    if(i<m.combo)light(x,y,17*unit,i)
    icon(i<m.combo?19:18,x,y,span*.078,oh*56)
  }
  caption(c,'연속 '+m.combo,left+span*.105,strip,12*unit,span*.16)
  ovens.forEach(([x,y,bw,bh],i)=>{
    const p=m.slots[i]
    if(p?.stars){
      const pulse=wave(t*(p.level===4?13:6)+i)
      glow(c,x,y,bw*.75,.2+.09*pulse)
      for(let j=0;j<(p.level===4?5:2);j++)spark(x+.32*bw*Math.cos(j*2+t),y+bh*.33*wave(j*2+t),bw*.185,j)
      caption(c,'★ +'+p.stars,x,y+bh*.49,13*unit,bw*.78)
    }
  })
  const [dx,dy,dw,dh]=desk
  if(wide){
    for(let i=0;i<6;i++)cut('oven',[0,1172,756,172],dx,dy+i*dh/6,dw,dh/6+1)
    c.fillStyle='#47261645';c.fillRect(dx,dy,dw,dh)
    c.fillStyle='#472616';c.fillRect(dx,dy,4,h)
    cut('oven',[0,1000,452,142],...tray)
  }else{
    // Continue the tray's grain at the same scale vertically, including its front lip.
    const split=Math.round(tray[2])
    const rows=142*dh/tray[3]
    cut('oven',[0,1000,452,rows],dx,dy,split,dh)
    cut('oven',[452,1000,304,rows],dx+split,dy,dw-split,dh)
  }
  const [tx,ty,tw,th]=tray
  for(let i=0;i<m.dough;i++){
    const x=i<6?142+51*i:116+(i-6)*53.5
    const bounce=i===m.dough-1&&since('refill')<.3?wave(since('refill')*10)*.13:0
    icon(9,tx+tw*x/452,ty+th*((i<6?.279:.487)-bounce),tw*.119)
  }
  caption(c,'반죽 '+m.dough+' / 12',tx+tw*.51,ty+th*.817,14*unit,tw*.7)
  const pose=burn?3:jump||m.fair?2:push?1:0
  const bearH=Math.min(w*.43,(bottom-counter)*1.23)
  const bearW=bearH*[.692,.745,.7,.50][pose]
  const bearX=left*.58+bearW*[.16,.175,0,.04][pose]
  sprite('naru',pose,bearX,bottom-bearH*(wide?.52:.468),bearW,bearH,1,1+.014*wave(t*2.9))
  tools.forEach(([x,y,bw,bh],i)=>{
    const disabled=!i&&!m.line
    const scale=fx.pressed===i||since('press'+i)<.12?.94:1
    if(!i&&m.intro)light(x,y,bw*.5,0)
    const sy=y-bh*.075+(m.intro&&!i?wave(t*4)*2*unit:0)
    icon(10+i,x,sy,bw*.94*scale,bh*(wide?.78:.71)*scale,disabled?.49:1)
    if(!i&&m.intro)for(let j=0;j<3;j++)spark(x+bw*.41*wave(t+j*2),sy-bh*.23*Math.cos(t+j*2),13*unit,j)
    caption(c,i?m.group:m.intro?'첫 두 판 굽기':m.personal,x,y+bh*(wide?.39:.31),(wide?19:12)*unit,bw*.97)
  })
  const topic=m.intro?'별가루 빵 야시장':recipes[m.selected].name+'  ·  '+weather[m.weather]
  caption(c,topic,w*.5,roof+canopy*.51,(m.intro?23:16)*unit,w*.76)
  if(!wide)caption(c,m.intro?'반죽 삽을 눌러 첫 빵을 구워요':m.slots.some(p=>p?.stars)?'빛나는 빵을 눌러 내세요!':!m.line?'다음 손님까지 '+m.wait+'초 · 단체 주문을 받아 보세요':'개인 주문 별 +1   ·   연속 8판 별 +4',w*.5,dy+dh*.863,13*unit,w*.94)
  else caption(c,'개인 주문 별 +1   ·   연속 8판 별 +4',dx+dw*.5,h*.93,16*unit,dw*.91)
  ovens.forEach(([x,y,bw],i)=>{
    const p=m.slots[i],a=since('in'+i)/.29,b=since('out'+i)/.22
    if(p&&a<1){
      const [sx,sy]=tools[Number(!!p.group)]
      icon(9,mix(sx,x,a),mix(sy,y,a)-wave(a*Math.PI)*h*.18,bw*.54)
    }
    if(!p&&b<1&&!fx['burnt'+i])sprite('bread',fx['bread'+i]%6*5+2,mix(x,w*.5,b),mix(y,counter,b)-wave(b*Math.PI)*h*.12,bw*.63)
    if(since('out'+i)<.68&&!fx['burnt'+i]){
      for(let j=0;j<Math.min(8,fx.reward);j++){
        const z=Math.max(0,(since('out'+i)-j*.035)/.4)
        if(z<1)icon(0,mix(x,23*unit,z)+wave(z*Math.PI)*25*unit,mix(y,24*unit,z),21*unit)
      }
    }
  })
  if(m.fair)for(let i=0;i<38;i++)spark((i*103%197)/197*w,(i*93+t*63*unit)%counter,17*unit,i)
}
function bakeryRenderer(canvas,live,reduced){
  const c=canvas.getContext('2d')
  const assets={},fx={}
  let model,frame=0,ready=false,paused=false,disposed=false,last,timeout,L,h
  const atlas=c?JSON.parse(document.getElementById('atlas').textContent):{}
  function resize(){
    if(!c||!model||disposed)return
    const w=canvas.clientWidth,ratio=Math.min(2,globalThis.devicePixelRatio||1)
    h=canvas.clientHeight
    if(!w||!h)return
    if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){
      canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)
    }
    c.setTransform(ratio,0,0,ratio,0,0)
    L=layout(w,h)
    document.querySelectorAll('.hit').forEach(el=>{
      const [x,y,bw,bh]=(el.dataset.a==='batch'?L.tools:L.ovens)[+el.dataset.v]
      const height=Math.max(44,bh)
      Object.assign(el.style,{left:(x-bw/2)+'px',top:(y-height/2)+'px',width:bw+'px',height:height+'px'})
    })
    refresh()
  }
  function draw(){
    frame=0
    if(!ready||!model||paused||disposed||!L||document.hidden)return
    const still=reduced.matches
    paint(c,assets,atlas,model,L,h,still?0:performance.now()/1000,still?{}:fx)
    if(!still)frame=requestAnimationFrame(draw)
  }
  function refresh(){
    if(frame)cancelAnimationFrame(frame)
    draw()
  }
  function down(e){
    const b=e.target.closest('[data-a=batch]')
    if(b)fx.pressed=+b.dataset.v
  }
  function up(){delete fx.pressed}
  const observer=c&&globalThis.ResizeObserver?new ResizeObserver(resize):null
  if(c){
    observer?.observe(canvas)
    globalThis.addEventListener('resize',resize)
    reduced.addEventListener?.('change',refresh)
    document.addEventListener('pointerdown',down)
    document.addEventListener('pointerup',up)
    document.addEventListener('pointercancel',up)
    Promise.all(['sky','oven','bread','naru','guests','icons'].map(name=>{
      const image=assets[name]=new Image()
      image.src='./art-'+name+'.webp'
      return image.decode()
    })).then(()=>{ready=true;resize()}).catch(()=>{
      if(!disposed)document.getElementById('error').textContent='그림을 불러오지 못했어요. 다시 열어 주세요.'
    })
  }
  function stop(){paused=true;if(frame)cancelAnimationFrame(frame);frame=0}
  return {
    update(view){
      const m=view.scene,t=performance.now()/1000
      if(model&&!paused&&!reduced.matches){
        if(m.line<model.line||m.lost>model.lost){
          fx.exit=t;fx.departed=model.guests;fx.lost=m.lost>model.lost
        }
        if(m.line>model.line||m.lost>model.lost)fx.arrival=t
        if(m.dough>model.dough)fx.refill=t
        if(m.served>model.served){fx.sale=t;fx.reward=m.stars-model.stars}
        if(m.display>model.display)fx.burn=t
        m.slots.forEach((p,i)=>{
          const prev=model.slots[i]
          if(p&&!prev){fx.load=fx['in'+i]=fx['press'+Number(!!p.group)]=t}
          if(p&&p.level!==prev?.level)fx['stage'+i]=t
          if(!p&&prev){
            fx['out'+i]=t;fx['bread'+i]=prev.recipe;fx['burnt'+i]=m.display>model.display
          }
        })
      }
      model=m;paused=false;resize()
    },
    announce(text,id){
      if(last===id)return
      last=id;live.textContent=text
      clearTimeout(timeout)
      timeout=setTimeout(()=>{live.textContent=''},1900)
    },
    stop,dispose(){
      stop();disposed=true;clearTimeout(timeout);observer?.disconnect()
      globalThis.removeEventListener?.('resize',resize)
      reduced.removeEventListener?.('change',refresh)
      document.removeEventListener?.('pointerdown',down)
      document.removeEventListener?.('pointerup',up)
      document.removeEventListener?.('pointercancel',up)
    }
  }
}

return {bakeryRenderer}
})();
const mod9=(()=>{
function hostPort(){return {host:'web',back(){},async close(){return '진행 상황을 저장했어요. 창을 닫아 주세요.'}}}
return {hostPort}
})();
const mod10=(()=>{
const { dayKey }=mod2
const { seconds,score,move,finishSprint,validSprint,resultCard,stamp }=mod3
const { main,button,card,note,row,escapeHTML }=mod1

const eligible=(s,u)=>!s.challenge&&!s.daily&&!s.quiz&&!s.fair&&!u.dialog&&!u.tab&&
  (s.age===-1||s.age>=12||!!s.oven)
const locale=s=>!!s.options?.en
const today=(s,now)=>dayKey(s.sprint?.start??now)
const remaining=(s,now)=>seconds(s.sprint,Math.max(s.anchor,now))
const days=(s,d)=>s.streak&&d-s.streak.day>=0&&d-s.streak.day<=1?s.streak.days:0
function model(s,u,now,deck,art){
  const en=locale(s),t=(a,b)=>en?b:a,r=s.sprint,d=today(s,now)
  const exit=button('back',t('돌아가기','Back'))
  const best=s.streak?.day===d?t('오늘 최고 ','Daily best ')+deck.format(s.streak.best)+' · ':''
  const line=best+'🔥 '+days(s,d)+t('일 연속',' day streak')
  const view={tabs:[],art,alt:deck.title,hint:deck.hint,status:stamp(d)+' KST'}
  const retry=main('sprintStart',t('다시 도전','Retry'))
  if(!r){
    view.html='<h1>'+deck.title+'</h1>'+note(line)+
      card(t('세 번의 선택','Three turns'),note(deck.rounds.map(q=>q.name).join(' · '))+note(deck.rules))+
      note(t('한국 자정에 바뀌어요. 창을 닫아도 3분이 흘러요. 답을 마친 차례만 기록해요.',
        'A new set at midnight in Korea. The clock runs even when closed. Only answered turns count.'))+
      main('sprintStart',t('3분 시작','Start 3 minutes'))+exit
    return view
  }
  const turn=r.moves.length,{base,total,hits,results}=score(r,deck)
  const recap=(a,i)=>{
    const q=deck.rounds[i]
    return card((i+1)+' · '+q.name+'　'+deck.format(a.points),
      note(q.options[r.moves[i]>>1])+note((a.right?t('정답! ','Correct! '):t('풀이 · ','Tip · '))+a.why))
  }
  if(r.done){
    const text=resultCard(r,deck,days(s,d),en)
    view.html='<h1>'+t(turn===3?'도전 완료':'시간이 다 됐어요',turn===3?'Run complete':'Time up')+'</h1>'+
      (text?note(deck.base+' '+deck.format(base)+' · '+deck.unit+' '+hits+'/3')+
        '<pre class="ticket" tabindex="0">'+escapeHTML(text)+'</pre>'+note(line)+
        main('sprintCopy',t('결과 카드 복사','Copy result card')):
        note(t('답을 마친 차례가 없어 기록을 남기지 않았어요.','No completed turns. This run was not recorded.')))+
      row(d===dayKey(now)?retry:button('sprintNew',t('새 도전 보기','New set')),exit)+results.map(recap).join('')
    return view
  }
  const left=remaining(s,now)
  view.status='<b role="timer">'+Math.floor(left/60)+':'+String(left%60).padStart(2,'0')+'</b> · '+(turn+1)+'/3<br>'+deck.format(total)
  view.slip='<span>'+deck.rounds.map((_,i)=>i<turn?'✓':i===turn?'◆':'◇').join('　')+'</span>'
  const q=deck.rounds[turn]
  if(u.abandon){
    view.html=card(t('도전을 그만둘까요?','Leave this run?'),note(t('이 판의 기록은 사라져요.','This attempt will be discarded.'))+
      row(main('back',t('계속하기','Continue')),button('sprintQuit',t('그만두기','Quit'))))
    return view
  }
  const choices=q.options.map((label,i)=>button('pick',label,turn+'-'+i))
  view.html='<h2>'+q.name+'</h2>'+(r.pick===null?
    '<div class="bulletin">'+q.clue+'</div>'+row(...choices)+note(deck.rules):
    card(deck.unit+' · '+q.options[r.pick],note(q.question)+row(
      button('solve',t('맞아요','True'),turn+'-1'),button('solve',t('아니에요','False'),turn+'-0'))))+
    (turn?recap(results.at(-1),turn-1):'')+exit
  return view
}

// Both packs use the same clock and input rules. They supply separate content and artwork.
function withSprint(game,makeDeck,art,draw){
  function deckFor(s,now){return makeDeck(today(s,now),locale(s))}
  function expire(s,now){
    if(!s.sprint||s.sprint.done||remaining(s,now))return
    finishSprint(s,deckFor(s,now))
    return {text:locale(s)?'Time up.':'시간이 다 됐어요.',save:true,big:true,fx:'fanfare',top:true}
  }
  return {...game,
    validate:s=>game.validate(s)&&validSprint(s),
    view(s,u,now=s.anchor){
      if(s.sprint||u.preview){
        const view=model(s,u,now,deckFor(s,now),art)
        if(draw)view.draw=(c,w,h)=>draw(c,w,h,s.sprint)
        return view
      }
      const base=game.view(s,u,now)
      if(eligible(s,u)){
        const entry=button('sprint',deckFor(s,now).title,'','challenge-link')
        base.html=base.intro?base.html+entry:entry+base.html
      }
      return base
    },
    step(s,u,count,now){
      if(s.sprint)return expire(s,now)
      if(!u.preview)return game.step(s,u,count,now)
    },
    urgent:(s,now)=>s.sprint?!s.sprint.done&&!remaining(s,now):game.urgent?.(s,now),
    resume(s,u,now){
      if(s.sprint){expire(s,now);s.anchor=Math.max(s.anchor,now)}
      else if(!u.preview)game.resume(s,u,now)
    },
    copyCard(s){
      const r=s.sprint
      if(r?.done)return resultCard(r,deckFor(s,r.start),days(s,dayKey(r.start)),locale(s))
    },
    act(s,u,a,v,now){
      const r=s.sprint,en=locale(s)
      const change={top:true,reset:true,clear:true}
      if(!r&&!u.preview){
        if(a==='sprint'){
          if(!eligible(s,u))return
          u.preview=true
          return change
        }
        const out=game.act(s,u,a,v,now)
        if(out?.state&&s.streak)out.state.streak=s.streak
        return out
      }
      if(expire(s,now))return change
      if(a==='back'&&r&&!r.done){u.abandon=!u.abandon;return change}
      if(a==='back'||a==='sprintQuit'&&u.abandon||a==='sprintNew'&&r?.done){
        delete s.sprint;u.abandon=false;u.preview=a==='sprintNew'
        return change
      }
      if(a==='sprintStart'&&(!r||r.done)){
        s.sprint={start:now,moves:[],pick:null,done:false}
        u.abandon=u.preview=false
        return {...change,fx:'timer',text:en?'Three minutes!':'3분 시작!'}
      }
      if(!r||u.abandon||r.done)return
      const deck=deckFor(s,now)
      if(move(s,deck,a,v,Math.max(s.anchor,now))){
        if(a==='pick')return {...change,text:deck.unit}
        const {points,right}=score(r,deck).results.at(-1)
        return {...change,text:deck.format(points)+(right?' · '+deck.unit+' ✓':''),big:r.done,fx:r.done?'fanfare':'chime'}
      }
    }
  }
}

return {withSprint}
})();
const mod11=(()=>{
function createAudio(Context=globalThis.AudioContext||globalThis.webkitAudioContext){
  const active=new Set(),seen=new Set()
  let ctx,off=false,disposed=false,resuming=false
  function unlock(){
    if(off||disposed)return false
    try{
      if(!ctx||ctx.state==='closed')ctx=new Context()
      if(ctx.state!=='running'&&!resuming){
        const task=ctx.resume()
        if(task){resuming=true;Promise.resolve(task).catch(()=>{}).finally(()=>{resuming=false})}
      }
      return true
    }catch{return false}
  }
  function release(voice,stop=false){
    if(!active.delete(voice))return
    voice.source.onended=null
    if(stop)try{voice.source.stop()}catch{}
    for(const node of [voice.source,voice.filter,voice.gain])try{node?.disconnect?.()}catch{}
  }
  function suspend(){
    for(const voice of active)release(voice,true)
    try{ctx?.suspend()?.catch(()=>{})}catch{}
  }
  function emit(name,id){
    if(off||!ctx||seen.has(id)||ctx.state==='suspended'||ctx.state==='closed'||ctx.state==='interrupted'||active.size>=8)return false
    seen.add(id);if(seen.size>512)seen.delete(seen.values().next().value)
    const noise=name==='news'||name==='correct'
    const score={tick:[880],chime:[660,990,1320],fanfare:[523,659,784],pulse3:[220],pulse2:[277],pulse1:[330],news:[1,1,1],correct:[1,1],timer:[784,1046],idle:[262,330,392]}
    let current
    try{
      for(const [i,hz] of (score[name]||[]).entries()){
        if(active.size>=8)break
        const t=ctx.currentTime+i*(noise?.04:name==='fanfare'?0:name==='idle'?.32:.048)
        const duration=noise?.018:name==='tick'?.045:name==='fanfare'?.26:name.startsWith('pulse')?.07:.09
        const v=noise?ctx.createBufferSource():ctx.createOscillator()
        current={source:v}
        const voice=current
        active.add(voice)
        const gain=voice.gain=ctx.createGain()
        if(noise){
          const buffer=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*duration),ctx.sampleRate)
          const data=buffer.getChannelData(0)
          for(let n=0;n<data.length;n++)data[n]=Math.sin(n*n*13.57)
          v.buffer=buffer
          const filter=voice.filter=ctx.createBiquadFilter()
          filter.type='bandpass';filter.frequency.value=1600;v.connect(filter);filter.connect(gain)
        }else{
          v.type=name==='tick'?'triangle':'sine';v.frequency.value=hz
          if(name==='tick')v.frequency.exponentialRampToValueAtTime(440,t+duration)
          v.connect(gain)
        }
        gain.gain.setValueAtTime(.0001,t);gain.gain.linearRampToValueAtTime(name==='idle'?.018:.08,t+.005)
        gain.gain.exponentialRampToValueAtTime(.0001,t+duration);gain.connect(ctx.destination)
        v.onended=()=>release(voice)
        v.start(t);v.stop(t+duration);current=null
      }
      return true
    }catch{if(current)release(current,true);return false}
  }
  return {unlock,emit,mute(value){off=value;if(off)suspend()},suspend,dispose(){disposed=true;suspend();try{ctx?.close()?.catch(()=>{})}catch{}ctx=null;seen.clear()}}
}

return {createAudio}
})();
const mod12=(()=>{
const { storage,namespace,preferences }=mod5
const { createAudio }=mod11
const { renderer,navBar,gesture,button }=mod1


async function boot(game){
  const $=id=>document.getElementById(id)
  const sound=(game.audio||createAudio)(),art=(game.renderer||renderer)($('canvas'),$('live'),globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')||{matches:true})
  const space=game.space?await game.space(game.host,game.pack,game.profile):namespace(game.host,game.pack,game.profile),db=await storage(space,game.validate)
  let saved
  try{saved=await db.load()}catch{saved={readOnly:true}}
  function blocked(){
    $('error').textContent='저장 기록을 확인하고 있어요. 새 게임을 시작하기 전에 복구를 시도해 주세요. Storage locked.'
  }
  if(saved.readOnly)return blocked()
  let revision=saved.revision,state=saved.game||game.init(Date.now()),ui={tab:0,qty:1,pro:20,index:0},closeRequest
  const prefs=preferences(space,state.options)
  const options=state.options=prefs.value
  if(!game.bilingual)options.en=false
  else if(globalThis.URLSearchParams&&new URLSearchParams(location.search||'').get('lang')==='en')options.en=true
  sound.mute(options.mute)
  let mark=performance.now(),rest=state.rest||0,lastSave=state.anchor,stopped=false
  let pipeline=Promise.resolve(),hidden=document.hidden,gestureStart=null,holdStart=null,skip=false,serial=0,focus=null
  const queue=fn=>{pipeline=pipeline.then(fn).catch(()=>{stopped=true;blocked()});return pipeline}
  const choose=(a,b)=>options.en?b:a
  const show=(id,html)=>{const el=$(id);if(el._source!==html){el.innerHTML=html;el._source=html}}
  function render(){
    const active=document.activeElement,oldId=active?.dataset.a,oldValue=active?.dataset.v
    const view=game.view(state,ui,Date.now())
    document.documentElement.lang=options.en?'en':'ko'
    document.body.classList.toggle('light',options.light)
    document.body.classList.toggle('intro',!!view.intro)
    show('status',view.status||'');show('art',view.art||'');show('slip',view.slip||'')
    show('panel',view.html);show('nav',view.nav??(view.intro?'':navBar(view.tabs,ui.tab)))
    show('prefs',view.prefs??(button('mute',options.mute?choose('무음','Off'):choose('소리','On'))+button('light',options.light?choose('밤','Dark'):choose('낮','Light'))+(game.bilingual?button('lang',options.en?'한':'EN'):'')))
    $('hint').textContent=view.hint||''
    $('canvas').setAttribute('aria-label',view.alt||view.hint||'')
    $('canvas').style.pointerEvents=view.bars?'auto':'none'
    art.update(view)
    if(focus||oldId&&active!==document.activeElement){
      const [a,v]=focus||[oldId,oldValue]
      const el=[...document.querySelectorAll('button')].find(b=>b.dataset.a===a&&b.dataset.v===v)
      el?.focus({preventScroll:true});focus=null
    }
  }
  function milestone(count,event){
    const titles=state.meta?.titles
    if(!titles||titles.length<=count)return event
    const seal=choose('칭호 ','Badge ')+titles.slice(count).map(n=>game.title(n,options.en)).join(' · ')
    return {...event,text:[event?.text,seal].filter(Boolean).join(' · '),big:true,save:true,fx:'fanfare'}
  }
  function feedback(text,big=false,fx='tick'){
    if(!text)return
    art.announce(text,++serial,big);sound.emit(fx,serial)
  }
  async function save(){
    state.rest=rest
    if(db.session){$('error').className='session';$('error').textContent=choose('이 창에서만 진행돼요.','Session only.');return true}
    const result=await db.save(revision,String(revision+1),{game:state})
    if(!result.ok){
      stopped=true
      if(result.reason==='conflict')$('error').textContent=choose('다른 창에서 저장했어요. 이 창을 새로 열어 주세요.','Another tab saved. Reload this tab.')
      else show('error',choose('저장하지 못했어요. 마지막 저장 ','Save failed. Last save ')+new Date(lastSave).toLocaleTimeString()+button('retry',choose('다시 저장','Retry')))
      return false
    }
    revision=result.revision;lastSave=Date.now()
    return true
  }
  async function progress(){
    if(hidden||stopped)return
    const t=performance.now(),now=Date.now()
    rest+=Math.max(0,t-mark);mark=t
    if(rest<1000&&!game.urgent?.(state,now))return
    const count=Math.floor(rest/1000);rest%=1000
    const event=milestone(state.meta?.titles.length||0,game.step(state,ui,count,now))
    state.anchor=Math.max(now,state.anchor)
    if((event?.save||now-lastSave>=5000)&&!await save())return
    render()
    if(event?.top)$('panel').scrollTop=0
    if(event)feedback(event.text,event.big,event.fx)
  }
  async function action(a,v){
    if(a==='retry'&&stopped){if(await save()){stopped=false;show('error','');mark=performance.now();render()}return}
    if(stopped||hidden)return
    await progress()
    if(stopped)return
    let out
    if(game.pack==='bakery'&&state.news)state.news=null
    if(a==='tab'&&(state.sprint||ui.preview))return
    if(a==='tab'){
      ui.tab=+v;$('live').textContent='';ui.dialog=null;ui.bid=null;ui.term=null;ui.result=null;ui.info=null
      $('panel').scrollTop=0
    }else if(a==='mute'){options.mute=!options.mute;sound.mute(options.mute);if(!options.mute)sound.unlock()}
    else if(a==='light')options.light=!options.light
    else if(a==='lang')options.en=!options.en
    else {
      if(a==='back'&&ui.origin)focus=ui.origin
      const before=ui.dialog
      const titleCount=state.meta?.titles.length||0
      out=game.act(state,ui,a,v,Date.now())
      if(ui.dialog&&!before)ui.origin=a==='back'?null:[a,v]
      if(out?.state){state=out.state;state.options=options}
      out=milestone(titleCount,out)
      if(before!==ui.dialog||out?.top)$('panel').scrollTop=0
      if(out?.clear&&!out.text)$('live').textContent=''
      if(out?.reset){rest=0;mark=performance.now()}
    }
    if(['mute','light','lang'].includes(a))prefs.save(options)
    if(!out?.close)closeRequest=null
    state.anchor=Math.max(Date.now(),state.anchor)
    if(!await save())return
    render()
    if(out?.close){
      // Save first. Never hold the input queue open waiting for the host.
      if(closeRequest||hidden)return
      const request=closeRequest=game.port.close()
      request.then(text=>{
        if(closeRequest!==request)return
        closeRequest=null
        if(text&&!hidden&&!stopped)feedback(text)
      })
    }else if(out?.copy){
      try{await navigator.clipboard.writeText(out.copy);feedback(choose('복사했어요.','Copied.'))}
      catch{feedback(choose('카드 문구를 길게 눌러 복사해 주세요.','Select the card to copy.'))}
    }else feedback(out?.text||'',out?.big,out?.fx)
  }
  function release(){state.held=false}
  document.addEventListener('pointerdown',e=>{
    const b=e.target.closest('button')
    skip=false;gestureStart={x:e.clientX,y:e.clientY}
    sound.unlock()
    if(b?.dataset.a==='hold'&&!stopped){holdStart=state.age;state.held=true;b.setPointerCapture?.(e.pointerId)}
  })
  document.addEventListener('pointermove',e=>{
    if(gestureStart&&!gesture(gestureStart,{x:e.clientX,y:e.clientY})){skip=true;release()}
  })
  document.addEventListener('pointerup',()=>{release();gestureStart=null})
  document.addEventListener('pointercancel',()=>{skip=true;release();gestureStart=null})
  document.addEventListener('click',e=>{
    if(skip&&e.detail)return
    const b=e.target.closest('button')
    if(!b||b.disabled)return
    const {a,v}=b.dataset
    // iOS requires resume in the originating gesture, before any awaited save.
    if(a==='mute'&&options.mute)sound.mute(false)
    sound.unlock()
    if(a==='reset'){
      $('resetDialog').showModal()
      return
    }
    if(a==='cancelReset'||a==='resetYes'){
      $('resetDialog').close()
      if(a==='resetYes')queue(async()=>{
        if(stopped||hidden)return
        state=game.init(Date.now())
        state.options=options
        rest=0
        mark=performance.now()
        ui={tab:0,qty:1,pro:20,index:0}
        $('panel').scrollTop=0
        $('live').textContent=''
        if(await save())render()
      })
      return
    }
    if(a==='sprintCopy'){
      // Clipboard access must begin in the trusted click, before storage or timers.
      if(hidden||stopped)return
      const text=game.copyCard(state)
      if(!text)return
      const manual=()=>feedback(choose('카드를 길게 눌러 복사해 주세요.','Select the card to copy.'))
      try{navigator.clipboard.writeText(text).then(()=>feedback(choose('복사했어요.','Copied.')),manual)}
      catch{manual()}
      return
    }
    const value=a==='hold'&&e.detail&&holdStart!=null&&state.age>holdStart?'held':v
    holdStart=null
    queue(()=>action(a,value))
  })
  if(game.pick)$('canvas').onclick=e=>{const r=e.target.getBoundingClientRect();queue(()=>action(game.pick,String(Math.round((e.clientX-r.left)*13/r.width)-1)))}
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('resetDialog').open)queue(()=>action('back',''))})
  function hide(){
    if(hidden)return
    hidden=true;closeRequest=null;release();state.toggle=state.tap=false;sound.suspend();art.stop()
    const now=Date.now()
    queue(async()=>{if(stopped)return;state.anchor=Math.max(now,state.anchor);await save()})
  }
  async function resume(){
    if(stopped)return
    const now=Date.now()
    game.resume(state,ui,now)
    hidden=false;mark=performance.now();sound.mute(options.mute)
    if(await save())render()
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)hide();else if(hidden)queue(resume)})
  let timer
  const offBack=game.port?.back(()=>queue(()=>action('back','')))
  window.addEventListener('pagehide',e=>{hide();if(!e.persisted){
    if(typeof offBack==='function')try{offBack()}catch{}
    clearInterval(timer);sound.dispose();art.dispose();pipeline.then(()=>db.close?.())
  }})
  window.addEventListener('pageshow',e=>{if(e.persisted&&hidden)queue(resume)})
  window.addEventListener('blur',release)
  if(!document.hidden)await queue(resume)
  timer=setInterval(()=>{if(!hidden&&!stopped)queue(progress)},100)
  if(game.pwa&&location.protocol!=='file:'&&'serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})
}

return {boot}
})();
const mod13=(()=>{
const { recipes,bakers,aprons,weather,kitchen,nextCity }=mod0
const { button,card,row,note,main }=mod1
const { bakeryRenderer }=mod8
const { sceneModel }=mod7
const { hostPort }=mod9
const { withSprint }=mod10
const { bakerySpace,order,noGuests,releaseKitchen,dailyOven }=mod6
const { boot }=mod12

const tabs=['화덕','제빵단','가판','빵집','노트']
const icon=(i,set='icons')=>'<i aria-hidden="true" class="'+set+i+'"></i>'
function control(a,v,label,body,kind='',off=false){
  return '<button type="button" data-a="'+a+'" data-v="'+v+'" aria-label="'+label+'" class="'+kind+'" '+
    (kind==='active'?'aria-current="page" ':'')+(off?'disabled':'')+'>'+body+'</button>'
}
function controls(s,m){
  const hit=(a,i,label,off)=>control(a,i,label,'<span>'+label+'</span>','hit',off)
  return m.slots.map((p,i)=>p?hit('serve',i,(i+1)+'번 · '+p.level+'단계 '+(p.stars?'내기 별 '+p.stars:'굽는 중'),!p.stars):
    hit('empty',i,(i+1)+'번 빈 칸',false)).join('')+
    hit('batch',0,m.intro?'첫 두 판 굽기':m.personal,!s.line)+
    hit('batch',1,m.group,false)+
    '<div class="sr">연속 납품 '+m.combo+'판 · 8판마다 별 +4 · 손님 '+s.line+'명 · 다음 줄까지 '+s.wait+'초 · '+
    (s.line?'개인 주문은 한 판에 별을 하나 더 받아요.':noGuests)+
    s.last.slice(0,2).map(x=>Number(x.level)+'단계 '+(x.stars?'별 '+Number(x.stars):'전시')).join('　')+'</div>'+
    (s.news?.added?'<p class="news">자리를 비운 동안 완성 빵 '+Number(s.news.added)+'개가 쌓였어요.</p>':'')
}
function view(s,u){
  const m=sceneModel(s,u)
  const status='<span role="img" aria-label="별  '+s.stars+'">'+icon(0)+'<b class="sr">별  </b>'+s.stars.toLocaleString('ko-KR',{notation:'compact',maximumFractionDigits:1})+'</span><span>'+icon(17)+'<b class="sr">가판 </b>'+s.stalls+'/51</span>'
  let html=''
  if(u.dialog==='leave')html=card('오늘 장사를 마칠까요?',note(s.started?'다시 열면 이어서 구울 수 있어요.':'아직 굽기 전이에요.')+row(button('stay','계속하기'),button('leave','마치기')))
  else if(s.fair)html=card('야시장이 열렸어요!',note('51칸의 불이 켜졌어요. 다음 도시에는 레시피와 앞치마를 가져가요. 가판 '+Math.min(2,s.city)*4+'칸은 미리 수리해 둬요.')+main('next','새 도시로 떠나기'))
  else if(!u.tab)html=controls(s,m)
  else if(u.tab===1){
    html=card('제빵단 '+s.staff+'/12',note(s.staff?'1분마다 완성 빵 '+s.staff+'개 · 자리를 비워도 최대 12시간':'제빵사를 모시면 자리를 비워도 빵을 구워요.')+
      (s.loaves?main('deliver','완성 빵 '+s.loaves+'개 내기 · 한 개에 별 1'):''))+
      '<div class="team">'+bakers.map((b,i)=>control('hire',i,b+' '+(i<s.staff?'함께 일해요':'모시기 별 '+(15+5*i)),
      icon(i%4,'naru')+b+'<small>'+(i<s.staff?'함께 일해요':'★ '+(15+5*i))+'</small>',i>s.staff?'locked':'',s.staff!==i||s.stars<15+5*i)).join('')+'</div>'
  }else if(u.tab===2){
    html=card(s.city+'번째 도시 · 가판 '+s.stalls+'/51','<div class="lane">'+Array.from({length:51},(_,i)=>icon(i<s.stalls?17:16)).join('')+'</div>'+
      note('두 칸마다 새 앞치마 문양을 얻어요.')+(s.stalls===51?main('openFair','야시장 열기'):main('repair','한 칸 수리하기 별 20','',s.stars<20)))+
      card('앞치마 '+s.patterns.length+'/24',aprons.map((x,i)=>s.patterns.includes(i)?'✿ '+x:'◇').join('　'))
  }else if(u.tab===3){
    html='<h1>레시피 '+s.book.length+'/36</h1>'+note(recipes[s.selected].name+' · 숫자만큼 가판을 수리하면 열려요.')+
      '<div class="book">'+recipes.map((p,i)=>{
        const locked=s.stalls<p.need
        return control('recipe',i,p.street+' '+p.name+(locked?' '+p.need+'칸 수리 후':' 만들기'),
          icon(i%6*5+2,'bread')+'<small>'+(locked?p.need+'칸':s.book.includes(i)?'✓':p.name.split(' ')[1])+'</small>',
          locked?'locked':s.selected===i?'chosen':'',locked)
      }).join('')+'</div>'
  }else{
    html=card('주방 노트',note('이번 도시에서 '+s.served+'판을 냈어요. 전시용 '+s.display+'판, 돌아간 손님 '+s.lost+'명이에요.')+
      note('노릇하면 별 2개, 바삭하면 별 3개예요. 첫 굽기 이후 개인 주문은 별 +1, 연속 8판마다 별 +4! 반죽은 4초에 한 개씩 생겨요.'))+
      button('reset','기록 초기화')+'<div class="chalk">'+kitchen.map(([q,t,why],i)=>card(q,row(button('answer','○ 맞아요',i*2+1),button('answer','× 아니에요',i*2))+
      (s.answers[i]==null?'':note((s.answers[i]===t?'맞았어요. ':'다시 볼까요? ')+why)))).join('')+'</div>'
  }
  if(u.tab&&!u.dialog&&!s.fair)html=control('back','','닫기','×','sheet-close')+html
  const nav=tabs.map((label,i)=>control('tab',i,label,icon(24+i)+label,u.tab===i?'active':'')).join('')
  return {intro:m.intro,html,status,nav,scene:m,tabs,alt:recipes[s.selected].name+' · '+weather[s.weather]+' · 반죽 '+s.dough+'/12'}
}
function act(s,u,a,v,now){
  if(a==='empty')return {text:s.line?'반죽 삽을 눌러 구워 보세요.':'단체 주문으로 구울 수 있어요.'}
  if(a==='batch'&&+v===0&&!s.line)return {text:noGuests}
  const confirming=u.dialog==='leave'
  u.dialog=null
  if(a==='back'){
    if(!s.started&&!u.tab&&!globalThis.window?.bakeryHost)return {close:true,clear:true}
    if(!confirming){
      if(u.tab)u.tab=0
      else u.dialog='leave'
    }
    return {clear:true}
  }
  if(a==='stay')return {clear:true}
  if(a==='leave')return confirming?{close:true,clear:true}:undefined
  if(a==='next'&&s.fair){u.tab=0;return {state:nextCity(s,now),reset:true}}
  if(a==='answer'&&kitchen[Math.floor(+v/2)]){s.answers[Math.floor(+v/2)]=!!(+v%2);return}
  if(a==='hire'&&+v!==s.staff)return
  const start=!s.started
  if(!order(s,a,+v))return {text:'남은 반죽과 빈 칸을 확인해 주세요.'}
  if(a==='recipe')u.tab=0
  if(a==='serve'){
    if(s.combo===8)return {text:'연속 8판! 보너스 별 4개 포함 · 별 +'+s.last[0].stars,big:true,fx:'fanfare'}
    const sold=!s.oven.some(Boolean)&&s.combo>=2
    return {text:(sold?'완판! ':'')+'별 +'+s.last[0].stars+' · 연속 '+s.combo+'판',big:sold,fx:sold?'fanfare':'chime'}
  }
  if(a==='hire')return {text:bakers[s.staff-1]+' 합류 · 제빵단 '+s.staff+'명',big:true,fx:'fanfare'}
  if(a==='repair'&&s.stalls<=48&&s.stalls%2===0)return {text:aprons[s.stalls/2-1]+' 문양을 얻었어요!',big:true,fx:'chime'}
  return {reset:start,top:a==='recipe',text:a==='openFair'?'야시장 개막!':a==='repair'?'가판을 고쳤어요.':a==='batch'?'화덕에 넣었어요.':'좋아요!',big:['openFair','repair'].includes(a),fx:a==='openFair'?'fanfare':'timer'}
}
function step(s,u,count){
  if(!s.started||s.fair)return
  let event
  for(let j=0;j<count;j++){
    const before=s.display
    order(s,'bake')
    if(s.display>before)event={text:'빵이 타서 전시용으로 옮겼어요.',save:true}
    if(s.oven.some(p=>p&&s.age-p.start===6))event={text:'노릇하게 익었어요!',fx:'timer',save:true}
    if(s.oven.some(p=>p&&s.age-p.start===8))event={text:'바삭해요! 2초 안에 꺼내세요.',fx:'timer',save:true}
    if(s.age%90===60)event={text:'야시장 피크 타임 · 단체 네 판! '+(event?.text||''),big:true,fx:'fanfare',save:true}
  }
  return event
}
const port=hostPort()
const game=withSprint({renderer:bakeryRenderer,profile:'kitchen2',host:port.host,pack:'bakery',port,view,act,step,init:releaseKitchen.createKitchen,
 resume(s,u,now){u.dialog=null;releaseKitchen.kitchenReturn(s,now)},validate:validKitchen},dailyOven,'')
const bakeryGame={...game,view(s,u,now){
  const result=game.view(s,u,now)
  const mute=s.options?.mute,light=s.options?.light
  result.prefs=control('mute','',mute?'소리 켜기':'무음으로 전환',icon(mute?30:29))+
    control('light','',light?'밤':'낮',icon(light?23:31))
  if(!result.scene){
    result.scene=sceneModel(s,u)
    result.scene.rush=true
    result.status='<span>'+result.status+'</span>'
    result.html='<div class="rush">'+result.html+note(result.hint)+'</div>'
  }
  return result
}}
function validKitchen(s){
  return !!(s?.pack==='bakery'&&Array.isArray(s.oven)&&s.oven.length===4&&
    Array.isArray(s.book)&&Array.isArray(s.patterns)&&Array.isArray(s.answers)&&Array.isArray(s.last)&&
    [s.anchor,s.city,s.stars,s.loaves,s.staff,s.dough,s.age,s.stalls,s.minute,s.wait,s.line,s.weather,s.served,s.lost,s.display,s.selected,s.combo??0]
      .every(x=>Number.isSafeInteger(x)&&x>=0)&&s.age<Number.MAX_SAFE_INTEGER&&s.city>=1&&s.city<Number.MAX_SAFE_INTEGER&&
    (s.combo??0)<=8&&s.minute<60&&s.wait<=22&&s.line<=4&&s.weather<=2&&s.stalls<=51&&s.staff<=12&&s.dough<=12&&
    recipes[s.selected]?.need<=s.stalls&&s.oven.every(p=>p===null||p&&Number.isSafeInteger(p.start)&&p.start>=0&&p.start<=s.age&&
      s.age-p.start<10&&Number.isInteger(p.recipe)&&recipes[p.recipe]))
}
if(typeof document!=='undefined')boot(bakeryGame)

return {view,act,step,bakeryGame,validKitchen}
})();