"use strict";
const mod0=(()=>{
const companies = [{"id":"I1","name":"모래우편칩","product":"배송 단말","sector":"IT","i":0,"price":1000},
{"id":"I2","name":"이슬선로","product":"망 증설","sector":"IT","i":0,"price":1500},
{"id":"I3","name":"주머니구름칸","product":"저장소","sector":"IT","i":0,"price":2000},
{"id":"I4","name":"매듭별회로","product":"납기","sector":"IT","i":0,"price":2500},
{"id":"I5","name":"굴뚝신호소","product":"장애 복구","sector":"IT","i":0,"price":3000},
{"id":"I6","name":"파도접점","product":"시제품","sector":"IT","i":0,"price":3500},
{"id":"A1","name":"잉크눈연산","product":"문서 판독","sector":"AI","i":1,"price":1000},
{"id":"A2","name":"고깔번역소","product":"사전 계약","sector":"AI","i":1,"price":1500},
{"id":"A3","name":"솜씨벌모형","product":"경량화","sector":"AI","i":1,"price":2000},
{"id":"A4","name":"메아리부리","product":"시연","sector":"AI","i":1,"price":2500},
{"id":"A5","name":"버섯눈검사","product":"오탐 개선","sector":"AI","i":1,"price":3000},
{"id":"A6","name":"밤참추론실","product":"전력 실험","sector":"AI","i":1,"price":3500},
{"id":"S1","name":"달그늘궤도","product":"관측","sector":"우주","i":2,"price":1000},
{"id":"S2","name":"우표혜성선","product":"부품","sector":"우주","i":2,"price":1500},
{"id":"S3","name":"은하쌀창고","product":"보급","sector":"우주","i":2,"price":2000},
{"id":"S4","name":"종이별발사대","product":"연기","sector":"우주","i":2,"price":2500},
{"id":"S5","name":"초승정비창","product":"수리","sector":"우주","i":2,"price":3000},
{"id":"S6","name":"오로라낙하산","product":"시험","sector":"우주","i":2,"price":3500},
{"id":"F1","name":"두칸별빵","product":"오븐","sector":"푸드","i":3,"price":1000},
{"id":"F2","name":"조약돌면방","product":"곡물","sector":"푸드","i":3,"price":1500},
{"id":"F3","name":"접시달소풍","product":"주문","sector":"푸드","i":3,"price":2000},
{"id":"F4","name":"솜별발효소","product":"대기열","sector":"푸드","i":3,"price":2500},
{"id":"F5","name":"뿌리빗장독","product":"재개","sector":"푸드","i":3,"price":3000},
{"id":"F6","name":"토닥콩냉장","product":"포장","sector":"푸드","i":3,"price":3500},
{"id":"B1","name":"풀잎시계랩","product":"관찰","sector":"바이오","i":4,"price":1000},
{"id":"B2","name":"씨눈유리방","product":"용기","sector":"바이오","i":4,"price":1500},
{"id":"B3","name":"무늬꽃배양","product":"수율","sector":"바이오","i":4,"price":2000},
{"id":"B4","name":"달팽이빛판","product":"전시","sector":"바이오","i":4,"price":2500},
{"id":"B5","name":"나비숨여과","product":"교체","sector":"바이오","i":4,"price":3000},
{"id":"B6","name":"연못색소실","product":"표본","sector":"바이오","i":4,"price":3500},
{"id":"E1","name":"바람솔기전력","product":"발전","sector":"에너지","i":5,"price":1000},
{"id":"E2","name":"볕모금판","product":"자재","sector":"에너지","i":5,"price":1500},
{"id":"E3","name":"파도골축전","product":"증설","sector":"에너지","i":5,"price":2000},
{"id":"E4","name":"번개주전자","product":"수요","sector":"에너지","i":5,"price":2500},
{"id":"E5","name":"온돌별회수","product":"정비","sector":"에너지","i":5,"price":3000},
{"id":"E6","name":"구름날개터빈","product":"시운전","sector":"에너지","i":5,"price":3500}]
const crew = [["카페 알바 모카","컵받침","첫 급여 전표를 자동 정리하고 모의 시장을 열어요."],
["데이터 크롤러 솔","실타래","관련 소식 두 줄을 모으고 해설 B를 열어요."],
["차트 분석가 점","삼각자","캔들에 사건 발생 시각을 표시해요."],
["공모주 비서 접이","접힌 모자","비례 신청과 미확인 소문을 구분해 펼쳐요."],
["회계 담당 콩","주판","예상 비용과 실현 비용을 대조해요."],
["위험 관리자 둥지","방패 클립","한 기업에 몰린 비중을 강조해요."],
["퀀트봇 칸","태엽","하락 대응 연습과 담보표를 열어요."],
["기록 기자 픽","활자","신문에서 사건 전후 두 칸을 겹쳐 봐요."],
["VC 심사역 밤","확대경","인수 후보의 생산 병목을 보여 줘요."],
["운영 이사 베틀","실감개","사옥 모형에 고칠 부분을 표시해요."],
["공시 편집장 밀","활판","새 회사 소개와 배정 초안을 준비해요."],
["IB 대표 날개","종이깃","51% 인수 계약과 재상장 서명대를 열어요."]]
const titles = [["L01","첫 배달부","연습 정산"],
["L02","반쪽 전표","첫 한 주 매도"],
["L03","잉크가 마를 때","첫 관망 정산"],
["L04","작은 봉투","일반 균등 첫 배정"],
["L05","큰 수레","비례 첫 배정"],
["L06","정정판 기자","소문 정정 확인"],
["L07","겹쳐 읽는 눈","두 사건 기여 비교"],
["L08","세 칸 서랍","세 부문 동시 보유"],
["L09","아침 활자","복귀 신문 열람"],
["L10","열두 식구","전원 고용"],
["L11","쉰한 번째 열쇠","첫 인수"],
["L12","발행인의 손","재상장 완료"],
["L13","두 번째 둥지","첫 환생"],
["L14","유리 진열장","6개 기업 기록"],
["L15","여섯 거리","모든 부문 관찰"],
["L16","활자 수집가","36개 기업 기록"],
["L17","자정 배달","일일전 첫 완주"],
["L18","닷새치 신문","서로 다른 날 5회 완주"],
["L19","오래된 활판","서로 다른 날 30회 완주"],
["L20","모서리 책갈피","용어 10개 수집"],
["L21","개미 사서","용어 50개 수집"],
["L22","다시 읽은 한 줄","오답 복습 성공"],
["L23","네 계절 관찰자","네 시황 모두 복기"],
["L24","두 가지 판본","두 발행 방식 모두 기록"]]
const cards = [["Q01","P","기업공개","기업이 주식을 공개적으로 모집하거나 매출해요.","신주와 기존 주식의 비율을 구분해요.","공모한 돈은 늘 전부 회사에 들어가요.",false],
["Q02","P","공모가","공모하는 주식 한 주의 가격이에요.","희망 공모가 밴드는 제시한 가격 범위예요. 확정 가격과 첫 거래 가격을 따로 봐요.","첫 거래 가격은 공모가와 같아야 해요.",false],
["Q03","P","수요예측","기관이 희망 가격과 수량 등을 제시해요.","가격대별 수요와 확약을 함께 볼 수 있어요.","주문 수량도 수요예측 정보에 들어가요.",true],
["Q04","P","경쟁률","신청 수량을 배정 대상 수량으로 나눠요.","기관과 일반 청약의 분모가 달라요.","100주에 500주를 신청하면 5대 1이에요.",true],
["Q05","P","균등배정","조건을 채운 사람끼리 물량을 나누는 방식이에요.","물량보다 사람이 많으면 못 받을 수도 있어요.","최소 수량만 신청해도 반드시 받아요.",false],
["Q06","P","비례배정","신청 규모에 비례해 몫을 나눠요.","실제 단수 처리 규칙은 공고마다 확인해요.","비례 경쟁률이 10대 1이면 100주 신청의 단순 몫은 10주예요.",true],
["Q07","P","청약증거금","신청 금액에 약정한 비율을 곱해요.","50%는 이 문제에서 정한 조건이에요.","한 주 1천 원에 10주를 신청하고 비율이 50%면 5천 원이에요.",true],
["Q08","P","추가 납입","배정 대금이 맡긴 돈보다 크면 차이가 생겨요.","실제 납부 기한과 방법은 공고에 있어요.","대금 8천 원에 맡긴 돈 5천 원이면 차이는 3천 원이에요.",true],
["Q09","P","환불금","맡긴 돈에서 납입액 등을 빼고 돌려받아요.","수수료는 따로 확인해요.","비용이 없고 1만 원을 맡겨 7천 원을 쓰면 3천 원이 남아요.",true],
["Q10","P","의무보유확약","기관이 일정 기간 팔지 않겠다고 약속해요.","신청 물량 중 확약 비율과 배정 물량 중 확약 비율은 분모가 달라요. 기간도 확인해요.","확약은 영원히 팔지 않는다는 뜻이에요.",false],
["Q11","P","신주모집","회사가 새 주식을 발행해 자금을 받아요.","발행 전후 주식 수가 달라져요.","새 주식 10주를 발행하면 전체 주식 수가 늘어요.",true],
["Q12","P","구주매출","기존 주주가 가진 주식을 공모로 팔아요.","그 몫의 대금은 매도 주주에게 가요.","구주매출만으로 회사에 새 자금이 들어와요.",false],
["Q13","P","유통가능물량","해당 시점에 거래할 수 있는 물량이에요.","당장 다 팔린다는 뜻은 아니에요.","팔 수 있는 수량과 실제 매도 수량은 달라도 돼요.",true],
["Q14","P","보호예수","일정 기간 주식을 처분하지 못하도록 묶어 둬요.","풀리는 날짜와 수량을 함께 봐요.","풀리는 날에는 전량이 자동으로 팔려요.",false],
["Q15","K","시초가","그날 처음 거래가 성립한 가격이에요.","전날 종가와 다를 수 있어요.","시초가는 그날의 마지막 거래 가격이에요.",false],
["Q16","K","공모가 대비 가격","거래 가격을 공모가로 나눈 비율이에요.","원래 값까지 포함하는 비율이에요.","공모가의 400%는 공모가보다 300% 오른 값이에요.",true],
["Q17","V","주당순이익 EPS","보통주에 해당하는 이익을 주식 수로 나눠요.","기간 중 가중평균 주식 수를 확인해요.","이익 100원에 가중평균 10주면 주당 10원이에요.",true],
["Q18","V","주가수익비율 PER","주가를 주당순이익으로 나눠요.","주당순이익이 0이면 계산할 수 없고 적자 기업은 배수 비교에 주의해요.","주가 2천 원에 주당순이익 200원이면 10배예요.",true],
["Q19","V","주당순자산 BPS","주식 한 주에 해당하는 순자산이에요.","어느 시점의 자본과 주식 수인지 확인해요.","순자산 500원에 대상 주식 5주면 주당 100원이에요.",true],
["Q20","V","주가순자산비율 PBR","주가를 주당순자산으로 나눠요.","주가 3천 원에 주당순자산 2천 원이면 1.5배예요. 매각 가격은 달라질 수 있어요.","PBR이 1배면 손실이 생기지 않아요.",false],
["Q21","V","자기자본이익률 ROE","순이익을 같은 기간 평균 자기자본으로 나눈 뒤 100을 곱해 백분율로 표시해요.","같은 기간과 지분 기준을 써요.","순이익 5원에 평균 자기자본 100원이면 5%예요.",true],
["Q22","F","매출","상품이나 서비스를 팔아 올린 금액이에요.","남는 돈을 알려면 비용도 봐야 해요.","다른 조건이 같고 매출이 5원, 비용이 8원 늘면 순이익이 커져요.",false],
["Q23","F","영업이익","주된 영업에서 번 이익이에요.","매출원가와 판매관리비를 구분해요.","매출 90원에서 원가 50원과 판관비 30원만 빼면 10원이에요.",true],
["Q24","F","영업이익률","영업이익이 매출에서 차지하는 비율이에요.","같은 매출로 얼마나 남겼는지 보여 줘요.","매출 200원에 영업이익 10원이면 5%예요.",true],
["Q25","F","순이익","수익에서 비용과 세금 등을 반영한 결과예요.","현금이 들어온 시점과 다를 수 있어요.","순이익과 현금 증가액은 항상 같아요.",false],
["Q26","F","자본","자산에서 부채를 뺀 몫이에요.","부채까지 모두 내 몫으로 세지 않아요.","자산 80원과 부채 60원이면 자본은 20원이에요.",true],
["Q27","F","부채비율","여기서는 부채를 자기자본으로 나눠요.","분모가 0이면 비율을 계산할 수 없어요.","부채 50원과 자본 100원이면 50%예요.",true],
["Q28","F","영업현금흐름","영업으로 들어오고 나간 현금의 차이예요.","외상 매출은 현금이 늦게 들어올 수 있어요.","외상으로 팔면 현금도 늘 같은 날 들어와요.",false],
["Q29","D","공시","기업이 중요한 내용을 공식적으로 알려요.","제출 시점과 적용일을 구분해요.","발표한 날과 효력이 생기는 날은 다를 수 있어요.",true],
["Q30","D","정정공시","이미 낸 공시를 고치거나 보완해요.","바뀐 숫자와 정정 사유를 확인해요.","정정이 있어도 첫 숫자만 보면 충분해요.",false],
["Q31","D","사업보고서","한 사업연도의 사업과 재무 내역을 담아요.","실적이 어느 기간에 속하는지 봐요.","사업보고서에 적힌 과거 실적은 미래 실적을 보장해요.",false],
["Q32","D","투자설명서","공모 조건과 위험 등을 설명한 문서예요.","청약 일정과 자금 사용처도 확인해요.","공모 일정을 확인할 때 쓰는 자료예요.",true],
["Q33","D","유상증자","새 주식을 내고 대가를 받아요.","증자 후 총 20주 중 한 주는 5%예요.","10주 중 1주를 갖고 있는데 총 20주가 되면 그대로 10%예요.",false],
["Q34","D","희석","전체 주식이 늘어 기존 몫의 비율이 낮아져요.","보유 수량과 비율을 따로 확인해요.","보유 수량이 같아도 지분율이 줄 수 있어요.",true],
["Q35","D","전환사채 CB","정해진 조건에서 주식으로 바꿀 수 있는 채권이에요.","전환 가능 시기와 가격을 확인해요.","발행과 동시에 전부 주식이 돼요.",false],
["Q36","D","전환가액","주식으로 바꿀 때 기준이 되는 가격이에요.","가격 조정 조건에 따라 주식 수가 달라져요.","단순 계산으로 1만 원을 주당 2천 원에 바꾸면 5주예요.",true],
["Q37","D","오버행","앞으로 나올 수 있는 매도 물량의 부담이에요.","가능한 수량과 실제 매도는 달라요.","잠재 물량이 있으면 이미 전부 팔린 상태예요.",false],
["Q38","R","평균 매입 단가","총 매입 비용을 산 수량으로 나눠요.","가격마다 산 수량을 반영해요.","100원 한 주와 70원 두 주의 평균은 80원이에요.",true],
["Q39","R","추가 매수","같은 회사의 주식을 더 사는 일이에요.","분할매수는 계획한 금액을 나눠 사는 방법이에요. 남은 예산과 누적 비용을 함께 봐요.","더 싸게 사서 평단이 낮아지면 넣은 돈도 줄어요.",false],
["Q40","R","현금 비중","전체 순자산 중 바로 쓸 수 있는 돈의 비율이에요.","묶인 증거금과 구분해요.","순자산 500원 중 현금 100원이면 20%예요.",true],
["Q41","R","분산","서로 다른 대상에 나눠 담아요.","같은 이유로 함께 움직일 수도 있어요.","여러 곳에 나누면 손실 가능성이 사라져요.",false],
["Q42","R","집중도","특정 회사나 부문에 몰린 정도예요.","이름이 달라도 부문은 같을 수 있어요.","한 부문의 세 회사를 사면 세 부문에 나눈 셈이에요.",false],
["Q43","R","평가손익","마지막 거래 가격으로 계산한 보유분의 차액이에요.","팔기 전까지 값이 바뀔 수 있어요.","평가이익은 팔기 전에 줄어들 수 있어요.",true],
["Q44","R","실현손익","처분한 수량에서 확정된 손익이에요.","손절은 손실을 감수하고 매도하는 일이에요. 매수와 매도에 든 비용도 빼요.","100원에 사서 110원에 팔고 총비용 3원이면 7원이 남아요.",true],
["Q45","R","수익률","원금 대비 늘거나 줄어든 비율이에요.","100원이 20% 내리면 80원이에요. 거기서 20% 오르면 96원이에요.","20% 하락 뒤 20% 오르면 원래 값이에요.",false],
["Q46","R","낙폭","이전 고점에서 내려온 정도예요.","비교할 때는 고점을 분모로 써요.","200원에서 150원이 되면 고점 대비 25% 내렸어요.",true],
["Q47","R","변동성","값이 움직이는 폭의 흔들림을 나타내요.","방향과 변동 폭은 다른 정보예요.","변동성이 높으면 늘 오른다는 뜻이에요.",false],
["Q48","R","복리","이전 기간에 붙은 이익에도 다음 이익이 붙어요.","수익을 다시 넣고 매번 같은 비율로 늘면 원금에 (1 + 기간 수익률)을 기간 수만큼 곱해요.","100원이 두 번 연속 10%씩 늘면 121원이에요.",true],
["Q49","M","기준금리","중앙은행의 통화정책 기준이 되는 금리예요.","시장금리에 미치는 영향에는 시차가 있어요.","모든 대출 금리가 같은 날 똑같이 움직여요.",false],
["Q50","M","인플레이션","전반적인 물가가 지속해서 올라요.","한 상품의 가격과 구분해요.","같은 돈으로 살 수 있는 양이 줄 수 있어요.",true],
["Q51","M","실질금리","물가 변화를 반영한 금리예요.","낮은 비율에서는 명목금리에서 물가상승률을 빼 근사해요.","명목 4%와 물가상승률 3%면 실질은 약 1%예요.",true],
["Q52","M","환율","두 통화를 바꾸는 비율이에요.","어느 통화 한 단위가 기준인지 봐요.","달러당 1천 원에서 1천1백 원이 되면 같은 달러를 사는 데 원화가 덜 들어요.",false],
["Q53","M","환차손익","바꾸는 비율이 달라져 생긴 차액이에요.","자산 자체의 가격 변화와 구분해요.","달러 가격이 그대로여도 원화로 본 값은 변할 수 있어요.",true],
["Q54","M","퍼센트포인트","두 백분율의 차이를 나타내요.","증가율과 구분해요.","금리 2%에서 3%는 1%포인트 상승이에요.",true],
["Q55","B","추격 매수","가격이 빠르게 오른 뒤 따라 산 행동이에요.","상승을 본 시각과 주문 시각을 비교해요.","급등 뒤 한 번 샀다면 동기가 불안이었다고 확정할 수 있어요.",false],
["Q56","B","손실회피","같은 크기의 손실을 이익보다 더 크게 느끼는 경향이에요.","기록에는 행동만 남고 이유는 남지 않아요.","물타기를 한 번 하면 손실회피로 확정돼요.",false],
["Q57","B","확증편향","이미 믿는 쪽의 정보만 더 받아들이는 경향이에요.","반대 자료를 빠뜨렸는지 살펴봐요.","같은 소문의 반복이 독립된 증거를 뜻하지는 않아요.",true],
["Q58","T","해외주식 양도소득 기본공제","이 연습에서는 한 사람의 과세 대상 양도소득을 합쳐 연 250만 원을 한 번 공제한다고 가정해요.","해당 연도와 거주자 요건, 과세 범위를 확인해요.","증권계좌를 두 개 쓰면 공제도 두 배가 돼요.",false],
["Q59","T","손익통산","허용된 범위에서 이익과 손실을 합쳐요.","이 문제에서는 과세 대상 밖의 손실은 빼지 않아요.","통산 가능한 이익 400만 원과 손실 100만 원이면 공제 전 300만 원이에요.",true],
["Q60","J","개인종합자산관리계좌 ISA","요건을 갖추면 일부 소득에 세제 혜택이 있는 계좌예요.","가입 조건과 대상 소득, 적용 한도를 확인해요.","어떤 소득이든 전액 비과세예요.",false]]
const sources = {"P":[["금융위 균등배정","https://www.fsc.go.kr/no010101/76078"],
["기관 수요예측","https://www.fsc.go.kr/no010101/79873?curPage=5&srchBeginDt=&srchCtgry=&srchEndDt=&srchKey=&srchText="],
["거래소 상장 안내","https://kind.krx.co.kr/external/dst/guidebook/2024_KRX_guidebook.pdf#page=34"]],"K":[["거래소 신규 상장일 거래","https://regulation.krx.co.kr/contents/RGL/03/03020203/RGL03020203.jsp"]],"V":[["한국거래소 투자지표 산출","https://kind.krx.co.kr/external/dst/guidebook/Investment_Indicators_KOR.pdf#page=1"]],"F":[["재무제표 읽기","https://www.investor.gov/introduction-investing/getting-started/researching-investments/how-read-10-k"]],"D":[["전자공시","https://dart.fss.or.kr/"],
["금융위 전환사채와 희석","https://fsc.go.kr/po010105/78478"]],"R":[["투자자 교육 자료의 분산 설명","https://www.investor.gov/introduction-investing/getting-started/asset-allocation?view=full"]],"M":[["금리","https://www.bok.or.kr/portal/bbs/B0000369/view.do?menuNo=201303&nttId=10081805"],
["통화정책 파급","https://www.bok.or.kr/portal/main/contents.do?menuNo=200289"],
["환율","https://www.bok.or.kr/portal/bbs/B0000273/view.do?menuNo=700805&nttId=10056517"]],"B":[["FINRA 군중 추종 설명","https://syndication.finra.org/content/following-crowd-investing-and-social-media"],
["CFA Institute 행동 편향 해설","https://blogs.cfainstitute.org/blog/2012/08/07/investing-roadblocks-how-to-spot-and-avoid-them/"]],"T":[["국세청 양도소득 계산","https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=8800&mi=12274"]],"J":[["조세특례제한법 제91조의18","https://www.law.go.kr/lsLinkCommonInfo.do?lsJoLnkSeq=1021859593"]]}

return {companies,crew,titles,cards,sources}
})();
const mod1=(()=>{
const M=10n**28n-1n
const MAX_PRICE=1000000000n
const ceilDiv=(a,b)=>(a+b-1n)/b
function amount(v,limit=M) {
  if ((typeof v!=='string' && typeof v!=='bigint') || !/^(0|[1-9]\d{0,27})$/.test(v) || BigInt(v)>limit) throw RangeError('amount')
  return BigInt(v)
}
function formatWon(value,en=false) {
  let x=BigInt(value), sign=x<0?'−':''
  if(x<0) x=-x
  if(en) {
    const units=['','K','M','B','T','Qa','Qi','Sx','Sp','Oc']
    let scale=1n,i=0
    while(x>=scale*1000n&&i<units.length-1){scale*=1000n;i++}
    let a=x*100n/scale
    return (x*100n%scale?'~':'')+sign+(a/100n).toLocaleString('en-US')+('.'+String(a%100n).padStart(2,'0')).replace(/0+$/,'').replace(/\.$/,'')+units[i]
  }
  const groups=[],suffix=['','만','억','조','경','해','자']
  do {groups.push(x%10000n);x/=10000n} while(x)
  const hi=groups.length-1
  return (groups.slice(0,-2).some(Boolean)?'약 ':'')+sign+groups.map((v,i)=>v||!hi?v.toLocaleString('en-US')+suffix[i]:'').slice(-2).reverse().filter(Boolean).join(' ')+'원'
}
// Short HUD only. Quotes and settlements always use the unrounded ledger.
function compact(value,en=false) {
  const x=value<0n?-value:value,sign=value<0n?'−':''
  const units=en?['','K','M','B','T','Qa','Qi','Sx','Sp','Oc']:['','만','억','조','경','해','자']
  const base=en?1000n:10000n
  let i=0,u=1n
  while(i<units.length-1&&x>=u*base){u*=base;i++}
  const tenth=x*10n/u
  return (x*10n%u?'~':'')+sign+String(tenth/10n)+(tenth%10n?'.'+tenth%10n:'')+units[i]+(en?'':'원')
}
function unlock(s,id){
  if(!s.daily&&!s.meta.titles.includes(id)) s.meta.titles.push(id)
}
const cost=n=>8000n<<BigInt(n)
const base=n=>20n+40n*((1n<<BigInt(n))-1n)
const bonus=s=>2*[10,30,50].filter(x=>s.study.terms.length>=x).length
const rate=s=>s.daily||s.age<12?0n:base(s.crew)*BigInt(100+bonus(s))/100n
const fee=(gross,bp=20)=>ceilDiv(gross*BigInt(bp),10000n)
const weight=(a,b)=>b>0n?Number(a*10000n/b):0
function net(s,reserve=false) {
  let total=s.cash+s.escrow+s.book
  for(const p of Object.values(s.positions)) {
    total+=p.short?p.lock+p.proceeds-(reserve?0n:p.qty*p.price):p.qty*(reserve?MAX_PRICE:p.price)
  }
  return total
}
function applyJournal(s,delta) {
  if(typeof delta!=='bigint'||s.cash+delta<0n||s.cash+delta>M) throw RangeError('ledger')
  s.cash+=delta
}
function reserved(s){
  return s.pending?.max?s.pending.max*(MAX_PRICE-s.offer.P):0n
}
function credit(s,x) {
  amount(x)
  const room=M-net(s,true)-reserved(s),paid=x>room?room:x
  if(paid<0n) throw RangeError('capacity')
  applyJournal(s,paid)
  s.excluded+=x-paid
  return paid
}
function hire(s,n=s.crew) {
  if(s.daily||n!==s.crew||n>=12||s.age<12||s.cash<cost(n)) return false
  applyJournal(s,-cost(n))
  if(++s.crew===12) unlock(s,10)
  return true
}
function practice(s,expected) {
  if(s.daily||s.age>=12) return false
  if(s.age<0){s.age=0;s.paper={left:2,early:false,total:0n};return true}
  const p=s.paper,price=s.age>=8?2600n:2000n
  if(expected!==price||!p.left||s.age<5||(price===2000n&&p.early)) return false
  const q=price===2000n?1:p.left
  p.early ||= price===2000n
  p.left-=q
  p.total+=BigInt(q)*price
  applyJournal(s,BigInt(q)*price)
  return true
}
function salary(s) {
  if(s.daily||s.age<0||s.quiz) return
  if(s.age===11) {
    practice(s,2600n)
    unlock(s,1);unlock(s,s.paper.early?2:3)
    s.paper.gap=600n
    s.meta.seen[18]=true
    s.meta.stamp=true
  }
  if(s.age++>=12){
    const working=s.held||s.toggle||s.tap
    credit(s,rate(s)+(working?5n:0n))
    // Two finite, free route milestones. Taps and hold share the same second.
    if(working){
      s.deliveries=Math.min(s.crew?90:30,(s.deliveries||0)+1)
      if(s.deliveries===30&&!s.route1){s.route1=true;credit(s,1200n)}
      if(s.deliveries===90&&!s.route2){s.route2=true;credit(s,3000n)}
    }
  }
  s.tap=false
}
function offline(s,now) {
  s.held=s.tap=s.toggle=false
  if(!Number.isSafeInteger(now)||now<s.anchor||s.daily) return 0n
  const elapsed=Math.floor((now-s.anchor)/1000)
  const seconds=s.interruption||s.quiz||s.challenge?0:Math.min(43200,elapsed)
  const per=rate(s),level=s.meta.skills[4]
  const paid=credit(s,BigInt(seconds)*per*BigInt(100+10*level)/100n)
  if(elapsed&&per) {
    if(s.paperNews)s.lastPaper=s.paperNews
    s.paperNews={elapsed,seconds,per,level,paid,pending:!!s.pending,excluded:s.interruption||null}
  }
  s.anchor=now;s.interruption=null
  return paid
}
function quote(s,id,kind,input) {
  let qty
  try {qty=amount(input,1000000n)}catch{return null}
  const p=s.positions[id], bar=s.prices[id]
  if(!qty||!bar||s.control===id||s.offer?.id===id&&s.phase<60||s.quiz||s.finished) return null
  const price=bar.price,gross=qty*price,bp=20-s.meta.skills[3]*5
  const normal=fee(gross,bp),charge=s.study.feePass?0n:normal
  let lock=0n,basis=0n,delta,realized=null,next
  if(kind==='buy') {
    if(p?.short||qty+(p?.qty||0n)>1000000n) return null
    delta=-gross-charge
    next={qty:qty+(p?.qty||0n),price,cost:(p?.cost||0n)-delta}
  } else if(kind==='sell') {
    if(!p||p.short||p.qty<qty) return null
    basis=p.cost*qty/p.qty
    delta=gross-charge;realized=delta-basis
    if(p.qty>qty) next={...p,qty:p.qty-qty,cost:p.cost-basis}
  } else if(kind==='short') {
    if(p||s.crew<7||s.phase>=90||bar.listed===s.k||qty>10n) return null
    lock=qty*(bar.upper-price)+fee(qty*bar.upper)
    delta=-lock-charge
    next={short:true,qty,price,lock,proceeds:gross,entry:charge}
  } else if(kind==='cover') {
    if(!p?.short||qty!==p.qty) return null
    delta=p.lock+p.proceeds-gross-charge
    realized=delta-p.lock-p.entry
  } else return null
  if(s.cash+delta<0n) return null
  const positions={...s.positions}
  if(next) positions[id]=next
  else delete positions[id]
  if(net({...s,cash:s.cash+delta,positions},true)+reserved(s)>M) return null
  return {id,kind,qty,price,charge,normal,basis,realized,delta,lock,next,version:s.version,cash:s.cash,seq:s.seq+1,held:p?.qty||0n}
}

return {M,MAX_PRICE,ceilDiv,amount,formatWon,compact,unlock,cost,base,bonus,rate,fee,weight,net,applyJournal,reserved,credit,hire,practice,salary,offline,quote}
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
// Parallel text for Q01..Q57, X01..X03. Truth values come from the shared catalog.
const english = `IPO|Shares are publicly offered.|Check how many are new shares.|All proceeds always go to the company.
Offer price|The price per share in the offer.|The proposed price range, final offer and first trade can differ.|The first trade must match it.
Book building|Institutions indicate price and volume.|Compare demand with commitments.|Quantity is part of a bid.
Demand ratio|Divide requested units by available units.|Check which pool is counted.|500 units requested for 100 available gives 5 to 1.
Equal pool|Eligible applicants share a pool.|There may be fewer shares than people.|The minimum request guarantees a share.
Proportional pool|Larger requests get a larger raw share.|Check rounding rules.|At 10 to 1 the raw share of 100 is 10.
Deposit|Multiply the order by a deposit rate.|Here the rate is 50%.|Ten at 1,000 require 5,000 up front.
Balance due|Compare cost with the deposit.|Check when the rest is due.|8,000 less 5,000 leaves 3,000 due.
Refund|Unused deposits come back.|Account for fees separately.|With no fees, spending 7,000 of 10,000 returns 3,000.
Lockup pledge|Holders agree to wait before selling.|Compare the pledged share of bids with the pledged share of allocations and check the duration.|The wait lasts forever.
New issue|New shares raise funds.|Compare share counts.|Issuing ten new shares raises the count.
Secondary sale|Existing holders sell their shares.|The sellers receive those proceeds.|This alone raises new funds for the company.
Float|Shares available for trading.|Some holders may wait.|Actual sales can be lower.
Restriction|Some shares stay locked.|Check dates and quantities.|All unlocked shares sell automatically.
Open|First trade of the day.|Compare with the previous close.|It means the last trade.
Price multiple|Divide the price by the offer price.|The starting amount counts too.|400% of the offer is a 300% gain.
EPS|Earnings per common share.|Use a weighted average count.|100 over ten shares gives ten.
P/E|Divide price by EPS.|Zero EPS makes this undefined. Losses complicate comparisons.|2,000 divided by 200 is 10.
Book value per share|Equity per share.|Check the reporting date.|500 over five gives 100.
P/B|Price divided by book value per share.|3,000 divided by 2,000 is 1.5. Resale values can differ.|A ratio of one prevents losses.
ROE|Divide net income by average equity and multiply by 100 for a percentage.|Match periods and ownership.|Five on 100 gives 5%.
Revenue|Sales of goods or services.|Costs also affect earnings.|Sales up five and costs up eight alone raise profit.
Operating income|Income from operations.|Separate production and selling costs.|90 less 50 and 30 leaves ten.
Operating margin|Operating income divided by revenue.|Compare like periods.|Ten on 200 is 5%.
Net income|Earnings after expenses and tax.|Cash can arrive later.|Net income always equals cash growth.
Equity|Assets less liabilities.|Account for obligations.|80 less 60 gives 20.
Debt ratio|Here liabilities are divided by equity.|A zero denominator is undefined.|50 over 100 gives 50%.
Operating cash flow|Cash from operations.|Credit sales may settle later.|Credit sales always bring cash that day.
Disclosure|An official company notice.|Compare filing and effective dates.|These dates can differ.
Correction|An earlier filing is amended.|Check what changed and why.|Only the first number matters.
Annual report|One reporting year of activity.|Check the period.|Past results guarantee future results.
Prospectus|Describes terms and risks.|Look for timing and use of funds.|It can include the offer schedule.
Equity raise|New shares are sold for funds.|One of twenty is 5%.|One share out of twenty is 10%.
Dilution|More shares can reduce your fraction.|Compare counts before and after.|Your fraction can fall with the same holding.
Convertible bond|A bond with conversion terms.|Check the timing and price.|All convert immediately.
Conversion price|A reference price for conversion.|Adjustments affect counts.|10,000 at 2,000 gives five.
Overhang|Potential future selling pressure.|Separate possible and actual sales.|All potential sales have happened.
Average cost|Divide total cost by units.|Weight by quantity.|One at 100 and two at 70 average 80.
Adding|Buying more of the same holding.|Buying in stages splits a budget. Track cumulative cost and funds left.|A lower average means less total money spent.
Cash share|Free cash divided by net assets.|Exclude reserved funds.|100 of 500 is 20%.
Diversification|Spread exposure across groups.|Groups can fall together.|A split removes all risk.
Concentration|Exposure to a single group.|Different names may share a sector.|Three firms in one sector span three sectors.
Unrealized result|Mark holdings at the last price.|Values change until sale.|A paper gain can shrink.
Realized result|Result on units sold.|Cutting a loss means selling at a loss. Include costs on both sides.|Buying at 100 and selling at 110 with three in fees leaves seven.
Return|Change relative to the initial value.|100 falls to 80. A 20% rise then takes 80 to 96.|A 20% fall then a 20% rise restores the start.
Drawdown|Decline from a peak.|Use the peak as base.|200 down to 150 is a 25% decline.
Volatility|Size of fluctuations.|Direction is separate.|High volatility always means a rise.
Compounding|Earnings on earlier earnings.|With reinvestment, multiply by one plus the constant rate each period.|100 growing twice by 10% reaches 121.
Policy rate|A central bank reference rate.|Effects can take time.|All borrowing rates change equally that day.
Inflation|A sustained broad price rise.|Separate a single item from the basket.|The same amount may buy less.
Real rate|Adjust for inflation.|Subtraction is approximate at low rates.|4% less 3% gives about 1%.
Exchange rate|One currency in units of another.|Check the base currency.|At 1,100 instead of 1,000 per dollar you need fewer units.
Currency effect|Rate changes affect converted value.|Separate the asset price.|An unchanged dollar price may translate differently.
Percentage point|Difference between percentages.|Separate relative growth.|2% to 3% is up one percentage point.
Chasing|Buying after a sharp rise.|Compare the news and order times.|One purchase proves anxiety.
Loss aversion|Losses can feel stronger than equal gains.|Records show actions only.|One lower purchase proves this bias.
Confirmation bias|Favoring supporting information.|Check for contrary evidence.|Repeated rumors may share one source.`.split('\n').map(line=>line.split('|'))

return {english}
})();
const mod4=(()=>{
const { cards }=mod0
const { english }=mod3
const { rate,credit,unlock,weight,net }=mod1
const { roll }=mod2

const date=d=>new Date(d*86400000).toISOString().slice(0,10)
const backup=[[38,'200원 두 주와 140원 한 주를 사면 평균은 180원이에요.','Two at 200 and one at 140 average 180.',true],
 [40,'순자산 800원에 현금 200원이면 현금 비중은 25%예요.','200 out of 800 is 25%.',true],
 [45,'80원에서 100원으로 오르면 수익률은 25%예요.','80 to 100 is a 25% gain.',true]]
function catalog(day,en=false) {
  const today=date(day)
  return cards.map(([id,sourceKey,term,a,b,statement,truth],i)=>{
    if(i>=57&&(en||today>'2026-12-31')){
      const [num,ko,eng,key]=backup[i-57]
      ;[id,sourceKey,term,a,b]=cards[num-1]
      if(en) [term,a,b]=english[num-1]
      return lesson('X0'+(i-56),id,num-1,en?eng:ko,key)
    }
    if(en) [term,a,b,statement]=english[i]
    return lesson(id,id,i,statement,truth)
    function lesson(key,termId,n,q,t){
      const topic=['offer','metrics','filing','risk','macro','behavior','tax'][[16,28,37,48,54,57,60].findIndex(max=>n<max)]
      const validThrough='TJ'.includes(sourceKey)?'2026-12-31':'PKD'.includes(sourceKey)?'2027-03-20':'2027-06-20'
      return {id:key,termId,version:en?2:1,term,lines:[a,b],statement:q,truth:t,sourceKey,topic,tags:[topic,term],
        locale:en?'en':'ko-KR',jurisdiction:'KR',reviewedOn:'2026-12-20',validThrough,enabled:today<=validThrough}
    }
  }).filter(c=>c.enabled)
}
function resolveCard(s,d,en=false){
  if(s.age<12||s.daily) return null
  const st=s.study
  if(d<st.day)return null
  if(d>st.day){
    const all=catalog(d,en)
    st.day=d;st.cardId=all[d%all.length]?.id||null;st.reward=null;st.catalog=en?2:1
  }
  const card=catalog(d,st.catalog===2).find(c=>c.id===st.cardId)
  if(!card) return null
  st.reward??=rate(s)*30n
  if(!st.read.includes(card.id)) st.read.push(card.id)
  return card
}
function collect(s,id,d,en=false) {
  const card=catalog(d,en).find(c=>c.id===id)
  if(s.daily||!card||s.age<12||s.study.terms.includes(card.termId)) return false
  s.study.terms.push(card.termId)
  if(s.study.terms.length>=10) unlock(s,20)
  if(s.study.terms.length>=50) unlock(s,21)
  return true
}
function offerQuiz(s,d,en=false){
  if(s.daily||s.age<s.study.nextAt||s.quiz||s.invite) return false
  const st=s.study
  st.nextAt+=420
  if(d>st.popDay){st.popDay=d;st.popCount=0}
  if(s.pending||s.review||st.popCount>=3||d<st.popDay) return false
  const all=catalog(d,en)
  const due=all.filter(c=>st.due[c.id]<=d).sort((a,b)=>Number(!!st.wrong[b.id])-Number(!!st.wrong[a.id])||st.due[a.id]-st.due[b.id])
  const pool=all.filter(c=>!st.due[c.id])
  const c=due[0]||(pool.length?pool[roll(s,8,s.age,pool.length)]:null)
  if(!c) return false
  s.invite={id:c.id,en,d};st.popCount++
  return true
}
function respond(s,accept,ms){
  if(!s.invite&&!s.quiz) return false
  s.quiz=accept?{...(s.invite||s.quiz),until:ms+30000}:null
  s.invite=null
  return true
}
function answer(s,id,choice,d,now=0) {
  const st=s.study,q=s.quiz
  if(s.daily||s.age<12||typeof choice!=='boolean'||(q?q.id!==id||now>=q.until:st.cardId!==id||st.day!==d||st.reward==null)) return null
  const card=catalog(d,q?q.en:st.catalog===2).find(c=>c.id===id)
  if(!card) return null
  const correct=choice===card.truth
  let paid=0n
  if(correct&&st.wrong[id]) unlock(s,22)
  st.wrong[id]=!correct;st.due[id]=d+(correct?7:1)
  if(q){s.quiz=null;if(correct) st.feePass=1}
  else if(correct&&!st.earnedDays.includes(d)){
    paid=credit(s,st.reward);st.earnedDays.push(d)
  }
  return {correct,paid,lines:card.lines}
}
// Each entry has a glossary reference, a play observation and a check the player can repeat.
const prompts=[
  [16,'처음 찍힌 가격과 공모가가 달라요.','가격 배수에서 1을 빼면 수익률이에요.','Compare the open and offer.','Subtract one from the price multiple for the return.'],
  [2,'첫 거래가 공모가 아래에서 끝났어요.','희망 범위와 확정 가격, 첫 거래 가격을 나란히 보세요.','The open was below the offer.','Compare the proposed range, final offer and open.'],
  [38,'낮은 가격에 더 사면서 한 회사 비중이 커졌어요.','평단과 함께 누적 비용도 확인해요.','You added below cost.','Compare the new average and total cost.'],
  [55,'15초에 5% 이상 오른 뒤 샀어요.','소식이 나온 때와 주문한 때를 비교해요.','You bought after a rise of at least 5% in 15s.','Compare the news and order times.'],
  [30,'따라간 소문이 바뀌었어요.','정정 시각과 바뀐 숫자를 확인해요.','A rumor you followed changed.','Check the revision time and figures.'],
  [41,'부문별 등락이 일부 상쇄됐어요.','다 같이 하락하면 얼마나 줄어들지도 계산해요.','Sectors partly offset each other.','Check exposure if both fall.'],
  [42,'한 회사에 순자산의 90% 이상이 모였어요.','그 회사가 10% 내리면 전체에서 얼마나 줄어들까요?','One firm holds at least 90% of net value.','What would a 10% fall cost overall?'],
  [7,'맡길 돈이 모자라요.','게임에서는 공모가에 수량을 곱한 금액의 절반을 맡겨요.','The deposit exceeds free funds.','The game reserves half the offer price times quantity.'],
  [44,'15초에 5% 이상 내린 뒤 손실을 확정했어요.','미리 정한 손실 한도와 비용을 뺀 결과를 비교해요.','You sold at a loss after a fall of at least 5% in 15s.','Compare the net loss with your planned limit.'],
  [46,'급등을 따라 산 뒤 매입가보다 5% 이상 내렸어요.','고점 대비 낙폭과 내 매입가 대비 손실을 구분해요.','A chased price fell at least 5% below your entry.','Compare the drawdown from peak with your loss from entry.'],
  [8,'더 낼 돈이 부족해 배정 수량이 줄었어요.','맡긴 돈 외에 남겨 둘 금액과 납부일도 확인해요.','Available funds reduced your allocation.','Check extra funds and payment timing.']
]
function depositTip(s,type,q){
  const o=s.offer
  if(o&&s.phase<45&&!s.daily&&Number.isInteger(q)&&q>=2&&q<=100&&(type==='equal'||type==='pro'&&s.crew>=4)&&
    o.P*BigInt(q)>2n*(s.cash+s.escrow))coach(s,s.runId+'p'+s.k+type,{7:true})
}
function coach(s,eventId,flags) {
  const st=s.study
  if(s.daily||st.awardedIds.includes(eventId))return
  const hits=[9,8,7,10,1,2,3,6,4,5,0].filter(n=>flags[n])
  if(!hits.length)return
  st.awardedIds.push(eventId)
  if(st.awardedIds.length>500)st.awardedIds.shift()
  st.tips??=[]
  for(const id of hits)if(!st.tips.includes(id))st.tips.push(id)
  const id=hits[0]
  if(s.coach?.id===id&&s.age-s.coach.tick<12)return
  return s.coach={eventId,id,term:prompts[id][0],body:prompts[id][1],tick:s.age}
}
function record(s,fields) {
  const row={runId:s.runId,mode:s.daily?'daily':'story',tick:s.tick,seq:s.seq,company:null,sector:null,kind:null,qty:null,price:null,fee:null,
    avgBefore:null,freeBefore:null,netBefore:null,weightBefore:null,weightAfter:null,headlineId:null,sourceGrade:null,correction:null,price15sAgo:null,realized:null,...fields}
  s.events.push(row)
  if(s.events.length>500) s.events.shift()
  if(row.company!=null){
    const file=s.meta.archive[row.company]??={first:row}
    file.last=row
    if(row.kind==='news'){file.news=row;if(row.correction)file.correction=row}
  }
  if(row.kind==='sell'){
    if(row.realized<0n&&row.price15sAgo&&row.price*100n<=row.price15sAgo*95n)coach(s,s.runId+'s'+s.seq,{8:true})
    if(!s.positions[row.company]&&s.chased)delete s.chased[row.company]
  }
  if(row.kind!=='buy') return
  const b=s.behavior,flags={}
  if(row.price15sAgo){
    b.eligibleBuys++
    if(row.price*100n>=row.price15sAgo*105n){b.chase++;flags[3]=true
      if(row.company!=null&&!s.daily)(s.chased??={})[row.company]=row.price}
  }
  if(row.avgBefore!=null&&row.cheaper){
    b.cheaperAdds++
    if(row.weightAfter>=4000){b.concentrated++;flags[2]=true}
  }
  flags[6]=row.weightAfter>=9000&&row.weightBefore<9000
  coach(s,s.runId+'b'+s.seq,flags)
}
function sample(s) {
  const b=s.behavior,total=net(s)
  if(total>0n){b.cashBpSum+=BigInt(weight(s.cash,total));b.cashN++}
  const groups=Array(6).fill(0n)
  for(const [key,p] of Object.entries(s.positions)){
    groups[Math.floor(+key/6)]+=p.price*p.qty
    if(s.chased?.[key]&&p.price*100n<=s.chased[key]*95n){
      coach(s,s.runId+'dive'+key+'-'+s.tick,{9:true});delete s.chased[key]
    }
  }
  const sum=groups.reduce((a,x)=>a+x)
  if(sum){
    b.diversityBpSum+=10000n-groups.reduce((a,x)=>a+x*x,0n)*10000n/(sum*sum);b.diversityN++
    if(groups.filter(Boolean).length>=3) unlock(s,8)
  }
}
function summarize(s) {
  const b=s.behavior
  const metric=(n,total,ratio=false)=>({n,total,bp:total<5?null:ratio?Number(n/BigInt(total)):Math.trunc(n*10000/total)})
  const last=s.events.findLast(e=>e.kind==='buy')
  return {chase:metric(b.chase,b.eligibleBuys),loss:metric(b.concentrated,b.cheaperAdds),
    cash:metric(b.cashBpSum,b.cashN,true),end:net(s)>0n?weight(s.cash,net(s)):null,diversity:metric(b.diversityBpSum,b.diversityN,true),
    before:last?.weightBefore,after:last?.weightAfter,realized:s.realized}
}

return {catalog,resolveCard,collect,offerQuiz,respond,answer,prompts,depositTip,coach,record,sample,summarize}
})();
const mod5=(()=>{
const { companies }=mod0
const { roll }=mod2
const { applyJournal,amount,ceilDiv,unlock,M,MAX_PRICE,net }=mod1
const { coach,record }=mod4

const opening=(price,D,L,H)=>price*BigInt(Math.max(6000,Math.min(40000,8000+2000*D+150*L-120*H)))/10000n
function offering(s,k){
  const id=(18+5*k)%36,N=6+k%13
  if(s.control===id||s.positions[id]||s.daily&&k>=2) return null
  const L=10*roll(s,2,k,11)
  return {id,k,P:BigInt(companies[id].price),D:1+roll(s,1,k,10),L,float:100-L,H:10*roll(s,3,k,11),N,r:7*k%N,Q:20n*BigInt(1+k%5)}
}
function portion(o,type,q,luck=0) {
  if(type==='equal')return BigInt(Math.floor(12/o.N)+(Math.max(0,o.r-luck)<12%o.N?1:0))
  return 20n*q/(o.Q+q)
}
function preview(s,type,input='2'){
  let q
  try{q=amount(input,100n)}catch{return null}
  const o=s.offer
  if(!o||s.phase>=45||s.finished||s.quiz||q<2n||!(type==='equal'?q===2n:type==='pro'&&s.crew>=4)) return null
  const deposit=ceilDiv(o.P*q,2n),cash=s.cash+s.escrow-deposit
  const allot=portion(o,type,q,s.meta.skills[2])
  const max=allot<q?allot:q
  if(cash<0n||net(s,true)+max*(MAX_PRICE-o.P)>M) return null
  return {type,q,id:o.id,k:o.k,deposit,cash,max,extra:max*o.P>deposit?max*o.P-deposit:0n}
}
function subscribe(s,type,q,k=s.k){
  const next=preview(s,type,q)
  if(!next||k!==s.k||s.pending?.type===type&&s.pending.q===next.q) return false
  applyJournal(s,s.escrow-next.deposit)
  s.escrow=next.deposit;s.pending=next
  return true
}
function cancel(s,force=false){
  if(!s.pending||!force&&s.phase>=45) return false
  applyJournal(s,s.escrow);s.escrow=0n;s.pending=null
  return true
}
function allocate(s){
  const x=s.pending,o=s.offer
  if(!o||!x||s.phase!==45||o.id!==x.id||s.k!==x.k) return false
  const limit=(s.cash+s.escrow)/o.P
  const qty=x.max<limit?x.max:limit,cost=qty*o.P,refund=s.escrow-cost
  applyJournal(s,refund);s.escrow=0n;s.pending=null
  if(qty<x.max)coach(s,s.runId+'extra'+s.k,{10:true})
  if(qty){
    s.positions[x.id]={qty,price:o.P,cost}
    unlock(s,x.type==='equal'?4:5)
  }
  record(s,{company:o.id,sector:companies[o.id].i,kind:'allot',qty,price:o.P,fee:0n})
  return s.allocation={qty,refund,id:x.id,k:x.k}
}
function bar(price,k=-1,offer=null,tick=0) {
  return {price,listed:k,ref:price,lower:offer?ceilDiv(offer*6n,10n):ceilDiv(price*7n,10n),
    upper:offer?offer*4n:price*13n/10n,history:[{t:tick,open:price,close:price,low:price,high:price,causes:[]}]}
}
function open(s) {
  const o=s.offer
  if(!o||s.phase!==60||o.open) return false
  const price=opening(o.P,o.D,o.L,o.H)
  o.open=price
  s.prices[o.id]=bar(price,s.k,o.P,s.tick)
  if(s.positions[o.id])s.positions[o.id].price=price
  s.meta.seen[o.id]=true
  record(s,{kind:'open',company:o.id,sector:companies[o.id].i,price})
  coach(s,s.runId+'o'+s.k,{1:price<o.P,0:price*10n>=o.P*26n})
  s.receipt={id:o.id,k:s.k,sold:0n,actual:0n,comparison:0n}
  return price
}

return {opening,offering,portion,preview,subscribe,cancel,allocate,bar,open}
})();
const mod6=(()=>{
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
const mod7=(()=>{
const { companies,crew }=mod0
const { compact,net,rate,weight,quote }=mod1
const { preview }=mod5
const { button,escapeHTML }=mod6

const icon=i=>'<i aria-hidden="true" class="sprite ui'+i+'"></i>'
const num=x=>x.toLocaleString('en-US')
const sign=x=>x>0?'▲ +':x<0?'▼ ':'＝ '
const pct=n=>(n/100).toFixed(1)+'%'
const key=(a,v,label,html,cls='',off=false)=>'<button type="button" data-a="'+a+'" data-v="'+v+'" aria-label="'+escapeHTML(label)+'" class="'+cls+'" '+(cls==='active'?'aria-current="page" ':'')+(off?'disabled':'')+'>'+html+'</button>'

function antModel(s,u){
  const ids=Object.keys(s.prices).map(Number).filter(i=>i!==s.offer?.id||s.phase>=60)
  const id=ids.includes(u.id)?u.id:ids.at(-1), b=s.prices[id], p=s.positions[id]
  const avg=p&&!p.short?p.cost/p.qty:null
  const change=b?weight(b.price-b.ref,b.ref):0
  const hit=s.phase>=60&&s.phase<63&&!!s.offer?.open&&s.offer.open*10n>=s.offer.P*26n
  const face=u.dialog==='order'?1:hit||b&&b.price===b.upper?3:b&&b.price===b.lower?5:
    u.tab===1?1:change<=-500||avg&&b.price<avg?4:change>=500||avg&&b.price>avg?2:0
  return {ids,id,b,p,avg,change,hit,face,crew:s.crew,tick:s.tick,phase:s.phase,offer:s.offer,
    tab:u.tab,market:u.tab===2&&!!b&&!u.dialog&&!s.quiz&&!s.finished,queue:s.queue}
}

function tradeDesk(s,u,m,t,money,name){
  const {id,ids,p}=m,qty=u.qty||1,held=Number(p?.qty||0)
  const values=[1,Math.max(1,Math.floor(held/2)),held||1,Math.min(1000000,qty+5)]
  const chips=[t('1주','One'),t('절반','Half'),t('전부','All'),'+5'].map((label,i)=>
    key('qty',values[i],label,icon(2+i)+label,values.indexOf(qty)===i?'chosen':'')).join('')
  function stamp(kind,label,i){
    const count=kind==='cover'?held:qty,q=quote(s,id,kind,String(count))
    const estimate=q?money(kind==='buy'?-q.delta:q.delta):t('주문 불가','Unavailable')
    const text=(i? t('보유 ','Held ')+held:count+t('주',' sh'))+' · '+estimate
    return key('quote',id+'-'+kind+'-'+count,label+' '+count+t('주 ',' shares ')+text,icon(i)+'<span>'+label+'<small>'+text+'</small></span>','stamp '+(i?'blue':'red'),!q)
  }
  const stamps=p?.short?stamp('cover',t('되사기','Cover'),1):
    stamp('buy',t('사기 도장','Buy'),0)+stamp('sell',t('팔기 도장','Sell'),1)
  const badges=Array.from({length:6},(_,i)=>{
    const group=ids.filter(j=>companies[j].i===i)
    const next=group[(group.indexOf(id)+1)%group.length]
    const label=next==null?t('미상장','Unlisted'):name(next)
    return key('select',next??'',label,icon(12+i),group.includes(id)?'selected':'',!group.length)
  }).join('')
  const events=s.events.slice(-5).reverse().map(e=>e.item?name(e.item.id)+' '+e.item.grade+' '+(e.item.bp>0?'▲ +':'▼ ')+e.item.bp+'bp':
    name(e.company)+' '+t(({buy:'매수',sell:'매도',allot:'배정',open:'개장',short:'공매도',cover:'되사기'})[e.kind],e.kind)+' '+money(e.price))
  const next=s.queue.map(e=>name(e.id)+' '+e.grade+' '+(e.at-s.tick)+'s')
  const tape=escapeHTML([...next,...events].join('　·　')||name(id)+' '+money(m.b.price))
  return '<div class="desk">'+key('detail','',t('소식과 종목 전체','News and listings'),'<span>'+t('체결','Tape')+'</span><b>'+tape+'</b> ❯','ticker')+
    '<div class="chips">'+chips+'</div><div class="stamps">'+stamps+'</div><div class="badges">'+badges+'</div></div>'
}

function offerSheet(s,t,money,name){
  const analysis=button('analysis',t('분석','Analysis'))
  const o=s.offer,n=s.phase,left=n<45?45-n:n<60?60-n:120-n
  const title=n<45?t(' 신규 청약',' IPO'):n<60?t(' 배정',' Allocation'):t(' 개장',' Open')
  const head='<div class="offer-title">'+icon(12+companies[o.id].i)+'<div>'+name(o.id)+title+
    '<small>'+t('공모가 ','Offer ')+money(o.P)+' · '+(n<45?t('마감','Closes'):n<60?t('개장','Opens'):t('다음 회차','Next'))+' '+left+'s</small></div><b>'+icon(9)+left+'s</b></div>'
  const gauges=[[icon(8),t('경쟁률','Demand'),o.D+' : 1',o.D*10],[icon(6),t('의무보유 확약','Pledged'),o.L+'%',o.L],
    [icon(7),t('시장 과열도','Heat'),o.H+'°',o.H],['<i class="sprite fx7"></i>',t('유통 가능 물량','Float'),o.float+'%',o.float]]
  const metrics='<div class="gauges">'+gauges.map(([img,k,v,x])=>'<div>'+img+'<section>'+k+'<strong>'+v+'</strong><progress aria-label="'+k+'" max="100" value="'+x+'"></progress></section></div>').join('')+'</div>'
  if(n>=45){
    const x=s.allocation
    return head+'<div class="reveal"><i class="sprite fx6"></i><strong>'+
      (n>=60?money(o.open):n>=57?'08:59:'+n:(x?.k===s.k?x.qty+t('주 배정',' shares'):t('청약 마감','Closed')))+'</strong></div>'+metrics
  }
  if(s.pending)return head+metrics+'<div class="deposit">'+analysis+t('청약 완료 · 증거금 ','Reserved ')+money(s.escrow)+'</div>'+
    key('cancel',o.k,t('취소하고 돌려받기','Cancel and refund'),icon(1)+t('취소하고 돌려받기','Cancel and refund'),'stamp blue')
  const bid=preview(s,'equal'),label=t('공모주 청약 도장 쾅!','Review subscription')
  return head+metrics+'<div class="deposit"><b>'+t('증거금 투입 선택','Deposit')+'</b>'+
    button('bid',t('비례','Pro rata'),'pro','',s.crew<4)+analysis+'<small>'+t('균등 2주 · ','Equal ×2 · ')+
    (bid?money(bid.deposit):t('잔액 확인','Check funds'))+' · '+o.N+t('명 신청',' applicants')+'</small></div>'+
    key('bid','equal',label,icon(0)+'<span>'+label+'<small>'+t('마감 시 배정 수량 공개 · 확인 후 신청','Review before applying')+'</small></span>','stamp red')
}

function decorate(view,root,u){
  const s=root.challenge||root,en=root.options.en,t=(a,b)=>en?b:a
  const money=x=>x>=100000000n||x<=-100000000n?compact(x,en):num(x)+t('원','')
  const name=i=>en?companies[i].id:companies[i].name
  const m=antModel(s,u),sprint=root.sprint||u.preview
  const total=net(s),gain=Object.values(s.positions).reduce((a,p)=>a+(p.short?p.proceeds-p.qty*p.price:p.qty*p.price-p.cost),s.realized)
  const basis=total-gain
  const weather=t(['불장','박스권','금리 쇼크','테마 광풍'],['Bull','Range','Rate shock','Theme'])[s.cycle]||t('우편국','Post')
  const sound=root.options.mute?t('소리 켜기','Unmute'):t('무음','Mute')
  view.prefs=key('light','',weather+t(' · 밝기 전환',' · Change brightness'),icon(s.cycle===2?11:10)+'<small>'+weather+'</small>','weather sky'+(s.cycle||0))+
    key('mute','',sound,icon(23),root.options.mute?'muted':'')+key('lang','',t('English','한국어'),t('EN','한'),'lang')
  if(!sprint)view.status='<small>'+t('순자산','Net assets')+(s.daily?' · '+(300-s.tick)+'s':'')+'</small><strong>'+money(total)+'</strong>'+
    '<div><b class="'+(gain<0?'down':'up')+'" title="'+t('실현 및 평가 손익','Realized and unrealized')+'">'+sign(gain)+money(gain)+' ('+pct(weight(gain,basis))+')</b> '+t('현금 ','Cash ')+money(s.cash)+'</div>'
  view.nav=view.intro||sprint?'':view.tabs.map((x,i)=>key('tab',i,x,icon(18+i)+x,i===u.tab?'active':'')).join('')
  view.slip=''
  view.bars=false
  view.art=''
  m.en=en
  m.start=s.age<0&&!sprint

  m.intro=view.intro||!!sprint
  m.market=m.market&&!m.intro
  view.scene=m
  const plain=!sprint&&!view.intro&&!u.dialog&&!s.finished&&!s.quiz
  if(m.market){
    view.art='<div class="pick">'+m.b.history.map(c=>key('candle','t'+c.t,'OHLC '+[c.open,c.high,c.low,c.close].join(' / '),'')).join('')+'</div>'
    view.html=tradeDesk(s,u,m,t,money,name)
    return view
  }
  let extra='',kind=''
  if(plain&&(u.tab===1||u.tab===2)&&s.offer&&s.crew){
    extra=offerSheet(s,t,money,name)
    kind='offer'
  }else if(plain&&!s.daily&&u.tab===0){
    const deliveries=s.deliveries||0
    extra='<div class="route">'+icon(18)+'<div>'+t('배달 도장 ','Mail ')+deliveries+' · +'+money(rate(s))+'/s<div>'+
      Array.from({length:30},(_,i)=>'<i class="'+(i<((deliveries-1)%30)+1?'ink':'')+'"></i>').join('')+'</div></div></div>'
  }else if(plain&&!s.daily&&u.tab===3){
    extra='<div class="team">'+crew.map(([name],i)=>'<div class="'+(i<s.crew?'hired':'')+'"><i class="sprite crew'+i+'"></i>'+t(name,'#'+(i+1))+'</div>').join('')+'</div>'
  }else if(plain&&u.tab===4)kind='book'
  if(u.dialog==='order'||u.dialog==='bid'){
    const sell=u.dialog==='order'&&['sell','cover'].includes(u.quote.kind)
    view.html=view.html.replace(/class="primary"\s*>(.*?)<\/button>/,'class="stamp '+(sell?'blue':'red')+'" >'+icon(+sell)+'$1 · '+t('도장 쾅','Stamp')+'</button>')
  }
  if(kind==='offer'&&s.phase<45)view.html=''
  const close=plain&&u.tab!==2?key('tab',2,t('닫기','Close'),'×','close'):u.dialog&&!s.quiz&&!s.finished?key('back','',t('닫기','Close'),'×','close'):''
  if(m.start)view.html=view.html.replace(/(data-a="start"[^>]*>)/,'$1'+icon(18))
  view.html='<div class="sheet '+kind+'">'+close+extra+view.html+'</div>'
  return view
}

return {antModel,decorate}
})();
const mod8=(()=>{
const { companies }=mod0

const number=x=>x.toLocaleString('en-US')
const lerp=(a,b,k)=>Number(a)+(Number(b)-Number(a))*k
const red='#ff5667',blue='#59aaff',gold='#ffcf65',cream='#fff4dc'

function antRenderer(canvas,live,reduced){
  const c=canvas.getContext('2d')
  if(!c)return {update(){},announce(text){live.textContent=text},stop(){},dispose(){}}
  let m,raf=0,toast=0,lastId,lastBar,growth=-1000,burst=-4000,upper=false,hit=false,ratio=1
  const images={}
  for(const [name,cols] of [['crew',4],['hero',3],['ui',6],['fx',6]]){
    const image=new Image()
    images[name]={image,cols}
    image.onload=refresh
    image.src='./art-ant-'+name+'.webp'
  }
  function sprite(name,index,x,y,size){
    const {image,cols}=images[name],side=image.naturalWidth/cols
    if(!side)return
    const w=size/ratio
    c.drawImage(image,index%cols*side,Math.floor(index/cols)*side,side,side,x-w/2,y-size/2,w,size)
  }
  function box(x,y,w,h,r,fill,line){
    c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill()
    if(line){c.strokeStyle=line;c.lineWidth=1;c.stroke()}
  }
  function label(str,x,y,size,width,fill=cream,align='center'){
    c.font='900 '+size+'px system-ui,"Malgun Gothic"'
    c.fillStyle=fill;c.textAlign=align;c.textBaseline='middle'
    c.save();c.translate(x,y);c.scale(1/ratio,1)
    c.fillText(str,0,0,width*ratio);c.restore()
  }
  function chart(k){
    const {b,change,avg,id,en}=m,bars=b.history,n=bars.length
    const floor=Math.min(Number(b.lower),Number(avg??b.lower),...bars.map(v=>Number(v.low)))
    const ceiling=Math.max(Number(b.upper),Number(avg??b.upper),...bars.map(v=>Number(v.high)))
    const y=v=>309-(Number(v)-floor)*134/Math.max(1,ceiling-floor)
    const dx=186/Math.max(12,n),x=i=>273-(n-i-.5)*dx
    const company=companies[id]
    box(83,128,194,26,6,'#142233','#5385a5')
    sprite('ui',12+company.i,95,141,20)
    label(en?company.id:company.name,107,141,11,65,cream,'left')
    label(number(b.price)+(en?'':'원')+'  '+(change>0?'▲ +':change<0?'▼ ':'＝ ')+(change/100).toFixed(1)+'%',271,141,10,98,change<0?blue:change>0?red:cream,'right')
    function line(v,color,str,offset){
      const pos=y(v)
      c.setLineDash([4,3]);c.strokeStyle=color;c.lineWidth=1
      c.beginPath();c.moveTo(86,pos);c.lineTo(274,pos);c.stroke();c.setLineDash([])
      label(str+' '+number(v),273,pos+offset,8.7,92,color,'right')
    }
    line(b.upper,red,en?'Upper':'상한가',-7)
    line(b.lower,blue,en?'Lower':'하한가',8)
    if(avg!=null){
      const pos=y(avg)
      c.setLineDash([4,3]);c.fillStyle=gold;c.strokeStyle=gold
      c.beginPath();c.moveTo(86,pos);c.lineTo(274,pos);c.stroke();c.setLineDash([])
    }
    c.save();c.beginPath();c.rect(85,156,190,166);c.clip()
    const w=Math.min(8,dx*.74)
    bars.forEach((v,i)=>{
      const a=i===n-1?k:1,mid=x(i)+(1-k)*dx
      const top=y(v.open),end=y(lerp(v.open,v.close,a)),fall=v.close<v.open
      const high=y(lerp(v.open,v.high,a)),low=y(lerp(v.open,v.low,a))
      const color=fall?blue:v.open===v.close?'#d1e6f4':red
      c.fillStyle=color;c.fillRect(mid-.65,high,1.3,low-high)
      const h=Math.max(v.open===v.close?1.5:2.6,Math.abs(end-top)),left=mid-w/2,edge=(top+end-h)/2
      c.fillRect(left,edge,w,h)
      if(fall){
        c.save();c.beginPath();c.rect(left,edge,w,h);c.clip()
        c.strokeStyle='#102953';c.lineWidth=1
        for(let j=0;j<h+w;j+=3){
          c.beginPath();c.moveTo(left,edge+j);c.lineTo(left+w,edge+j-w);c.stroke()
        }
        c.restore()
      }
      v.causes.forEach((e,j)=>sprite('fx',6+'ABC'.indexOf(e.grade),Math.max(96,Math.min(263,mid)),high-12-j*15,19))
    })
    c.restore()
    if(avg!=null){
      const above=y(avg)<y(b.price)
      box(85,y(avg)+(above?-14:1),65,13,3,'#111d2de8')
      label((en?'Avg ':'평단 ')+number(avg),88,y(avg)+(above?-7:8),8.6,60,gold,'left')
    }
    const py=y(b.price)+(y(b.price)<205?15:-15)
    box(229,py-7,46,15,4,change<0?'#266bc6':'#d8344d',cream)
    label(number(b.price),252,py+.5,9,43)
    return y(b.price)
  }
  function draw(now){
    const width=canvas.clientWidth,height=canvas.clientHeight
    if(!width||!height||!m)return
    const dpr=Math.min(2,devicePixelRatio||1),w=Math.round(width*dpr),h=Math.round(height*dpr)
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
    c.setTransform(w/360,0,0,h/640,0,0);c.clearRect(0,0,360,640)
    ratio=w/360/(h/640)
    const time=reduced.matches?0:now,age=now-burst,fever=age<3000
    const k=reduced.matches?1:Math.min(1,(now-growth)/400)
    const fireY=m.market?chart(k):210
    const wide=window.innerWidth>=window.innerHeight
    const floor=m.market||wide?422:m.start?328:224
    if(fever){
      c.fillStyle='rgba(255,109,22,.11)';c.fillRect(0,0,360,430)
      const external=hit&&m.offer.id!==m.id
      const frame=reduced.matches?3:Math.floor(age/115)%6
      const height=[82,99,113,128,112,106][frame]
      sprite('fx',frame,external?306:264,(external?221:fireY)-height*.46,height)
      for(let i=0;i<6;i++)sprite('fx',11,34+i*59,128+((i*43+time*.066)%235),42+i%3*11)
      const o=m.offer
      const value=hit?(reduced.matches?o.open:Math.round(lerp(o.P,o.open,Math.min(1,age/490)))):m.b.price
      box(48,76,264,39,12,'#ba2032',gold)
      sprite('fx',3,71,95,31);sprite('fx',3,289,95,31)
      label(hit?(m.en?'IPO fever! ':'따상 폭발! ')+'+'+(Number(o.open*1000n/o.P)/10-100).toFixed(1)+'%':m.en?'Upper limit!':'상한가!',180,88,18,193,gold)
      const stock=companies[hit?o.id:m.id]
      const title=m.en?stock.id:stock.name
      label(title+' · '+(hit?number(o.P)+' → ':'')+number(value),180,105,10,202)
    }
    if(m.intro){
      sprite('fx',6,m.start?232:224,(m.start?206:155)+3*Math.sin(time*.002),m.start?85:66)
      if(m.start){
        sprite('fx',10,191,170,36);sprite('fx',10,268,243,22)
      }
    }
    const heroSize=m.start?165:m.intro?130:m.market||wide?115:99
    const jump=(fever?7:2)*Math.sin(time*(fever?.018:.0035))
    sprite('hero',fever?3:m.start?2:m.face,m.start?131:104,floor-heroSize*.44+jump,heroSize)
    const count=m.crew,size=count>8?37:count>4?45:62
    const cols=Math.min(6,Math.max(count,3))
    for(let i=0;i<count;i++){
      const lane=Math.floor(i/cols),phase=(i%cols/cols+time/14500)%1
      const x=168+phase*155,y=floor-53+phase*28-lane*42+2*Math.sin(time*.012+i)
      sprite('crew',i,x,y,size)
      sprite('fx',6+i%2,x+size*.26/ratio,y+size*.13,size*.33)
    }
    if(m.tab===0&&!m.intro){
      const x=153+(time*.058)%171
      sprite('fx',6,x,floor-17+(x-153)*.095,29)
    }
    const next=m.queue[0]
    if(m.market&&next&&!fever){
      const x=42+Math.min(1,1-(next.at-m.tick)/30)*40
      sprite('fx',6+'ABC'.indexOf(next.grade),x,100+Math.sin(time*.003)*3,32)
      label((next.at-m.tick)+'s',x+27,100,10,24)
    }
  }
  function stop(){cancelAnimationFrame(raf);raf=0}
  function loop(now){
    raf=0;draw(now)
    if(!reduced.matches&&!document.hidden)raf=requestAnimationFrame(loop)
  }
  function refresh(){if(!raf&&!document.hidden)raf=requestAnimationFrame(loop)}
  reduced.addEventListener?.('change',refresh)
  window.addEventListener('resize',refresh)
  return {
    update(view){
      m=view.scene
      const now=performance.now(),bar=m.b?.history.at(-1)
      if(lastId===m.id&&lastBar&&lastBar!==bar)growth=now
      if(lastId!==m.id)growth=-1000
      const limit=m.b&&m.b.price===m.b.upper
      if((m.hit&&!hit)||(limit&&(!upper||lastId!==m.id))){
        burst=now;hit=m.hit
      }else if(!m.hit&&hit||!hit&&lastId!==m.id)burst=-4000
      if(!m.hit)hit=false
      live.classList.toggle('during-fever',now-burst<3000)
      upper=limit;lastId=m.id;lastBar=bar
      refresh()
    },
    announce(text){
      live.textContent=text;clearTimeout(toast)
      if(!reduced.matches&&/전표를 찍었어요|Stamped/.test(text)){
        live.animate([{transform:'scale(1.6) rotate(-9deg)'},{transform:'scale(.93)'},{transform:'scale(1)'}],{duration:230})
      }
      toast=setTimeout(()=>{live.textContent=''},1850)
    },
    stop,dispose(){
      stop();clearTimeout(toast);reduced.removeEventListener?.('change',refresh)
      window.removeEventListener('resize',refresh)
      for(const {image} of Object.values(images))image.onload=null
    }
  }
}

return {antRenderer}
})();
const mod9=(()=>{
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
const mod10=(()=>{
const { dayKey }=mod2
const { seconds,score,move,finishSprint,validSprint,resultCard,stamp }=mod9
const { main,button,card,note,row,escapeHTML }=mod6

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
const { companies }=mod0
const { draw }=mod9

// Percentage changes from the offer price, at the bell and at the close.
const headlines=[
 ['첫 주문이 몰렸어요. 오후엔 반품 소식이 기다려요.','Orders pile up at dawn. Returns are due this afternoon.',15,-6],
 ['아침 점검이 길어져요. 저녁 납품은 확정됐어요.','A slow morning inspection. Evening delivery confirmed.',-9,18],
 ['납품처가 문을 닫았어요. 대체 계약도 무산됐어요.','The customer closed down. A second deal fell through.',-12,-21],
 ['개장 행사만 매진됐어요. 추가 주문은 없어요.','Opening tickets sold out. No follow-up orders.',12,3],
 ['오후에 새 노선이 열려요. 예약이 꽉 찼어요.','A new route opens this afternoon, fully booked.',6,21],
 ['새벽 출고가 멎었어요. 수리는 내일 끝나요.','Dispatch stopped at dawn. Repairs will take another day.',-18,-9],
 ['첫차가 출발했어요. 막차까지 전 좌석이 찼어요.','First train away. Every seat through the last train is taken.',9,15],
 ['주문이 두 번 찍혔어요. 점심에 수량을 바로잡아요.','An order was counted twice. A correction is due at noon.',18,-15]
]
const questions=[
 ['100에서 80으로 내리면 20% 하락이에요.','A fall from 100 to 80 is a 20% drop.',true,'줄어든 20을 처음 값 100으로 나눠요.','Divide the drop of 20 by the starting value of 100.'],
 ['절반만 쓰면 같은 등락에도 전체 변동 폭이 줄어요.','Using half the pot halves the impact of a move.',true,'남은 절반은 그대로예요.','The unused half stays flat.'],
 ['10% 내렸다가 10% 오르면 본전이에요.','A 10% drop and a 10% rise cancel out.',false,'100에서 90이 됐다가 99로 올라요.','100 falls to 90, then rises to 99.'],
 ['첫 가격과 마감 가격은 항상 같아요.','Opening and closing prices always match.',false,'장중에 가격이 바뀔 수 있어요.','Prices can change during the session.'],
 ['80에서 100으로 오르면 25% 상승이에요.','Going from 80 to 100 is a 25% gain.',true,'처음 값 80의 4분의 1만큼 올랐어요.','The gain is one quarter of the starting value.'],
 ['청약을 넣으면 언제나 한 주 이상 받아요.','Every application gets at least one share.',false,'신청자가 많으면 한 주도 못 받을 수 있어요.','Demand can leave some applicants with nothing.']
]
const budget=90000
const tranche=budget/3
const percent=n=>(n>0?'+':'')+(n/100).toFixed(2)+'%'
function postDeck(day,en=false){
  const ids=draw(day,1,companies.length),events=draw(day,2,headlines.length),lessons=draw(day,3,questions.length)
  const t=(a,b)=>en?b:a
  return {
    title:t('오늘의 공모주 3분 챌린지','Daily IPO Sprint · 3 min'),
    rules:t('가상 자금 9만 원을 세 종목에 3만 원씩 나눠요. 뉴스마다 매도 시점을 고르거나 쉬세요. 전체 수익률에 정답당 1%p를 더해요.',
      'Each offer gets 30,000 of your 90,000 credits. Read the news and choose when to sell or sit out. Each correct answer adds one percentage point to your return.'),
    base:t('수익률','Return'),bonus:100,format:percent,unit:t('퀴즈','Quiz'),
    hint:t('가상 시나리오예요. 실제 투자 조언이 아니에요.','Fictional simulation. No investment advice.'),
    rounds:ids.map((id,i)=>{
      const c=companies[id],event=headlines[events[i]],q=questions[lessons[i]]
      // Each third is independent. The bulletin fixes direction, the day fixes the magnitude.
      const delta=(draw(day,10+i,5,1)[0]-2)*90
      const contribution=rate=>Math.round(tranche*(rate*100+delta)/budget)
      return {name:t(c.name,c.id+' · '+['Tech','AI','Space','Food','Bio','Energy'][c.i]),
        clue:event[+en],options:[t('첫 가격에 팔기','Sell at open'),t('마감에 팔기','Sell at close'),t('쉬기','Pass')],
        values:[contribution(event[2]),contribution(event[3]),0],
        question:q[+en],truth:q[2],why:q[3+(+en)]}
    })
  }
}

return {postDeck}
})();
const mod12=(()=>{
const postArt=`<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="✉">
<defs>
 <linearGradient id="paper" x2=".65" y2="1"><stop stop-color="#fff9dd"/><stop offset="1" stop-color="#e6b774"/></linearGradient>
 <radialGradient id="shell" cx=".3" cy=".15" r=".8"><stop stop-color="#90614b"/><stop offset=".43" stop-color="#513440"/><stop offset="1" stop-color="#211c31"/></radialGradient>
 <pattern id="dots" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".6" fill="#753b2b" opacity=".24"/></pattern>
</defs>
<path fill="#28445a" d="M0 160V84H24V51H49V92H71V32H106V110H244V66H281V32H300V86H327V54H360V160"/>
<path stroke="#ffce66" opacity=".5" stroke-width="5" stroke-dasharray="6 7" d="M32 62v26m49-43v53m12-53v35m198-34v23m47-1v58m10-55v39"/>
<rect x="10" y="144" width="340" height="34" rx="17" fill="#101b30" stroke="#53758a" stroke-width="3"/>
<path stroke="#3c596f" stroke-dasharray="13 9" stroke-width="17" d="M22 161h318"/>
<ellipse cx="183" cy="165" rx="137" ry="16" fill="#090e20" opacity=".6"/>
<g class="mail" transform="rotate(-5 203 94)">
 <path fill="#b76936" d="M103 30H309L322 45V153H103Z"/>
 <path fill="url(#paper)" stroke="#ffe4a1" stroke-width="3" d="M100 24H303L317 38V145H100Z"/>
 <path fill="#d48c52" d="M101 144L205 68 317 144Z"/>
 <path fill="#c38555" d="M101 28L211 117 316 36Z"/>
 <path fill="url(#paper)" d="M100 24L209 104 315 35 303 24Z"/>
 <rect width="215" height="120" x="100" y="24" fill="url(#dots)"/>
 <path class="tear" d="M208 25V145" stroke="#9f5820" stroke-width="3" stroke-dasharray="4 5"/>
 <path fill="#ffebb4" d="M302 24v16l15-2"/>
 <g transform="translate(209 95)"><circle r="24" fill="#8e3230"/><circle cy="-4" r="21" fill="#d44236" stroke="#ff8961" stroke-width="3"/><path fill="#ffdd8e" d="M0-20 5-10 16-9 8-2 10 10 0 4-10 10-8-2-16-9-5-10Z"/></g>
</g>
<g stroke="#211d30" stroke-linecap="round" stroke-linejoin="round" stroke-width="5" fill="none">
 <path d="M88 141l-16 11-13 21h-8m42-33-4 16 2 18h-7m20-37 12 18 17 12h8M90 136l-24 6-23 15m51-21-15 18-4 10m23-28 26 5 12 8"/>
 <path d="M107 88Q95 56 76 58M128 87Q141 48 151 53"/>
 <g fill="url(#shell)"><circle cx="75" cy="57" r="5"/><circle cx="152" cy="53" r="5"/><ellipse cx="59" cy="129" rx="33" ry="24"/><circle cx="92" cy="134" r="17"/><ellipse cx="117" cy="105" rx="38" ry="33"/></g>
 <path d="M121 119q5 6 11-1" stroke="#ffcc86" stroke-width="2"/>
 <path stroke="#f7b54c" stroke-width="8" d="M84 127q11 9 23 11"/>
 <path fill="#397494" d="M80 85q2-22 30-22t32 20l-58 9Z"/><path stroke="#ffce66" d="M87 89l67-9"/>
 <g stroke="none" fill="#fff3c7"><ellipse cx="109" cy="104" rx="5" ry="8"/><ellipse cx="137" cy="101" rx="5" ry="8"/></g>
</g></svg>`
function drawBars(c,w,h,bars,light,alpha){
  const last=bars.slice(-12),step=w/13
  const min=Math.min(...last.map(b=>Number(b.low))),max=Math.max(...last.map(b=>Number(b.high)))
  const y=n=>h-18-(Number(n)-min)*(h-36)/Math.max(1,max-min)
  c.lineWidth=1.5;c.strokeStyle='#7894a966'
  for(let i=1;i<5;i++){c.beginPath();c.moveTo(0,i*h/5);c.lineTo(w,i*h/5);c.stroke()}
  last.forEach((b,i)=>{
    const x=(i+1)*step,up=b.close>b.open,flat=b.close===b.open
    c.strokeStyle=c.fillStyle=flat?'#899aab':up?(light?'#b52337':'#ff8083'):(light?'#1058a8':'#71bbff')
    const a=y(b.open),z=y(b.close),top=Math.min(a,z),height=Math.max(2,Math.abs(z-a)),left=x-step*.27
    c.beginPath();c.moveTo(x,y(b.high));c.lineTo(x,y(b.low));c.stroke()
    if(up||flat)c.fillRect(left,top,step*.54,height)
    else{
      c.strokeRect(left,top,step*.54,height);c.save();c.beginPath();c.rect(left,top,step*.54,height);c.clip()
      for(let j=-step;j<height;j+=5){c.beginPath();c.moveTo(left,top+j);c.lineTo(left+step,top+j+step);c.stroke()}
      c.restore()
    }
    if(b.causes.length)c.fillText('!',x-3,12)
  })
  c.font='bold 11px system-ui';c.fillStyle=light?'#142435':'#f4f7fa'
  c.fillText(String(min)+' / '+String(max),6,h-3)
}

function sparkline(bars,caption){
  const values=bars.map(x=>Number(x.close)),lo=Math.min(...values),hi=Math.max(...values)
  const y=v=>hi===lo?12:21-(v-lo)*18/(hi-lo)
  const points=values.map((v,i)=>[4+112*i/Math.max(1,values.length-1),y(v)].join(','))
  return '<svg class="trend" viewBox="0 0 120 24" role="img" aria-label="'+caption+'">'+
    '<path d="M4 12H116" stroke="currentColor" stroke-dasharray="2 3" opacity=".45"/>'+
    '<polyline fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="2" points="'+points.join(' ')+'"/>'+
    '<circle cx="'+(values.length===1?4:116)+'" cy="'+y(values.at(-1))+'" r="3" fill="currentColor"/></svg>'
}

return {postArt,drawBars,sparkline}
})();
const mod13=(()=>{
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
const mod14=(()=>{
const { createAudio }=mod13

// Preserve the original sound cue for existing hosts.
function audio(Context){
  const sound=createAudio(Context)
  return {...sound,emit:(name,id)=>sound.emit(name==='coin'?'chime':name,id)}
}

return {audio}
})();
const mod15=(()=>{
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
async function storage(space,validate,api){
  let db
  try{
    if(api===undefined)api=globalThis.indexedDB
    db=await new Promise((resolve,reject)=>{
      const r=api.open('lantern/'+space,1)
      r.onupgradeneeded=()=>r.result.createObjectStore('records')
      r.onerror=r.onblocked=()=>reject(r.error)
      r.onsuccess=()=>resolve(r.result)
    })
  }catch{return {session:true,load:async()=>({empty:true,revision:0}),save:async()=>({ok:false,reason:'session'})}}
  function run(key,change){
    return new Promise((resolve,reject)=>{
      const tx=db.transaction('records',change?'readwrite':'readonly')
      const table=tx.objectStore('records'),r=table.get(key)
      let result,error
      r.onsuccess=()=>{
        try{
          if(change){
            const row=change(r.result,table)
            table.put(row,key)
            result={ok:true,revision:row.head}
          }else{
            result=recover(r.result,space,validate)
            const pointer=result.game?.roundPointer
            if(pointer){
              const sub=table.get(pointer.key)
              sub.onsuccess=()=>{
                const round=recover(sub.result,space,validate)
                if(!round.game?.daily||round.receipt!==pointer.receipt||round.game.day!==pointer.day){
                  result={readOnly:true,reason:'damaged'}
                  return
                }
                delete result.game.roundPointer
                result.game.challenge=round.game
              }
            }
          }
        }catch(e){error=e;tx.abort()}
      }
      tx.oncomplete=()=>resolve(result)
      tx.onabort=()=>reject(error||tx.error||Error('abort'))
    })
  }
  return {load:(key='main')=>run(key),async save(rev,id,patch,key='main'){
    try{return await run(key,(row,table)=>{
      if(!patch.game?.challenge)return transact(row,space,rev,id,patch,validate)
      // Write the timed round and its matching pointer in the same transaction.
      const {challenge,...story}=patch.game
      const slot='day/'+challenge.day
      const main=transact(row,space,rev,id,{...patch,game:{...story,roundPointer:{key:slot,day:challenge.day,receipt:id}}},validate)
      const prior=table.get(slot)
      prior.onsuccess=()=>{
        try{
          const cursor=prior.result?.head??0
          table.put(transact(prior.result,space,cursor,id,{game:challenge},validate),slot)
        }catch{table.transaction.abort()}
      }
      return main
    })}
    catch(e){return saveError(e)}
  },close:()=>db.close()}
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
const mod16=(()=>{
const config={sdkKey:"",rewardedGroupId:"",skuNoAds:"",skuAlbum:"",skuWindows:""}
const decorations={H1:'foil',H2:'stamp',H3:'sunset',H4:'copy',H5:'lamp'}
function interrupt(s,reason,now){
  if(!s.interruption){s.interruption=reason;s.anchor=Math.max(now,s.anchor)}
}
function resume(s,now){
  if(!s.interruption)return
  s.exclusion={reason:s.interruption,ms:Math.max(0,now-s.anchor)}
  s.anchor=Math.max(s.anchor,now);s.interruption=null
}
// The host owns a durable, atomic receipt store. No game balance enters this port.
function bridge(host={},options={},now=Date.now){
  const cfg={...config,...options},skus=[cfg.skuNoAds,cfg.skuAlbum,cfg.skuWindows].filter(Boolean)
  const owned=new Set(host.owned||[]),pending=new Set(host.pending||[]),requests=new Set()
  const completed=new Map(),inflight=new Map(),acknowledged=new Set(),refunds=new Map()
  const clean=fn=>{try{fn?.()?.catch?.(()=>{})}catch{}}
  const online=()=>host.online!==false&&globalThis.navigator?.onLine!==false
  let dead=false,blocked=false,retry=0,attempted=false,current=null,shown=false,prices=[],busy=false,stop
  const slot=options.slot||'H1'
  function capabilities(){
    const ok=!!(!dead&&online()&&cfg.sdkKey&&['toss','play','portal'].includes(host.name)&&host.authorized&&host.policy&&host.ageOK&&host.supported)
    const canAds=!!(ok&&host.placement&&host.commitDecoration&&host.loadFullScreenAd&&host.showFullScreenAd&&cfg.rewardedGroupId&&!blocked&&now()>=retry)
    const canPurchase=!!(ok&&host.server?.verifyAndGrant&&host.getProductItemList&&host.createOneTimePurchaseOrder&&host.persistPending&&skus.length)
    return {host:host.name||'disabled',canAds,canPurchase,reason:canAds||canPurchase?'enabled':'disabled'}
  }
  function eligible(ad=true){
    try{
      const c=host.context?.()||{}
      const ready=!dead&&online()&&c.manual&&c.screen==='cabinet'&&c.saved&&c.stamp&&Number.isFinite(c.seconds)&&c.seconds>=900&&!c.daily&&!c.declined
      if(!ad)return ready
      // Host supplies the KST counter and atomically rechecks it at commitment.
      return ready&&!shown&&Number.isSafeInteger(c.completions)&&c.completions>=0&&c.completions<2&&
        (c.lastCompletionAt==null?c.completions===0:Number.isSafeInteger(c.lastCompletionAt)&&now()-c.lastCompletionAt>=60000)
    }catch{return false}
  }
  function cancelPreparation(){
    const p=current
    if(!p)return
    current=null;clearTimeout(p.timer);clean(p.cleanup);p.done('unavailable')
  }
  function failure(e){
    const code=String(e?.code??e)
    if(code==='1003'&&!attempted){retry=now()+60000;attempted=true}
    else blocked=true
    cancelPreparation()
  }
  async function prepareReward(key,id){
    if(!eligible()||current||busy||key!==slot||!Object.hasOwn(decorations,key)||!id||requests.has(id))return 'unavailable'
    const skip=!!cfg.skuNoAds&&owned.has(cfg.skuNoAds)&&capabilities().canPurchase
    if(!capabilities().canAds&&!skip)return 'unavailable'
    requests.add(id)
    return new Promise(done=>{
      const p=current={id,key,done,skip,ready:skip,timer:setTimeout(cancelPreparation,20000)}
      if(skip)return done('ready')
      try{
        const cleanup=host.loadFullScreenAd(cfg.rewardedGroupId,()=>{
          if(current===p){p.ready=true;done('ready')}
        },e=>{if(current===p)failure(e)})
        if(current!==p)clean(cleanup)
        else p.cleanup=cleanup
      }catch(e){failure(e)}
    })
  }
  async function showReward(id){
    const p=current
    if(busy||!p?.ready||p.id!==id)return 'failed'
    if(!eligible()||!(p.skip?capabilities().canPurchase&&owned.has(cfg.skuNoAds):capabilities().canAds)){
      cancelPreparation();return 'failed'
    }
    current=null;clearTimeout(p.timer);clean(p.cleanup)
    busy=shown=true
    let earned=false,failed=false
    async function grant(){
      if(earned||failed||dead)return false
      earned=true
      return !!await host.commitDecoration({id,slot,decoration:decorations[slot],until:slot==='H3'?now()+600000:null})
    }
    try{
      if(p.skip)return await grant()?'earned':'unknown'
      await host.pause?.('ad')
      if(!capabilities().canAds)return 'failed'
      return await new Promise(resolve=>{
        let closed=false,cleanup
        const end=status=>{
          if(closed)return
          closed=true;clearTimeout(timer);stop=null;clean(cleanup);resolve(status)
        }
        stop=()=>{failed=true;end('unknown')}
        const timer=setTimeout(stop,120000)
        try{
          cleanup=host.showFullScreenAd(cfg.rewardedGroupId,event=>{
            if(event==='userEarnedReward'&&!earned&&!failed){
              p.promise=grant().catch(()=>false)
              if(closed)return
            }
            if(event==='dismissed'){
              if(p.promise)p.promise.then(ok=>end(ok?'earned':'unknown'))
              else end('closed')
            }
          },e=>{if(!closed){failed=true;failure(e);end('failed')}})
          if(closed)clean(cleanup)
        }catch(e){failed=true;failure(e);end('failed')}
      })
    }catch{return 'unknown'}
    finally{busy=false;if(!p.skip)clean(()=>host.resume?.())}
  }
  async function listProducts(){
    prices=[]
    if(!capabilities().canPurchase)return []
    try{
      const items=await host.getProductItemList()
      if(!capabilities().canPurchase)return []
      prices=items.filter(x=>skus.includes(x.sku)&&x.localizedPrice&&x.available!==false&&items.filter(y=>y.sku===x.sku).length===1&&
        (x.sku!==cfg.skuNoAds||capabilities().canAds||owned.has(x.sku))).map(({sku,localizedPrice})=>({sku,localizedPrice,owned:owned.has(sku)}))
    }catch{}
    return prices
  }
  async function clearPending(sku){
    if(!pending.has(sku))return
    await host.persistPending([...pending].filter(x=>x!==sku))
    pending.delete(sku)
  }
  async function verify(order,sku){
    const id=order?.orderId
    if(!id||order.refunded||order.sku!==sku||!skus.includes(sku)||refunds.has(id)||!capabilities().canPurchase)return false
    const running=inflight.get(id)
    if(running)return running.sku===sku&&running.promise
    if(completed.has(id)){
      if(completed.get(id)!==sku)return false
      await clearPending(sku)
      return owned.has(sku)
    }
    const promise=Promise.resolve().then(async()=>{
      if(!await host.server.verifyAndGrant(order,sku)||refunds.has(id))return false
      completed.set(id,sku);owned.add(sku)
      await clearPending(sku)
      return true
    })
    inflight.set(id,{sku,promise})
    try{return await promise}finally{inflight.delete(id)}
  }
  async function purchase(sku){
    if(current||!eligible(false)||!capabilities().canPurchase||busy||pending.has(sku)||owned.has(sku)||!prices.some(x=>x.sku===sku)||sku===cfg.skuNoAds&&!capabilities().canAds)return 'rejected'
    busy=true;pending.add(sku)
    try{
      await host.persistPending([...pending]);await host.pause?.('purchase')
      if(!capabilities().canPurchase)return 'pending'
      const status=await host.createOneTimePurchaseOrder(sku,order=>verify(order,sku))
      if(owned.has(sku)&&!pending.has(sku))return 'granted'
      if(['cancelled','rejected'].includes(status)){
        await clearPending(sku);return status
      }
      return 'pending'
    }catch{return 'pending'}
    finally{busy=false;clean(()=>host.resume?.())}
  }
  async function reconcile(){
    let verified=false
    if(capabilities().canPurchase&&!busy){
      busy=true
      try{
        let ok=true
        for(const name of ['getPendingOrders','getCompletedOrRefundedOrders']){
          let cursor
          const seen=new Set()
          do{
            if(!capabilities().canPurchase||seen.size>=100||seen.has(cursor))throw Error('cursor')
            seen.add(cursor)
            const page=await host[name](cursor)
            for(const o of page.items){
              if(!skus.includes(o.sku))continue
              const {orderId:id,sku}=o
              if(!id||completed.has(id)&&completed.get(id)!==sku||refunds.has(id)&&refunds.get(id)!==sku){ok=false;continue}
              if(refunds.has(id))continue
              if(o.refunded){
                if(!await host.server.verifyRefund(o)){ok=false;continue}
                refunds.set(id,sku);completed.delete(id)
                if(![...completed.values()].includes(sku))owned.delete(sku)
                await clearPending(sku)
              }else if(!await verify(o,sku))ok=false
              else if(name==='getPendingOrders'&&!acknowledged.has(id)){
                if(await host.completeProductGrant(id)===false)ok=false
                else acknowledged.add(id)
              }
            }
            cursor=page.next
          }while(cursor)
        }
        for(const sku of pending)if(owned.has(sku))await clearPending(sku)
        verified=ok&&pending.size===0&&capabilities().canPurchase
      }catch{}finally{busy=false}
    }
    return {owned:[...owned],pending:pending.size,verified}
  }
  return {capabilities,prepareReward,showReward,cancelPreparation,listProducts,purchase,restore:reconcile,reconcile,
    dispose(){dead=true;stop?.();cancelPreparation();prices=[]}}
}

return {config,decorations,interrupt,resume,bridge}
})();
const mod17=(()=>{
const { storage,namespace,preferences }=mod15
const { createAudio }=mod13
const { renderer,navBar,gesture,button }=mod6
const { bridge }=mod16

async function boot(game){
  const $=id=>document.getElementById(id)
  const sound=(game.audio||createAudio)(),payments=bridge(),art=(game.renderer||renderer)($('canvas'),$('live'),globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')||{matches:true})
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
  document.addEventListener('keydown',e=>{if(e.key==='Escape')queue(()=>action('back',''))})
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
    clearInterval(timer);payments.dispose();sound.dispose();art.dispose();pipeline.then(()=>db.close?.())
  }})
  window.addEventListener('pageshow',e=>{if(e.persisted&&hidden)queue(resume)})
  window.addEventListener('blur',release)
  if(!document.hidden)await queue(resume)
  timer=setInterval(()=>{if(!hidden&&!stopped)queue(progress)},100)
  if(game.pwa&&location.protocol!=='file:'&&'serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})
}

return {boot}
})();
const mod18=(()=>{
const { companies }=mod0
const { roll }=mod2
const { quote,applyJournal,unlock,net,weight,ceilDiv,MAX_PRICE,fee }=mod1
const { offering,allocate,open }=mod5
const { record,sample,coach }=mod4

const clamp=(lo,hi,v)=>Math.min(hi,Math.max(lo,v))
function macro(cycle,sector,ref,price,theme){
  return [20,clamp(-60,60,Number((ref-price)*1000n/ref)),sector<3?-45:-15,sector===theme?70:0][cycle]
}
const catalyst=(grade,h,flip)=>grade==='A'?600*h:grade==='B'?350*h:(flip?-250:250)*h
function headline(s,special=false) {
  const e=special?1000000000+s.k:s.tick/30
  const target=s.offer?.id
  const id=special||s.phase>=60&&target!=null?target:Object.keys(s.prices).map(Number)
    .filter(n=>n!==s.control&&n!==target).sort((a,b)=>s.prices[b].listed-s.prices[a].listed||a-b)[0]
  if(id==null) return
  const grade='ABC'[e%(s.crew>=4?3:s.crew>=2?2:1)]
  const h=roll(s,5,e,2)?1:-1,delay=special?20:15+roll(s,4,e,16)
  const news={e,id,grade,h,t:s.tick,at:s.tick+5*Math.ceil(delay/5),term:grade==='A'?29:grade==='B'?49:30}
  s.queue.push(news)
  return news
}
function trade(s,q){
  if(!q||!Number.isInteger(q.id)||!companies[q.id])return false
  const {id,kind,qty,price}=q
  const fresh=quote(s,id,kind,qty)
  if(!fresh||['price','charge','version','cash','held','seq','delta'].some(k=>fresh[k]!==q[k])) return false
  const p=s.positions[id],bar=s.prices[id],n=net(s),free=s.cash
  const event=s.queue.findLast(e=>e.id===id)
  if(event?.grade==='C'&&event.h===(kind==='buy'||kind==='cover'?1:-1)) event.followed=true
  applyJournal(s,fresh.delta);s.seq++
  if(fresh.next)s.positions[id]=fresh.next
  else delete s.positions[id]
  if(fresh.normal&&s.study.feePass)s.study.feePass=0
  s.realized+=fresh.realized??0n
  if(kind==='sell'&&s.receipt?.id===id&&s.receipt.k===s.k&&s.phase<90){
    s.receipt.sold+=qty;s.receipt.actual+=fresh.delta
  }
  record(s,{kind,company:id,sector:companies[id].i,qty,price,fee:fresh.charge,realized:fresh.realized,
    avgBefore:p&&!p.short?p.cost/p.qty:null,cheaper:!!p&&!p.short&&p.cost>price*p.qty,
    price15sAgo:bar.history.findLast(c=>c.t<=s.tick-15)?.close??null,freeBefore:free,netBefore:n,
    weightBefore:weight((p?.qty||0n)*price,n),weightAfter:weight((fresh.next?.qty||0n)*price,net(s)),
    headlineId:event?.e??null,sourceGrade:event?.grade??null})
  if(kind==='sell'&&qty===1n)unlock(s,2)
  if(kind==='buy'&&new Set(Object.keys(s.positions).map(x=>companies[x].i)).size>=3)unlock(s,8)
  return true
}
function candle(open,values) {
  return {open,high:values.reduce((a,b)=>a>b?a:b,open),low:values.reduce((a,b)=>a<b?a:b,open),close:values.at(-1)??open}
}
function reprice(s) {
  const due=s.queue.filter(e=>e.at<=s.tick)
  s.queue=s.queue.filter(e=>e.at>s.tick)
  const contributions=Array(6).fill(0n)
  for(const key of Object.keys(s.prices)) {
    const id=+key,b=s.prices[id],sector=companies[id].i
    if(id===s.control||s.offer?.id===id&&s.phase<=60) continue
    const causes=due.filter(e=>e.id===id).map(e=>{
      const correction=e.grade==='C'&&!!roll(s,6,e.e,2),bp=catalyst(e.grade,e.h,correction)
      const item={...e,bp,correction}
      record(s,{kind:'news',company:id,sector,headlineId:e.e,sourceGrade:e.grade,correction,item})
      if(correction&&e.followed)coach(s,s.runId+'c'+e.e,{4:true})
      return item
    })
    const mood=macro(s.cycle,sector,b.ref,b.price,s.theme)
    const bp=clamp(-1500,1500,causes.reduce((a,e)=>a+e.bp,mood))
    const raw=b.price*BigInt(10000+bp)/10000n
    const price=raw<b.lower?b.lower:raw>b.upper?b.upper:raw
    const c={...candle(b.price,[price]),t:s.tick,causes,bp,mood,raw}
    b.history.push(c)
    if(b.history.length>36)b.history.shift()
    const p=s.positions[id]
    if(p){contributions[sector]+=(price-b.price)*p.qty*(p.short?-1n:1n);p.price=price}
    b.price=price
  }
  if(contributions.some(x=>x>0n)&&contributions.some(x=>x<0n)&&contributions.reduce((a,x)=>a+x)>contributions.reduce((a,x)=>a<x?a:x))
    coach(s,s.runId+'d'+s.tick,{5:true})
  if(s.receipt?.k===s.k&&s.phase<=90){
    const r=s.receipt,gross=r.sold*s.prices[r.id].price
    r.comparison=gross-fee(gross,20-s.meta.skills[3]*5)
    if(s.phase===90&&!r.sold&&s.positions[r.id]) unlock(s,3)
  }
  sample(s)
}
function settleShorts(s) {
  for(const [key,p] of Object.entries(s.positions))if(p.short) trade(s,quote(s,+key,'cover',p.qty))
}
function stepMarket(s,tick=s.tick+1){
  if(s.finished||s.quiz||!s.crew||tick!==s.tick+1||s.daily&&tick>=300)return false
  s.tick=tick;s.phase=tick%120;s.k=Math.floor(tick/120)
  if(!s.phase) {
    s.cycle=(s.day+s.k)%4;s.theme=roll(s,7,s.k,6)
    for(const b of Object.values(s.prices)){
      b.ref=b.price;b.lower=ceilDiv(b.ref*7n,10n)
      b.upper=b.ref*13n/10n
      if(b.upper>MAX_PRICE)b.upper=MAX_PRICE
    }
    s.offer=offering(s,s.k)
  }
  if(s.phase===45){allocate(s);if(s.offer)headline(s,true)}
  if(s.phase===60)open(s)
  if(tick%30===0)headline(s)
  if(tick>0&&tick%5===0){s.version++;reprice(s)}
  if(s.phase===119)settleShorts(s)
  return true
}

return {clamp,macro,catalyst,headline,trade,candle,settleShorts,stepMarket}
})();
const mod19=(()=>{
const { dayKey,roll }=mod2
const { companies }=mod0
const { bar,cancel }=mod5
const { quote,unlock,salary,hire }=mod1
const { stepMarket,trade,settleShorts }=mod18
const { offerQuiz,summarize,coach }=mod4

function createRun(now,daily=false,runId=1){
  const day=dayKey(now)
  const s={pack:'ipo',runId,day,salt:daily?0:runId,daily,age:daily?12:-1,tick:-1,phase:0,k:0,version:0,anchor:now,start:now,
    cash:daily?100000n:0n,book:0n,escrow:0n,excluded:0n,realized:0n,seq:0,crew:daily?12:0,positions:{},prices:{},queue:[],events:[],
    meta:{skills:[0,0,0,0,0],seals:0,seen:{},archive:{},titles:[],editions:[],days:{},cycles:[]},
    study:{day:-1,popDay:-1,popCount:0,earnedDays:[],read:[],terms:[],due:{},wrong:{},nextAt:300,feePass:0,awardedIds:[]},
    behavior:{eligibleBuys:0,chase:0,cheaperAdds:0,concentrated:0,cashBpSum:0n,cashN:0,diversityBpSum:0n,diversityN:0}}
  if(daily){
    for(let i=1;i<36;i+=6)s.prices[i]=bar(BigInt(companies[i].price))
    stepMarket(s)
  }
  return s
}
function recruit(s,n=s.crew){
  if(!hire(s,n))return false
  if(s.crew===1)stepMarket(s)
  return true
}
function advance(s,now,en=false) {
  if(s.daily||s.quiz||s.challenge||s.age<0)return
  salary(s)
  if(s.age===12)coach(s,'intro',{0:true})
  if(s.crew)stepMarket(s)
  offerQuiz(s,dayKey(now),en)
}
function finish(s,parent){
  if(!s.daily||s.finished||s.tick!==299)return false
  cancel(s,true);settleShorts(s)
  for(const [id,p] of Object.entries(s.positions)) trade(s,quote(s,+id,'sell',p.qty))
  s.tick=300
  const bp=Number((s.cash-100000n)*10000n/100000n)
  const days=parent.meta.days,first=days[s.day]===undefined
  if(first)days[s.day]=bp
  const count=Object.keys(days).length
  unlock(parent,17)
  if(count>=5)unlock(parent,18)
  if(count>=30)unlock(parent,19)
  return s.finished={day:s.day,bp,first,title:count>=30?19:count>=5?18:17,report:summarize(s)}
}
function syncDaily(parent,now){
  const s=parent.challenge
  if(!s||s.finished)return
  const end=Math.min(300,Math.floor((now-s.start)/1000))
  while(s.tick<Math.min(end,299))stepMarket(s)
  if(end===300)finish(s,parent)
}
function redactShare(result,en=false){
  const stamp=new Date(result.day*86400000).toISOString().slice(0,10)
  const label=(en?['Midnight post','Five editions','Old press']:['자정 배달','닷새치 신문','오래된 활판'])[result.title-17]||(en?'Courier':'첫 배달부')
  return [en?'5 minute simulation':'가상 시장 5분 기록',stamp,label,(result.bp/100).toFixed(2)+'%',en?'Local practice result.':'기기에서 계산한 연습 기록이에요.'].join(' · ')
}

return {createRun,recruit,advance,finish,syncDaily,redactShare, dayKey,roll }
})();
const mod20=(()=>{
const { createRun }=mod19
const { applyJournal,unlock,credit }=mod1
const { summarize }=mod4

const caps=[3,2,1,4,2]
function awards(s) {
  const ids=Object.keys(s.meta.seen)
  if(ids.length>=6)unlock(s,14)
  if(new Set(ids.map(x=>Math.floor(+x/6))).size===6)unlock(s,15)
  if(ids.length===36)unlock(s,16)
  if(new Set(s.meta.editions.map(x=>x.split)).size===2)unlock(s,24)
  if(s.meta.cycles.length===4)unlock(s,23)
}
function tender(s,id){
  if(!Number.isInteger(id)||s.daily||s.crew!==12||s.book||s.cash<20400000n||!s.meta.seen[id]||s.positions[id]||s.pending||s.offer?.id===id&&s.phase<90)return false
  applyJournal(s,-20400000n)
  s.book=20400000n;s.control=id;s.ready=s.age+90;unlock(s,11)
  delete s.prices[id]
  s.queue=s.queue.filter(e=>e.id!==id)
  if(s.offer?.id===id)s.offer=null
  return true
}
function issue(s,split) {
  if(!s.book||s.age<s.ready||s.cash<12000000n||s.issued||![80,40].includes(split))return false
  applyJournal(s,-12000000n);s.issued=split;unlock(s,12)
  s.meta.editions.push({id:s.control,split,runId:s.runId})
  awards(s)
  return true
}
function spendSeal(s,index) {
  if(s.daily||!s.meta.seals||!Number.isInteger(index)||!(s.meta.skills[index]<caps[index]))return false
  s.meta.skills[index]++;s.meta.seals--
  // An unspent seal bought on the reset screen applies to that fresh start.
  if(index===0&&s.runId>1&&s.crew===0)credit(s,1000n)
  return true
}
function exit(s,runId,now) {
  if(s.daily||!s.issued||runId!==s.runId||s.exited)return null
  s.exited=true
  const next=createRun(Math.max(now,s.anchor),false,runId+1)
  next.meta=structuredClone(s.meta);next.meta.seals+=2
  next.study={...structuredClone(s.study),feePass:0,nextAt:300}
  next.age=12;next.cash=4600n+1000n*BigInt(next.meta.skills[0])
  next.previous=summarize(s);next.paper=s.paper
  unlock(next,13)
  return next
}

return {caps,awards,tender,issue,spendSeal,exit}
})();
const mod21=(()=>{
const { companies,crew,titles,sources }=mod0
const { catalog,summarize,prompts }=mod4
const { preview }=mod5
const { compact,quote,formatWon,net,weight,rate,bonus,cost }=mod1
const { caps }=mod20
const { dayKey }=mod2
const { redactShare }=mod19
const { button,main,card,row,note,escapeHTML }=mod6
const { drawBars,postArt,sparkline }=mod12

function screen(root,u,now){
  const s=root.challenge||root,en=root.options.en,t=(ko,eng)=>en?eng:ko
  const money=x=>formatWon(x,en),exact=x=>x.toLocaleString('en-US')+t(' 게임 원',' credits')
  const d=dayKey(now),all=catalog(d,en)
  const company=id=>en?companies[id].id+' · '+['Tech','AI','Space','Food','Bio','Energy'][companies[id].i]:companies[id].name
  const percent=x=>x==null?'…':(x/100).toFixed(2)+'%'
  const hint=t('교육용 모의 게임이에요. 투자를 권하거나 수익과 배정을 보장하지 않아요.','Educational simulation. No investment advice. Returns and allocations are never assured.')
  const view={intro:s.age<12,hint,art:postArt,tabs:s.daily?['5 min',t('청약','Offer'),t('시장','Trade'),t('기록','Log'),t('규칙','Help')]:[t('우편국','Post'),t('청약','Offer'),t('시장','Trade'),t('팀','Team'),t('도감','Notes')]}
  const back=button('back',t('돌아가기','Back'))
  const term=(num,label)=>s.daily?label:button('term',label,'Q'+String(num).padStart(2,'0'),'term')
  function tip(id){
    if(!prompts[id])return ''
    const [n,ko,check,eng,verify]=prompts[id]
    const c=all.find(item=>item.termId==='Q'+String(n).padStart(2,'0'))
    return '<aside class="tip">'+note(t(ko,eng))+note(t('확인할 점 · ','Check · ')+t(check,verify))+(c?term(n,c.term):'')+'</aside>'
  }
  const info=c=>note(c.lines[0])+note(c.lines[1])+note(t('근거 ','Source ')+c.sourceKey+' · '+(en?c.topic:sources[c.sourceKey].map(x=>x[0]).join(' / '))+' · '+c.validThrough)
  const quiz=(c,extra='')=>c?card(c.term,info(c)+extra+note(t('확인 문제 · ','True or false · ')+c.statement)+row(button('answer',t('참','True'),c.id+'1'),button('answer',t('거짓','False'),c.id+'0'))):card(t('다음 문제를 준비하고 있어요.','No current question.'))
  function report(r){
    const stat=(m,rate=false)=>!m.total?t('아직 비교할 기록이 없어요.','No samples yet.'):m.total<5?m.total+t('건',' samples'):(rate?'':m.n+'/'+m.total+' · ')+percent(m.bp)
    return card(t('행동 복기','Your decisions'),note(t('15초간 5% 이상 오른 뒤 매수 ','Bought after +5% in 15s ')+stat(r.chase))+note(t('평단 아래 추가 매수 후 비중 40% 이상 ','Added below cost to 40% or more ')+stat(r.loss))+
      note(t('분산도 ','Diversity ')+stat(r.diversity,true))+note(t('현금 평균 / 종료 ','Cash mean / end ')+stat(r.cash,true)+' / '+percent(r.end))+
      note(t('마지막 매수 전후 비중 ','Last buy weight ')+percent(r.before)+' / '+percent(r.after))+note(t('실현 손익 ','Realized ')+exact(r.realized))+
      note(t('이 기기의 게임 기록이에요. 행동만으로 불안이나 손실회피 성향을 알 수 없어요.','Local play only. A trade cannot reveal a motive.')))
  }
  const clocks=['08:59:57','08:59:58','08:59:59']
  function intro(){
    if(s.age<0)return '<h1>'+t('따상 개미 키우기','IPO Ant Tycoon')+'</h1>'+main('start',t('첫 배달로 두 주 받기','Deliver for two shares'))
    const p=s.paper,price=s.age<5?1000n:s.age<8?2000n:2600n
    view.slip='<span>' +money(p.early?2000n:price)+'</span><span>'+money(price)+'</span>'
    return '<h2>'+t('연습 장면이에요. 두 주를 받았어요.','Practice · Two shares delivered.')+'</h2>'+
      note(t('배달비 2,000원으로 1,000원짜리 두 주를 샀어요.','2,000 credits bought two at 1,000.'))+
      (s.age>=2?note(t('두 번째 우편함이 열렸어요.','The second mailbox opened.')+' '+(clocks[s.age-2]||'09:00')):'')+
      (s.age<5?note(t('첫 거래까지 ','Opening in ')+(5-s.age)+'s'):s.age<8?
        main('early',p.early?t('한 주를 남겼어요.','One left'):t('한 주 팔기','Sell one'),'2000',p.early):
        note(p.early?t('두 장의 차액은 600원이에요.','The gap is 600 credits.'):t('두 장 모두 2,600원이에요.','Both are now 2,600.'))+
        main('late',p.left?t('남은 주권 정산하기','Settle the rest'):money(p.total),'2600',!p.left))
  }
  if(view.intro){view.html=intro();return view}
  view.status='<b title="'+exact(net(s))+'">'+t('순자산 ','Net ')+compact(net(s),en)+'</b><br>'+t('현금 ','Free ')+compact(s.cash,en)+(s.daily?' · '+(300-s.tick)+'s':' · +'+compact(rate(s),en)+'/s')
  const o=s.offer,x=s.allocation,r=s.receipt,st=s.study
  const cycles=en?['Bull','Range','Rate shock','Theme']:['불장','박스권','금리 쇼크','테마 광풍']
  const menu=()=>row(button('brief',t('오늘의 브리핑','Briefing')),button('daily',t('5분 도전','5 min run')))
  function home(){
    const p=s.paper,n=s.paperNews
    if(s.daily)return card(t('가상 시장 5분 기록','Five minute market'),note(t('실제 시간 300초가 지나면 모두 정산해요. 다른 화면에서도 시간이 흘러요.','All positions close after 300 real seconds, even in the background.'))+main('tab',t('시장 열기','Open market'),2))
    if(!s.crew)view.slip='<span>'+money(p.early?2000n:2600n)+'</span><span>'+money(2600n)+'</span>'
    const deliveries=s.deliveries||0,target=s.route1?90:30
    const route=s.route2?'':('<div class="meter">'+t('배달 도장 ','Stamps ')+deliveries+'/'+target+' · +'+money(s.route1?3000n:1200n)+
      (s.route1&&!s.crew?t(' · 고용 후 계속',' · Hire to continue'):'')+
      '<progress aria-label="'+t('배달 도장','Stamps')+'" value="'+deliveries+'" max="'+target+'"></progress></div>')
    return (n?card(t('복귀 신문 · 1면','Welcome back'),note(t('문을 닫은 동안에도 배달은 계속됐어요.','Deliveries continued.'))+
      note(n.elapsed+'s · '+n.seconds+'s x '+money(n.per)+' x '+(100+10*n.level)+'% = '+exact(n.paid))+
      note(t('제외 시간 ','Excluded ')+(n.elapsed-n.seconds)+'s · '+(n.pending?t('신청 대기','Reserved'):t('대기 주문이 없어요.','No orders')))+button('paper',t('신문 접기','Fold'))):'')+
      (s.previous?report(s.previous)+button('dismiss',t('복기 접기','Fold report')):'')+
      (s.crew<12?main('hire',t('다음 고용 ','Next hire ')+money(cost(s.crew))+' · '+Math.max(0,Math.ceil(Number(cost(s.crew)-s.cash)/Number(rate(s))))+'s',s.crew,s.cash<cost(s.crew)):main('tab',t('인쇄소로 가기','Visit the press'),3))+
      row(button('hold',t('꾹 배달 +5','Hold +5')),button('toggle',s.toggle?t('배달 끄기','Stop'):t('배달 이어 가기','Keep delivering'),' ',s.toggle?'active':''))+route+
      (s.crew&&o?main('tab',company(o.id)+' · '+(s.phase<45?t('청약 마감까지 ','Closes in ')+(45-s.phase)+'s':s.phase<60?t('개장까지 ','Opens in ')+(60-s.phase)+'s':t('시초가 ','Open ')+money(o.open)),1):'')+
      menu()+card(t('첫 전표','First slip'),note(p.early?t('한 장을 남긴 덕에 600원이 더 생겼어요.','Holding one added 600.'):t('두 장 모두 마지막 값으로 팔았어요.','Both sold at the final price.'))+
      '<strong>'+money(p.total)+'</strong>'+note(t('다른 선택 ','Other choice ')+money(p.early?5200n:4600n))+
      note(exact(s.cash)+' · '+t('기업과 돈은 모두 게임 속에만 있어요. 실제 돈으로 바꿀 수 없어요.','Credits have no cash value.')))+
      (s.lastPaper?button('reopen',t('신문 다시 보기','Read again')):'')+button('help',t('게임 규칙','Help'))
  }
  function offer(){
    if(!s.crew)return card(t('첫 동료와 함께 열려요.','Hire your first teammate.'))
    if(!o)return card(t('이번에는 새 청약이 없어요.','No new offer.'),main('tab',t('시장 보기','Open market'),2))
    const n=s.phase,P=o.P
    const risk=o.H>=70?t('과열 점수가 높아요.','High heat.'):o.L<30?t('확약 비율이 낮아요.','Low commitment.'):t('확약이 있어도 가격은 내려갈 수 있어요.','Prices can fall even with commitments.')
    const label=company(o.id)+' · '+money(P)+' · '+t(companies[o.id].product,'Edition '+(o.k+1))
    const skill=s.meta.skills[1]
    return card(label,note(t('경쟁률 ','Demand ')+o.D+':1 · '+t('확약 ','Pledged ')+o.L+'% · '+t('과열 ','Heat ')+o.H+' · '+t('유통 가능 ','Float ')+o.float+'%')+
      (n<45?note(t('분석 · ','Analysis · ')+risk+' '+t('게임에서는 확약을 뺀 나머지를 유통 가능 물량으로 봐요.','The game treats all unpledged units as float.'))+note(t('마감까지 ','Closes in ')+(45-n)+'s')+row(button('bid',t('균등 2주','Equal x2'),'equal'),button('bid',t('비례','Pro rata'),'pro','',s.crew<4))+
       (s.pending?note(t('묶인 돈 ','Deposit ')+money(s.escrow))+button('cancel',t('취소하고 돌려받기','Cancel and refund'),o.k):'')+
       note(t('균등 12주 / ','Equal 12 / ')+o.N+t('명 · 내 순번 ',' people · position ')+(Math.max(0,o.r-s.meta.skills[2])+1)+t(' · 비례 20주, 다른 신청 ',' · Pro rata 20, others ')+o.Q):
       (x?.k===s.k?note(t('배정 ','Allocated ')+x.qty+t('주 · 차액 ',' · Settlement ')+exact(x.refund)):'')+
       (n<60?'<strong>'+(clocks[n-57]||t('개장까지 ','Opens in ')+(60-n)+'s')+'</strong>':
       note('09:00 · '+exact(o.open)+' · '+percent(weight(o.open-P,P)))+main('select',t('매도 시점 고르기','Watch or sell'),o.id)))+
      (s.meta.editions.length?note(s.meta.editions.at(-1).split===80?t('이번에는 신청 인원을 먼저 봐요.','Compare applicant counts.'):t('묶이는 돈부터 확인해요.','Compare deposits first.')):'')+
      (skill?note('8000 + '+2000*o.D+' + '+150*o.L+' − '+120*o.H+' bp'):'')+(skill>1?note(t('과열 10점마다 1,200bp를 빼요.','Every ten heat points subtract 1,200 bp.')):'')+
      row(term(3,t('수요예측','Demand')),term(10,t('의무보유확약','Lockup')),term(13,t('유통물량','Float'))))
  }
  function bid(){
    const b=u.slot===s.k&&preview(s,u.bid,u.bid==='equal'?'2':String(u.pro))
    return card(t('청약 확인','Review'),(u.bid==='pro'?row(button('pro','−1',-1),button('pro','+1',1),button('pro','+10',10))+note(u.pro+t('주',' shares')):'')+
      (b?note(t('신청하면 묶이는 돈 ','Deposit ')+exact(b.deposit))+note(t('더 낼 수 있는 돈 ','Extra due up to ')+exact(b.extra))+note(t('남는 돈 ','Free ')+exact(b.cash))+
      note(t('배정 한도 ','Allocation cap ')+b.max)+main('apply',t('신청 확정','Confirm'),b.k):s.coach?.id===7&&s.age-s.coach.tick<12?tip(7):note(t('마감 시각과 금액을 확인해 주세요.','Check time and funds.')))+back)
  }
  function news(e){
    return company(e.id)+' · '+e.grade+' '+(e.h>0?'▲':'▼')+' '+t(companies[e.id].product,['Product','Outlook','Report']['ABC'.indexOf(e.grade)])+
      t(e.grade==='A'?' 공시':e.grade==='B'?' 금리 전망':' 미확인 소문',e.grade==='C'?' · rumor':'')+' '+(e.bp!=null?(e.correction?t('정정 ','Revised '):'')+e.bp+' bp':(e.at-s.tick)+'s')
  }
  function market(){
    const ids=Object.keys(s.prices).map(Number).filter(i=>i!==o?.id||s.phase>=60)
    const id=ids.includes(u.id)?u.id:ids.at(-1),b=s.prices[id],p=s.positions[id]
    if(!b)return offer()
    const bars=b.history.slice(-12),c=bars.at(-1)
    view.art='';view.bars=true;view.draw=(ctx,w,h,a)=>drawBars(ctx,w,h,bars,root.options.light,a)
    view.alt='O '+c.open+' H '+c.high+' L '+c.low+' C '+c.close
    const change=weight(b.price-b.ref,b.ref)
    const arrows=change>0?'▲ +':change<0?'▼ ':'＝ '
    const pick=(k,label)=>button('quote',label,id+'-'+k+'-'+u.qty)
    return sparkline(bars,view.alt)+'<h2>'+company(id)+' · '+money(b.price)+' <span class="'+(change>0?'up':change<0?'down':'')+'">'+arrows+percent(change)+'</span></h2>'+
      note(cycles[s.cycle]+' · '+(p?(p.short?t('빌림 ','Borrowed '):t('보유 ','Held '))+p.qty+(p.short?' · '+money(p.lock):' · '+money(p.cost/p.qty)):'')+' · '+u.qty+t('주 선택',' selected'))+
      s.queue.map(e=>'<div class="bulletin">'+news(e)+'</div>').join('')+
      (c.causes.length?note(c.causes.map(news).join(' / ')):'')+
      row(button('qty',t('한 주','One'),1),button('qty',t('절반','Half'),Math.max(1,Math.floor(Number(p?.qty||0n)/2))),button('qty',t('전부','All'),Number(p?.qty||1n)),button('qty','+5',Math.min(1000000,u.qty+5)))+
      (p?.short?main('quote',t('되사기','Cover'),id+'-cover-'+p.qty):row(pick('buy',t('매수','Buy')),pick('sell',t('매도','Sell'))))+
      (s.crew>=7&&!p?pick('short',t('공매도 연습','Practice short')):'')+
      button('candle',t('최근 캔들','Latest bar'),bars.length-1)+
      (r&&r.sold?card(t('첫 30초','First 30s'),note(t('판 금액 ','Sold ')+money(r.actual)+t(' · 보유했다면 ',' · Held ')+money(r.comparison))):'')+
      row(...ids.map(i=>button('select',company(i),i,i===id?'active':'')))+
      (s.daily?'':row(term(29,t('공시','Filing')),term(30,t('정정','Correction')),term(38,t('평단','Average'))))
  }
  function team(){
    const names=en?['Seed','Demand','Queue','Fee','Offline']:['시작금','수요예측','잔여 순번','수수료','복귀 소득']
    return (s.crew<12?main('hire',t('고용 ','Hire ')+money(cost(s.crew)),s.crew,s.cash<cost(s.crew)):
      s.issued?card(t('발행을 마쳤어요.','Printed!'),main('exitAsk',t('엑시트 살펴보기','Review exit'))):
      s.book?card(t('인쇄소 준비 ','Press ready in ')+Math.max(0,s.ready-s.age)+'s',note(t('발행비 1,200만원 · 균등 / 비례','12M fee · equal / proportional'))+row(...[80,40].map(n=>button('issue',n+' / '+(100-n),n,'',s.age<s.ready||s.cash<12000000n)))):
      card(t('51칸 인수 · 2,040만원','51 votes · 20.4M'),note(t('보유와 대기 주문을 정리해 주세요.','Close holdings and pending orders first.'))+
       row(...Object.keys(s.meta.seen).map(i=>button('tender',company(i),i)))))+
     card(t('인장 ','Seals ')+s.meta.seals,row(...names.map((x,i)=>button('skill',x+' '+s.meta.skills[i]+'/'+caps[i],i,'',!s.meta.seals||s.meta.skills[i]>=caps[i]))))+
     crew.map(([name,prop,job],i)=>card((s.crew>i?'✓ ':'')+t(name+' · '+prop,['Mocha','Sol','Dot','Fold','Bean','Nest','Kan','Pick','Chestnut','Loom','Wheat','Wing'][i]),note(t(job,['Market','Analysis','Event marks','Pro rata','Cost check','Exposure','Short drill','Press','Capacity','Repairs','Drafts','Relisting'][i]))+money(cost(i))+' · +'+money(cost(i)/200n)+'/s')).join('')
  }
  function notes(){
    return card(t('금융 노트 ','Field notes ')+st.terms.length+' · +'+bonus(s)+'%',menu()+row(button('log',t('사건 복기','History')),button('badges',t('칭호','Titles')+' '+s.meta.titles.length+'/24'),button('book',t('기업','Firms')+' '+Object.keys(s.meta.seen).length+'/36')))+
    (st.tips?.length?card(t('내 선택에서 배운 점 ','From your plays ')+st.tips.length,st.tips.slice().reverse().map(tip).join('')):'')+
    row(...all.map(c=>button('term',(st.terms.includes(c.termId)?'✓ ':'')+c.term,c.id)))+
    note(t('읽은 문제 ','Read ')+st.read.join(' · '))+row(...st.read.map(id=>button('review',id,id)))
  }
  function log(){
    return report(summarize(s))+s.events.slice(-30).reverse().map(e=>note(e.tick+'s · '+(e.item?news(e.item):company(e.company)+' '+t(({sell:'매도',buy:'매수',allot:'배정',open:'개장',short:'공매도',cover:'되사기'})[e.kind],e.kind)+' '+(e.qty??'')+' x '+money(e.price)+(e.realized!=null?' · '+exact(e.realized):'')))).join('')
  }
  function dialog(){
    switch(u.dialog){
      case 'analysis':return back+offer()
      case 'detail':return back+market()
      case 'help':return card(t('게임 규칙','Rules'),note(hint)+note(t('게임에서 공모가의 2.6배 이상으로 열리면 따상 표시가 나와요. 일반 체결 비용은 0.2%부터 시작해요.','The game marks opens at 2.6 times the offer or higher. Standard fees start at 0.2%.'))+note(t('균등은 12주를 신청자 수로 나눈 뒤 남는 주식을 앞 순번부터 나눠요. 비례는 20주에 전체 신청 중 내 수량 비중을 곱해요. 소수점 아래는 버리고 낼 수 있는 만큼만 받아요.','Split 12 equally and assign remainders in queue order. Pro rata gives 20 times your volume share, rounded down. Funds cap allocations.'))+back)
      case 'bid':return bid()
      case 'order':{
        const q=u.quote,p=s.positions[q.id]
        const current=quote(s,q.id,q.kind,q.qty)
        const valid=current&&q.version===current.version&&q.held===current.held&&q.seq===current.seq&&q.charge===current.charge
        return card(company(q.id)+' · '+t(({buy:'매수',sell:'매도',short:'공매도',cover:'되사기'})[q.kind],q.kind),note(q.qty+' x '+exact(q.price)+t(' · 비용 ',' · Fee ')+exact(q.charge))+
          note(t('현금 변동 ','Cash change ')+exact(q.delta))+(q.realized!=null?note(t('실현 손익 ','Realized ')+exact(q.realized)):'')+
          (q.kind==='buy'?note(t('평단 ','Average ')+money(q.next.cost/q.next.qty)+' · '+percent(weight((p?.qty||0n)*q.price,net(s)))+' / '+percent(weight(q.next.qty*q.price,net(s)-q.charge))):'')+
          (q.lock?note(t('담보 ','Collateral ')+exact(q.lock)+t(' · 최대 손실 ',' · Max loss ')+exact(q.lock+q.charge)):'')+
          (valid?main('execute',t('체결 확인','Confirm'),q.version):note(t('가격이 바뀌었어요. 다시 선택해 주세요.','Quote changed. Please select again.')))+back)
      }
      case 'exit':return card(t('새 회차로 갈까요?','New run?'),note(exact(s.cash)+' · '+s.crew+t('명과 보유분이 초기화돼요. 도감과 스킬은 남아요.',' teammates and positions reset. Collections and skills remain.'))+
        note(t('새 시작금 ','New cash ')+exact(4600n+1000n*BigInt(s.meta.skills[0])))+row(button('back',t('이번 회차 더 하기','Continue')),button('exit',t('새 회차 시작하기','New run'),s.runId)))
      case 'brief':return quiz(catalog(d,st.catalog===2).find(c=>c.id===st.cardId),note('KST · '+Math.ceil(((d+1)*86400000-32400000-now)/60000)+' min · '+money(st.reward||0n)))+back
      case 'term':case 'review':{
        const c=all.find(c=>c.id===u.term)
        return (c?card(c.term,info(c)+(u.dialog==='review'?note(t('복습 문제 ','Review ')+c.statement+' · '+(c.truth?'O':'X')):'')):note(t('검토 기한이 지났어요.','Review period ended.')))+back
      }
      case 'answer':return card(u.result.correct?t('맞았어요.','Correct.'):t('다시 읽어 보세요.','Read the clues again.'),u.result.lines.map(note).join('')+note('+'+money(u.result.paid))+back)
      case 'log':return back+log()
      case 'badges':return back+titles.map(([id,name,condition],i)=>note((s.meta.titles.includes(i+1)?'✓ ':'◇ ')+id+' '+t(name+' · '+condition,['Courier','Half slip','Wait','Equal','Pro rata','Correction','Compare two events','Three sectors','Read return','Full crew','Control','Publish','Second run','Six firms','Six sectors','All firms','Daily','Five days','Thirty days','Ten terms','Fifty terms','Review','Four cycles','Both editions'][i]))).join('')
      case 'book':return back+companies.map((c,i)=>{const file=s.meta.archive[i];return card((s.meta.seen[i]?'✓ ':'◇ ')+company(i),t(c.product,c.id)+(file?.news?note(news(file.news.item)):'')+(file?.correction?note(news(file.correction.item)):''))}).join('')
      case 'candle':return card('OHLC',note(u.bar.open+' / '+u.bar.high+' / '+u.bar.low+' / '+u.bar.close)+note((u.bar.mood??0)+' bp · '+u.bar.t+'s')+u.bar.causes.map(e=>note(news(e))).join('')+back)
    }
  }
  if(!s.daily&&s.crew&&u.tab!==2&&!u.dialog){
    view.slip='<span>'+t('우편국 ','Post ')+s.crew+'/12</span><span>'+t('발행 ','Editions ')+s.meta.editions.length+'</span>'
  }
  if(s.finished){
    const text=redactShare(s.finished,en)+' '+hint
    view.html=card(s.finished.first?t('첫 완주','First finish'):t('재도전','Practice'),note(escapeHTML(text))+row(button('copy',t('카드 복사','Copy')),button('return',t('일반판','Return'))))+report(s.finished.report)
  }else if(s.quiz){
    const left=Math.ceil((s.quiz.until-now)/1000)
    view.html=(left>0?quiz(catalog(d,s.quiz.en).find(c=>c.id===s.quiz.id),note(left+'s')):main('extend',t('30초 연장','Add 30s')))+button('decline',t('닫기','Close'))
  }else if(u.dialog)view.html=dialog()
  else {
    view.html=(s.invite?row(button('accept',t('30초 문제 풀기','Quiz')),button('decline',t('지나가기','Skip'))):'')+
      (s.coach&&s.age-s.coach.tick<12&&u.tab!==4?tip(s.coach.id):'')+
      [home,offer,market,s.daily?log:team,s.daily?()=>button('help',t('규칙','Rules')):notes][u.tab]()
  }
  return view
}

return {screen}
})();
const mod22=(()=>{
const { decorate }=mod7
const { antRenderer }=mod8
const { withSprint }=mod10
const { postDeck }=mod11
const { postArt }=mod12
const { audio }=mod14
const { boot }=mod17
const { titles }=mod0
const { screen }=mod21
const { createRun,recruit,advance,syncDaily,redactShare,dayKey }=mod19
const { practice,quote,offline,unlock,net,M,reserved,MAX_PRICE }=mod1
const { subscribe,cancel }=mod5
const { trade }=mod18
const { depositTip,collect,resolveCard,answer,respond }=mod4
const { tender,issue,spendSeal,exit,awards }=mod20

function act(root,u,a,v,now){
  const s=root.challenge||root,en=root.options.en,d=dayKey(now),t=(ko,eng)=>en?eng:ko
  const fail={text:t('조건이 달라졌어요. 금액과 시간을 확인해 주세요.','Check funds and timing.')}
  const done=(text=t('전표를 찍었어요.','Stamped.'),big=false)=>{u.dialog=null;return {text,big,fx:big?'fanfare':'coin',top:true}}
  const reset=()=>{u.tab=0;u.dialog=null;u.id=null;u.qty=1}
  if(s.finished){
    if(a==='copy')return {copy:redactShare(s.finished,en)+' '+screen(root,u,now).hint}
    if(a==='return'){root.challenge=null;reset();return {reset:true,top:true}}
    return
  }
  if(s.quiz&&!['decline','extend','answer'].includes(a))return
  if(s.daily&&!['analysis','detail','back','pro','qty','select','bid','apply','cancel','quote','execute','candle','help'].includes(a))return fail
  switch(a){
    case 'start':if(s.age===-1&&practice(s))return {text:t('두 주를 받았어요.','Two shares.'),fx:'coin',reset:true};break
    case 'early':case 'late':if(practice(s,BigInt(v)))return done();break
    case 'hold':if(v!=='held')s.tap=true;return
    case 'toggle':s.toggle=!s.toggle;return
    case 'hire':if(recruit(s,+v))return done(s.crew===1?t('첫 청약이 열렸어요!','First offer open!'):t('새 동료가 왔어요!','New teammate!'),true);break
    case 'daily':root.challenge=createRun(now,true);reset();return {reset:true,top:true}
    case 'bid':u.dialog='bid';u.bid=v;u.slot=s.k;depositTip(s,v,v==='equal'?2:u.pro);return
    case 'pro':u.pro=Math.max(2,Math.min(100,u.pro+Number(v)));depositTip(s,u.bid,u.pro);return
    case 'apply':if(u.slot===+v&&subscribe(s,u.bid,u.bid==='equal'?'2':String(u.pro),+v))return done();break
    case 'cancel':if(s.k===+v&&cancel(s))return done();break
    case 'analysis':case 'detail':u.dialog=a;return
    case 'select':u.dialog=null;u.id=+v;u.qty=1;u.tab=2;return {top:true}
    case 'qty':u.qty=+v;return
    case 'quote':{
      const [id,kind,qty]=v.split('-')
      const q=quote(s,+id,kind,qty)
      if(!q)return fail
      u.quote=q;u.dialog='order';return
    }
    case 'execute':{
      const q=u.quote
      if(!q||+v!==q.version||u.dialog!=='order')return fail
      const current=quote(s,q.id,q.kind,q.qty)
      if(current&&['version','price','charge','held','seq'].every(k=>q[k]===current[k])&&trade(s,current)){
        u.quote=null;u.qty=1;return done()
      }
      break
    }
    case 'candle':{
      const ids=Object.keys(s.prices).map(Number).filter(i=>i!==s.offer?.id||s.phase>=60)
      const bars=s.prices[ids.includes(u.id)?u.id:ids.at(-1)]?.history
      const b=String(v).startsWith('t')?bars?.find(c=>c.t===+v.slice(1)):bars?.slice(-12)[+v]
      if(!b)return
      u.bar=b;u.dialog='candle'
      if(!s.meta.cycles.includes(s.cycle))s.meta.cycles.push(s.cycle)
      if(b.causes.some(e=>e.correction))unlock(s,6)
      if(b.causes.length>=2||s.events.filter(e=>e.kind==='news').length>=2)unlock(s,7)
      awards(s);return
    }
    case 'tender':if(tender(s,+v)){return done(t('51칸을 확보했어요.','51 votes secured.'),true)}break
    case 'issue':if(issue(s,+v))return done(t('재상장했어요!','Relisted!'),true);break
    case 'exitAsk':u.dialog='exit';return
    case 'exit':{
      const next=exit(s,+v,now)
      if(!next)return fail
      reset();return {state:next,reset:true,...done(t('새 회차가 열렸어요.','New run.'),true)}
    }
    case 'skill':if(spendSeal(s,+v))return done(t('영구 스킬 ','Skill ')+s.meta.skills[+v]+t('단계',' unlocked'),true);break
    case 'brief':resolveCard(s,d,en);u.dialog='brief';return
    case 'term':case 'review':u.term=v;u.dialog=a;if(a==='term')collect(s,v,d,en);return
    case 'answer':{
      const result=answer(s,v.slice(0,-1),v.endsWith('1'),d,now)
      if(!result)return fail
      u.result=result;u.dialog='answer';return {text:result.correct?t('정답이에요.','Correct.'):t('풀이를 살펴보세요.','Read the explanation.'),reset:true}
    }
    case 'accept':case 'extend':case 'decline':respond(s,a!=='decline',now);return {reset:true}
    case 'log':case 'badges':case 'book':case 'help':u.dialog=a;return
    case 'paper':s.lastPaper=s.paperNews;s.paperNews=null;unlock(s,9);return
    case 'reopen':s.paperNews=s.lastPaper;return {top:true}
    case 'dismiss':s.previous=null;return
    case 'back':u.dialog=null;u.quote=null;return
  }
  return fail
}
function step(root,u,count,now){
  const s=root.challenge||root,en=root.options.en
  const t=(ko,eng)=>en?eng:ko
  const before=s.tick,age=s.age,stamps=s.deliveries||0
  if(s.daily)syncDaily(root,now)
  else{
    s.review=!!u.dialog
    for(let i=0;i<count;i++)advance(s,now,en)
    awards(s)
  }
  if(s.finished&&before!==300)return {text:t('5분이 지났어요.','Time up.'),save:true,big:true,fx:'fanfare'}
  if(s.age===age&&s.tick===before)return
  const left=s.age<5?5-s.age:60-s.phase
  if(s.age===12&&age<12)return {text:t('연습 따상 · 첫 전표를 보관했어요.','Practice 2.6x · Slip saved.'),save:true,fx:'coin'}
  if(stamps<30&&s.route1||stamps<90&&s.route2)return {text:t('배달 도장 완성 ','Route complete ')+(s.route2?'+3,000':'+1,200'),save:true,big:true,fx:'fanfare'}
  if(left>=1&&left<=3)return {text:String(left),fx:'pulse'+left}
  if(s.tick>0&&s.tick%5===0&&Object.values(s.prices).some(b=>b.price===b.upper&&b.history.at(-1)?.open<b.price))return {text:t('상한가','Upper limit'),save:true,big:true,fx:'fanfare'}
  if(s.phase===60&&s.offer?.open){
    const hit=s.offer.open*10n>=s.offer.P*26n
    return {text:(hit?t('따상! ','2.6x+ '):t('첫 가격 ','Open '))+s.offer.open,save:true,big:hit,fx:hit?'fanfare':'tick'}
  }
  if(s.events.at(-1)?.tick===s.tick&&s.events.at(-1)?.correction)return {text:t('정정 소식','Correction'),fx:'correct'}
  if(s.queue.at(-1)?.t===s.tick)return {text:t('새 소식','News'),fx:'news'}
  if(s.phase===45||s.phase===119)return {save:true}
}
function valid(s){
  const natural=x=>Number.isSafeInteger(x)&&x>=0
  const positive=x=>typeof x==='bigint'&&x>=1n&&x<=MAX_PRICE
  const balance=x=>typeof x==='bigint'&&x>=0n&&x<=M
  const id=k=>/^(?:[0-9]|[12][0-9]|3[0-5])$/.test(k)
  try{
    const {meta,study,prices,positions}=s
    if(s.pack!=='ipo'||![s.cash,s.escrow,s.book].every(balance)||s.escrow!==(s.pending?.deposit??0n)||
       !natural(s.anchor)||!Number.isSafeInteger(s.age)||s.age< -1||s.age>=Number.MAX_SAFE_INTEGER-90||
       !natural(s.crew)||s.crew>12||!natural(s.deliveries??0)||(s.deliveries??0)>90)return false
    if(!s.daily&&s.age>=0&&(!balance(s.paper?.total)||!natural(s.paper.left)||s.paper.left>2))return false
    if(![s.events,s.queue,meta.titles,meta.editions,meta.cycles,meta.skills,study.awardedIds,study.terms,study.read,study.tips??[]].every(Array.isArray)||
      !meta.seen||!meta.archive||!meta.days||!study.due||!study.wrong||!s.behavior||
      !meta.titles.every(n=>natural(n)&&n>0&&n<=24)||!(study.tips??[]).every(n=>natural(n)&&n<=10)||
      meta.skills.length!==5||!meta.skills.every((n,i)=>natural(n)&&n<=[3,2,1,4,2][i]))return false
    if(s.pending&&(!s.offer||s.pending.id!==s.offer.id||!positive(s.offer.P)||!balance(s.pending.max)||s.pending.max>100n))return false
    for(const [k,b] of Object.entries(prices)){
      if(!id(k)||![b.price,b.ref,b.lower,b.upper].every(positive)||b.price<b.lower||b.price>b.upper||
        !Array.isArray(b.history)||!b.history.length||b.history.length>36||
        !b.history.every(c=>[c.open,c.close,c.high,c.low].every(positive)&&Array.isArray(c.causes)))return false
    }
    for(const [k,p] of Object.entries(positions)){
      if(!id(k)||!positive(p.qty)||p.qty>1000000n||!positive(p.price)||
        !(p.short?balance(p.lock)&&balance(p.proceeds)&&balance(p.entry):balance(p.cost)))return false
    }
    return net(s)>=0n&&net(s,true)+reserved(s)<=M&&(!s.challenge||s.challenge.daily===true&&valid(s.challenge))
  }catch{return false}
}
const baseGame=withSprint({renderer:antRenderer,audio,title:(id,en)=>en?'L'+String(id).padStart(2,'0'):titles[id-1]?.[1],host:'web',pack:'ipo',pick:'candle',bilingual:true,pwa:true,view:screen,init:createRun,act,step,validate:valid,
  resume(s,u,now){if(s.challenge)syncDaily(s,now);else offline(s,now)},
  urgent:(s,now)=>s.challenge&&!s.challenge.finished&&now-s.challenge.start>=300000},postDeck,postArt)
const ipoGame={...baseGame,view:(s,u,now)=>decorate(baseGame.view(s,u,now),s,u)}
if(typeof document!=='undefined')boot(ipoGame)

return {act,step,valid,ipoGame}
})();