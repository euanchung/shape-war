# 개발용 테스트

브라우저 없이 Node로 게임 로직을 돌려 보는 도구입니다. 게임에는 쓰이지 않아요.

```
node dev/harness.js index.html dev/tnew.js
```

- `harness.js` — index.html의 스크립트를 가짜 DOM으로 실행하고 테스트 파일에 `G`(게임 함수들)를 넘김
- `harnessTL.js` — 같은 것, 환경변수 `TL`로 제한 시간을 바꿀 수 있음
- `tcrown.js` — 자동 플레이로 여러 판을 돌려 전투 시간 분포를 냄 (`GAMES=50 TL=100000 node dev/harnessTL.js index.html dev/tcrown.js`)
- `tbench2.js` — 큰 전투 속도와 결과 지문: 난수를 고정해 끝까지 돌림. 최적화 전후 `hash`가 같으면 전투 결과가 완전히 같다는 뜻 (`SAVE=저장파일 ST=80 node dev/harness.js index.html dev/tbench2.js`, `K=3000`으로 스텝 수 제한)
- 나머지 `t*.js` — 기능별 테스트
- `tmanual.js` — 직접 편성·배치 도구: 되돌리기, 여러 분대 고르기, 방향키 이동, 앞줄 맞추기, 위아래 고르게, 합치기, 복제, 대형 돌리기, 여러 분대 깃발
- `tskill.js` — 지휘관 기술 8가지: 레벨별 수치·강화 가격, 전투에서 모두 써 보기(재사용 대기로 막히는지·피해), 적 지휘관 기술 사용 (`SAVE=저장파일 ST=84,113 node dev/harness.js index.html dev/tskill.js`)
- `worker-check.js` — 전투 계산 워커(별도 스레드)가 예전 방식과 똑같이 계산하는지 브라우저 콘솔에서 확인 (파일 안 설명 참고). 워커는 Node 테스트에서는 쓰이지 않고 예전 방식으로 돕니다
- `tfeat.js` — 전투 속도(2·3배), 병력 흐름 그래프, 미니맵 그리기 오류 없음 (`SAVE=저장파일 ST=47 node dev/harness.js index.html dev/tfeat.js`). 미니맵 위치·클릭 이동은 브라우저에서 확인
- `tbig.js` — 큰 지도 전투 속도 (`SAVE=저장파일 ST=113 node dev/harness.js index.html dev/tbig.js`). 한 스텝이 100ms를 넘으면 ⚠ 느림 (길찾기 표를 버리고 다시 만들기 반복 등)
- 큰 전투 간소화: `tbench2.js`에 `LOD=0`을 붙이면 간소화를 끄고 계산 (예전과 똑같은 결과 지문 비교용). 간소화는 살아 있는 병사 3,000명 이상일 때만 작동
- `tphys.js` — 물리 검사: 병사 몸 가운데가 벽·호수·성 안에 있거나 지나쳤는지 매 스텝 셈 (`SAVE=저장파일 ST=84 node dev/harness.js index.html dev/tphys.js`), 0이어야 OK
- `torders.js` — 깃발·명령: 꽂은 순서대로, 깃발 가는 동안 적 무시, 병사마다 따로 다음 깃발, 돌격은 우선 대상만, 반격→공격 전환, 작전 패널 버튼 (`SAVE=저장파일 ST=47 node dev/harness.js index.html dev/torders.js`)
- `tshop.js` — 모집 화면: +1/+5/+25/최대, −1/−5/−25/전부, 병사 수를 숫자로 바로 정하기
- `tmerge.js` — 합체: 합치기·풀기·모두 합체가 병력(병사 몫)·가치를 그대로 지키는지, 분대 배정, 적 합체로 개체 수가 줄어드는지, 전투에서 큰 병사가 막힌 칸에 들어가지 않는지 (`SAVE=저장파일 ST=84 node dev/harness.js index.html dev/tmerge.js`)
- `tduel.js` — 합체 균형 맞추기: 같은 병종끼리 보통 병사 vs 합체 병사 대결 (`DUEL="tank*200:tank1*20" SAVE=저장파일 ST=12 node dev/harness.js index.html dev/tduel.js`)
- `tterrain.js` — 지형: 스테이지 1~300 전쟁터를 모두 만들어 바이옴 일정, 새 지형이 열리는 스테이지에 꼭 나오는지, 지형끼리 겹치지 않는지, 양쪽이 이어지는지, 성 모양·수비대 (`A=1 Z=300 node dev/harness.js index.html dev/tterrain.js`)
- `icons.js` — 앱 아이콘(icon-192.png · icon-512.png)을 다시 만듦 (`node dev/icons.js`). 설치용 manifest.webmanifest, 오프라인용 sw.js와 함께 GitHub Pages(https)에서만 켜짐
- `tcampaign.js` — 1스테이지부터 자동으로 계속 깨 보기 (`N=20 SEED=1 MERGE=1 TRIES=8`). 막히는 스테이지·전투 시간·생존 수를 한 줄씩 보여 줌
- `tdeploy.js` — 자동 배치 비교: 같은 스테이지·군대·난수로 자동 준비 후 싸워서 승패·생존 비율 (`ST="6,9,12" SEEDS=6 BUD=1.5`). 다른 버전 index.html과 결과를 나란히 비교
- `thold.js` — 방어·반격 분대가 한 점으로 뭉치지 않고 제자리(처음 자리 또는 마지막 깃발의 대형 자리)를 지키는지 · 적 군대 전멸 뒤 남은 성을 부수는지 (`ST=20`)
