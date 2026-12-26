[1등 사다리] 무료 가입·수상 후 KYC로 제외 금지 → 본질 3문장·요강 잠금 → 블라인드 승자가 제작 → 시안 A-GATE → 음성 v4·프리셋·실화면·정지 모션·사실 대조 → 게이트 0·타사 심사(점수는 바닥) → 비토 5문 0 → 승인 시안·외부 최고 1:1·K3 단독 1위 → 통과본 기준화
[재발 방지 · copy · 16건 · 게=코드·시험 강제, 문=문서]
착수 전:
AR-12게 요강 원문 잠금: 정리글은 3홉 추적, official-spec.json 잠근 뒤 착수
AR-14게 새 도전은 add_challenge --probe로 편입, 보류 pause·종료 archive
AR-26문 임의 상한 금지·미검증 불가 단언 금지
AR-30문 headless·--mute-audio, 작업 직후 같은 세션에서 연 창·탭·패널 닫기
AR-31문 사람만 보드·승인 내 자율
제작 중:
AR-03게 방어 문구 금지·집필 실력주의(블라인드 승자 채택)
AR-10문 녹음 전 사실 대조: 코드·원응답·제목=음성=문안 일치
AR-13게 수집 상한 컷 금지(limit=0 전수 보존), 근거 있는 노이즈만 제외
AR-18게 음성 연기: 대화형 화자+입말 대본+직접 청취
AR-22게 반려 잠금·도구 정지 우회·수정 실파일 대조
전달 전:
AR-07게 링크 묘지 금지: 매일 상위 1~3건 이식 또는 기각 사유를 ADOPTION-LOG에
AR-19문 종료 조건: 비토 5문 0·약한 1초 0·1등 본질 달성
AR-20문 비교 기준: 구버전 금지, 승인 시안·외부 최상위 1:1
AR-21게 X 본문 G4·새 독자, 상품 타사 감사 P0=0, 매체 비토 Q1~6·눈귀 검수
AR-23문 입말·동적 억양·맥락 회수·모서리 워터마크 0
AR-25문 블라인드 전수(limit=0)·3축 진단·1줄 압축
기준선 style_baseline: <채울 값> (첫 줄 사실 선언형 제목, 280자 이상, 합니다체)
교훈: scripts/lessons.py brief --kind <종류> · 전문 --full · 묶음 scripts/brief_pack.py

# en-pack | 2026-12-27 | 구현 및 로컬 검증
[R1] 영문 체험 입구와 독립 실행 HTML 3개를 제작, 검증하고 로컬 커밋한다. 푸시, 배포, 결제, 기존 한국어 페이지·게임 수정 금지. 사이트맵과 전수검사 목록만 확장한다.
PG1, PG2, PG8 사용자가 할 단계 없음. 로컬 무음 Chromium에서 390x844, 1280x720 실행 화면을 저장한다. 공식 판매점의 제목·주소·가격과 products의 각 정식판 및 다운로드 문서를 대조한다.
PG3, PG5, PG6 첫 화면에서 3시간 × $120을 바꿔 서명 예시가 든 인쇄용 미리보기로 직행하는지, 서명 수집으로 오인하지 않는지 확인한다. $800 중 $300 입금, 분기 $2,400에서 $400 비용과 40시간, 25% 예시와 $200 기적립을 재계산한다. 인터넷 요청·가로 넘침·콘솔 오류·G4 Hard·개인정보 0, 허브 왕복, 입력 경계, 인쇄 파일, 전체 사이트 회귀 시험을 확인한다.
PG4 STRICT-REVIEW A 공개 전 검토. 계산, 보안, 첫 이용, 상품 비교, 표현 검증을 독립 검토에 넘긴다. 구현 담당은 타사 심사나 배포 승인을 대신하지 않는다.
PG7, PG9 [R-W1] [R-W2] 손해 보는 추가 수정을 얼마로 제안할지 3초 안에 보여 준다. 기능표나 가짜 결제 버튼은 답이 되지 않는다. 추가 시간 조절과 동시에 문서의 요금이 바뀌고 한 번에 인쇄 화면을 확인할 수 있게 한다. 실제 브라우저 조작과 PDF에서 증거를 남긴다.
구매자 혼동 방지. 서명은 가상 견본, 4종에 변경 주문 도구 제외, 6종은 1월 4일 예정. 실제 확인한 cacx.gumroad.com/l/ 아래 client-scope-change-order-desk, invoice-to-paid-desk, freelance-tax-profit-desk 각 $19, solo-business-os-bundle $39 외 링크 금지. 정식판 기준은 listing.md, Invoice v1.0.2 및 Tax v1.0 판매문·엔진, 번들 START-HERE.html과 20261227 출시 준비서다.

## 비교 근거
검토 범위는 Jotform, Wolfpack Labs, ItsChanged, Ratisfy, FreelancerTools, Corcava, Invoice Native, InvoiceBlink, EasyInvoicePDF, OneClickPDF, EquaGlobal, Millo, RateCraft의 변경 주문서, 청구서, 요율 계산기다.
https://ratisfy.com/templates/change-order 의 추가 금액과 날짜, 승인 범위를 한 장에 정리하는 구성에 직접 계산을 더한다.
https://invoicenative.com/ 의 일부 입금 표시를 결제 전후 잔액과 연체일 바뀜으로 보여 준다.
https://tools.equaglobal.com/freelance-rate/ 의 사용자가 정하는 적립률에서 해당 분기에 이미 모은 돈까지 뺀다.
https://gall.dcinside.com/mgallery/board/view/?id=game_dev&no=42325 의 2020-01-18 익명 의견은 수정 횟수 명시를 제안한다. 판매판의 실제 수정 횟수 기능만 근거로 사용한다.

## 로컬 확인 결과
PG3, PG5, PG6 문서 번호와 서명 표시를 가리던 장식을 옮겼다. 출시일과 선택지의 반복 문구 및 PDF 하단 배경을 수정했다. 4개 판매 페이지는 모두 HTTP 200, 공식 제목·대표 주소·판매 금액 일치. 4종 번들에 변경 주문 도구가 없다는 설명과 6종의 중복 품목을 표시했다.

node --test --test-concurrency=1 --test-reporter=spec _tests/site.test.mjs 종료 0, 60개 통과.
python -B -X utf8 _tests/chromium.py 종료 0, 기존 체험과 게임 첫 조작 및 G4 36개 통과.
python -B -X utf8 _tests/en_pack.py 종료 0, 360×640, 390×844, 1280×720 무음 Chromium에서 오프라인 파일 및 로컬 응답 검증. G4 27개 Hard 0. A4와 레터에서 주문서 한 장, 예시 서명과 금액 대조. 인쇄물과 첫 화면 직접 확인.
타사 독립 검토와 공개는 구현 담당의 검증 결과에 포함하지 않는다.
