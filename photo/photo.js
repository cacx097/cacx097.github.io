import {layout,px} from '../tools/math.js'
const el=id=>document.getElementById(id)
const sheet=el('paper'), ctx=sheet.getContext('2d')
const css=document.styleSheets[0]
const rule=css.cssRules[css.insertRule('@page { margin: 0; }',css.cssRules.length)]
let photo, version=0, pending=0
function draw() {
  pending=0
  el('print').disabled=el('save').disabled=true
  const [pw,ph]=el('stock').value.split(',').map(Number)
  const [w,h,gap,margin,scale]=['w','h','gap','margin','scale'].map(id=>el(id).valueAsNumber)
  el('scaleLabel').textContent=scale+'%'
  el('sheet').hidden=true
  for(const id of ['size','pixels','count','error']) el(id).textContent=''
  if(document.querySelector('input:invalid')) {
    el('error').textContent='사진 크기, 간격과 여백을 입력 범위에 맞게 조정해 주세요.'
    return
  }
  const {width,height,cols,rows,left,top,count}=layout(w,h,pw,ph,gap,margin,scale)
  el('count').textContent=count+'장 · '+cols+'열 '+rows+'행'
  el('size').textContent=+width.toFixed(2)+' x '+ +height.toFixed(2)+' mm'
  el('pixels').textContent='한 장당 '+px(width)+' x '+px(height)+' px'
  if(!count) {el('error').textContent='용지보다 커요. 여백이나 크기를 줄여 주세요.';return}
  const alerts=[]
  if(scale!==100) alerts.push('선택한 규격과 출력 크기가 달라요.')
  if(photo && (photo.width<px(width)||photo.height<px(height))) alerts.push('원본 해상도가 낮아 인쇄하면 흐릴 수 있어요.')
  el('error').textContent=alerts.join(' ')
  el('sheet').hidden=false
  sheet.width=px(pw)
  sheet.height=px(ph)
  rule.style.size=pw+'mm '+ph+'mm'
  sheet.style.setProperty('--pw',pw+'mm')
  sheet.style.setProperty('--ph',ph+'mm')
  ctx.fillStyle='#fff'
  ctx.fillRect(0,0,sheet.width,sheet.height)
  ctx.strokeStyle='#607876'
  ctx.lineWidth=2
  const thumb=el('preview')
  thumb.height=710
  thumb.width=Math.round(710*pw/ph)
  const preview=thumb.getContext('2d')
  preview.fillStyle='#fff'
  preview.fillRect(0,0,thumb.width,thumb.height)
  preview.scale(thumb.width/pw,thumb.height/ph)
  preview.lineWidth=ph/355
  preview.strokeStyle='#7c9992'
  for(let j=0;j<rows;j++) for(let i=0;i<cols;i++) {
    const x=px(left+i*(width+gap)), y=px(top+j*(height+gap))
    if(photo) {
      const fit=Math.max(width/photo.width,height/photo.height)
      const sw=width/fit, sh=height/fit
      ctx.drawImage(photo,(photo.width-sw)/2,(photo.height-sh)/2,sw,sh,x,y,px(width),px(height))
    } else {
      ctx.strokeRect(x,y,px(width),px(height))
      preview.fillStyle='#e9f3ee'
      preview.fillRect(left+i*(width+gap),top+j*(height+gap),width,height)
      preview.strokeRect(left+i*(width+gap),top+j*(height+gap),width,height)
    }
  }
  if(photo) preview.drawImage(sheet,0,0,pw,ph)
  el('print').disabled=el('save').disabled=false
}
function queue() {
  if(!pending) pending=requestAnimationFrame(draw)
}
document.addEventListener('input',e=>{
  if(e.target.id==='file') return
  if(e.target.id==='preset' && e.target.value!=='custom')
    [el('w').value,el('h').value]=e.target.value.split(',')
  if(['w','h'].includes(e.target.id)) el('preset').value='custom'
  queue()
})
el('reset').onclick=()=>{el('scale').value=100;draw()}
el('file').onchange=async e=>{
  const id=++version
  photo?.close()
  photo=null
  draw()
  const file=e.target.files[0]
  el('fileStatus').textContent='선택한 사진이 없어요.'
  if(!file) return
  try {
    if(!['image/png','image/jpeg','image/webp'].includes(file.type)) throw Error()
    const next=await createImageBitmap(file)
    if(version!==id) {next.close();return}
    photo=next
    el('fileStatus').textContent='원본 '+photo.width+' x '+photo.height+' px · 중앙 맞춤'
    draw()
  } catch {if(version===id) el('fileStatus').textContent='사진을 읽을 수 없어요. 다른 JPG, PNG, WebP 파일을 선택해 주세요.'}
}
el('print').onclick=()=>{draw();if(!el('print').disabled)window.print()}

// Browsers encode canvas images at 96 DPI. Replace pHYs with 11,811 pixels per metre.
async function printPNG(blob) {
  const data=new Uint8Array(await blob.arrayBuffer())
  const view=new DataView(data.buffer)
  const phys=new Uint8Array(21), meta=new DataView(phys.buffer)
  meta.setUint32(0,9)
  meta.setUint32(4,0x70485973)
  meta.setUint32(8,11811)
  meta.setUint32(12,11811)
  phys[16]=1
  let crc=0xffffffff
  for(const byte of phys.subarray(4,17)) {
    crc^=byte
    for(let i=0;i<8;i++) crc=(crc>>>1)^((crc&1)?0xedb88320:0)
  }
  meta.setUint32(17,~crc)
  const chunks=[data.slice(0,33),phys]
  for(let i=33;i<data.length;) {
    const end=i+12+view.getUint32(i)
    if(view.getUint32(i+4)!==0x70485973) chunks.push(data.slice(i,end))
    i=end
  }
  return new Blob(chunks,{type:'image/png'})
}
el('save').onclick=()=>{
  draw()
  if(el('save').disabled) return
  sheet.toBlob(async blob=>{
    const link=document.createElement('a')
    link.href=URL.createObjectURL(await printPNG(blob))
    link.download='photo-300dpi.png'
    link.click()
    setTimeout(()=>URL.revokeObjectURL(link.href),60000)
  })
}
draw()
