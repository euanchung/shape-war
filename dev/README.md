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
