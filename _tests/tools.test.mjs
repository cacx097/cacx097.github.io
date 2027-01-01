import {test} from 'node:test'
import assert from 'node:assert/strict'
import {allocate,allocateLines,layout,px} from '../tools/math.js'
import {pay} from '../paycheck/pay.js'
test('급여 고시와 5인 미만',()=>{
 const r=pay({wage:10700,hours:8,days:5,night:4,holiday:0,large:false,attended:true,mode:'hourly',withholding:0,start:'2026-01-01',end:'2027-01-01'})
 assert.deepEqual([r.gross,r.weeklyPay,r.rest,r.stay,r.premiumPay,r.period.amount],[2236300,85600,60,540,0,2568000])
})
test('원 단위 50,000개 견적',()=>{
 for(let n=1;n<=200;n++) for(let j=1;j<=250;j++) {
   const total=j%2 ? j : 999999999999-j*n
   const {rows,drift,vat}=allocate(total,n)
   assert.equal(rows.reduce((a,b)=>a+b.qty,0),n)
   assert.equal(rows.reduce((a,b)=>a+b.qty*b.unit,0),total)
   assert.equal(rows.reduce((a,b)=>a+b.qty*b.tax,0),Math.floor(total/10))
   assert.equal(rows.reduce((a,b)=>a+b.qty*b.add,0),drift)
   for(const r of rows) {
     assert.ok(Math.abs(r.unit-total/n)<1)
     assert.ok(Math.abs(r.tax-r.unit/10)<1)
   }
   assert.equal(vat,Math.floor(total/10))
 }
 assert.equal(allocate(1000000,7).drift,5)
 for(const n of [0,-1,1.2,NaN]) assert.throws(()=>allocate(5,n))
})
test('사업소득은 2027년 지급분 2.2%, 예외와 이전 지급분 3.3%',()=>{
 assert.equal(pay({mode:'business',monthly:1000000}).net,978000)
 assert.equal(pay({mode:'business',monthly:1000000,rate:33}).net,967000)
})
test('수량이 2개 이상인 행도 수량 x 단가로 다시 계산한 세액과 1원 이내',()=>{
 // Grouped rows of the per-item mode drift further: 142,857 x 4 gives 57,144 against 57,142.
 const four=allocate(1000000,7).rows.find(r=>r.qty===4)
 assert.deepEqual([four.unit*4,four.tax*4,Math.floor(four.unit*4/10)],[571428,57144,57142])
 assert.deepEqual(allocateLines(1000000,7).rows,[{qty:1,unit:142858,vat:14286,add:1},{qty:6,unit:142857,vat:85714,add:0}])
 for(let n=1;n<=200;n++) for(let j=1;j<=250;j++) {
   const total=j%2 ? j*37 : 999999999999-j*n
   const {rows,drift,vat}=allocateLines(total,n)
   assert.ok(rows.length<=2 && (drift===0||drift===1))
   assert.equal(rows.reduce((a,b)=>a+b.qty,0),n)
   assert.equal(rows.reduce((a,b)=>a+b.qty*b.unit,0),total)
   assert.equal(rows.reduce((a,b)=>a+b.vat,0),vat)
   assert.equal(vat,Math.floor(total/10))
   assert.equal(rows.reduce((a,b)=>a+b.vat-Math.floor(b.qty*b.unit/10),0),drift)
 }
 for(const n of [0,-1,1.2,NaN]) assert.throws(()=>allocateLines(5,n))
})
test('300 DPI 치수와 인쇄 경계',()=>{
 assert.deepEqual([35,45,50.8,210,297].map(px),[413,531,600,2480,3508])
 for(const [w,h] of [[35,45],[30,40],[50.8,50.8]]) for(const [pw,ph] of [[210,297],[101.6,152.4],[127,177.8]]) {
   for(let scale=80;scale<=120;scale++) {
     const a=layout(w,h,pw,ph,3,5,scale)
     assert.ok(a.left>=5-1e-8 && a.top>=5-1e-8)
     assert.ok(a.left+a.cols*a.width+(a.cols-1)*3<=pw-5+1e-8)
     assert.ok(a.top+a.rows*a.height+(a.rows-1)*3<=ph-5+1e-8)
   }
 }
 assert.equal(layout(35,45,210,297,3,5,100).count,30)
 assert.equal(layout(210,297,101.6,152.4,3,5,100).count,0)
})
