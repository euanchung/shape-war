# 도형 전쟁에 게임 엔진 도입하기

## 0. 지금까지 적용한 것 (2026-12-09, A 방법)

아래 3장의 계획 중 1·2단계를 **Vite로 다시 만들지 않고 `index.html` 안에서 조금씩** 적용했습니다.
GitHub Pages 배포 방식은 그대로입니다 (빌드 없음, 파일 그대로 올림).

| 단계 | 한 일 | 끄는 법 |
|---|---|---|
| 그리기 → GPU | `vendor/pixi.min.js` (PixiJS 8.23, MIT). 병사·체력 막대·화살·돌·효과를 `ParticleContainer` 하나로 그림. 모양 그림 한 장(아틀라스)은 기존 도형 그리기 코드로 만듦. 지형·성·깃발은 아래 캔버스, 날씨·기술 표시는 위 캔버스에 예전처럼 | 전투 패널 "⚡ GPU 그리기" |
| 계산 → Web Worker | 같은 게임 코드를 워커에서 한 번 더 실행 (화면 관련 부분은 빈 껍데기). 워커는 병사 상태를 `Float32Array`로 보내고, 화면은 배속·일시정지·기술 명령만 보냄 | 전투 패널 "🧵 계산 분리" (다음 전투부터) |

- 둘 다 실패하면 (WebGL 없음, 워커 못 만듦, 워커 오류·8초 넘게 응답 없음) 자동으로 예전 방식으로 이어서 합니다.
- 같은 난수로 돌리면 워커와 예전 방식의 전투 결과가 **완전히 같습니다** (스테이지 30·47·60에서 모든 병사의 위치·체력 일치 확인).
- 측정 (83스테이지 병사 7,700명, 내장 그래픽)

  | | 예전 | 지금 |
  |---|---|---|
  | 화면만 그릴 때 | 11.5fps | 약 21fps |
  | 4배속 전투 실제 진행 속도 | 1.77배 (계산이 밀림) | 3.65배 |
  | 4배속 중 화면 | 30fps | 30fps, 버튼 바로 반응 |

다음에 더 빠르게 하려면 3장의 4단계(병사를 `Float32Array` 묶음으로, 필요하면 WebAssembly)를 하면 됩니다.

## 1. 지금 왜 느린가 (먼저 알아야 할 것)

렉은 두 가지가 합쳐진 것입니다.

| 원인 | 지금 하는 일 | 80스테이지 측정값 |
|---|---|---|
| **계산** (시뮬레이션) | 병사 수천 명의 이동·표적 찾기·겹침 풀기를 1배속에서 초당 60번 계산 | 한 번에 약 6.4ms → 1배속에서도 1초에 약 0.4초를 계산에 씀, 4배속이면 감당 못 함 |
| **그리기** | Canvas 2D로 도형을 CPU가 하나씩 그림 | 한 화면에 약 6ms (오늘 최적화 후) |

둘 다 브라우저의 **한 줄(메인 스레드)** 에서 돌아서, 계산이 길어지면 화면·버튼까지 같이 멈춥니다.
오늘 고친 "응답 없음"도 같은 원인입니다. 그때는 새 스테이지 적 배치 계산이 수 초 동안 이 줄을 막았습니다.

**중요:** 게임 엔진이 크게 빠르게 해 주는 것은 주로 **그리기(GPU)** 입니다.
**계산**은 같은 방식이면 엔진을 바꿔도 비슷하게 느립니다. 계산을 빠르게 하려면 따로 두 가지가 필요합니다.
- 다른 스레드로 옮기기
- 더 빠른 언어로 옮기기 (C#·C++·Rust 등)

## 2. 선택지

| 방법 | 그리기 | 계산 | 지금처럼 웹·GitHub Pages·로그인 | 배우는 양 | 비용 |
|---|---|---|---|---|---|
| **A. PixiJS + Web Worker** (지금 코드 유지) | GPU(WebGL), 수만 개 가능 | 다른 스레드 → 화면은 절대 안 멈춤 | 그대로 | 적음 | 무료(MIT) |
| **B. Phaser** | GPU(WebGL) | JS 그대로 (Worker는 직접) | 그대로 | 중간 (장면·입력·UI 틀을 줌) | 무료(MIT) |
| **C. Godot 4** | GPU, `MultiMeshInstance2D`로 대량 | GDScript는 JS보다 느릴 수 있음 → 빠르게 하려면 C++(GDExtension) | 웹 내보내기 가능 (아래 주의) | 큼 (에디터·씬 구조) | 무료(MIT) |
| **D. Unity 6 + DOTS** | GPU | ECS + Jobs + Burst로 수만 명도 가능 (대량 유닛 계산에 가장 강함) | 웹 빌드는 용량이 크고 멀티스레드 이점이 줄어듦 | 가장 큼 (C#) | Personal 무료 (수익 조건 있음) |
| **E. 계산만 Rust/C++ → WebAssembly** | (A와 함께) | 같은 계산을 몇 배 빠르게 | 그대로 | 큼 (새 언어) | 무료 |

**추천: A부터.** 지금 게임은 이미 계산과 그리기가 분리되어 있습니다.
`dev/harness.js`가 화면 없이 전투를 끝까지 돌리는 것이 그 증거이고, 그래서 A로 옮기기가 가장 쉽습니다.
A만 해도 두 가지가 해결됩니다.
- 화면 멈춤("응답 없음"과 버튼 먹통)이 사라짐
- 그리기 비용이 거의 0이 됨

배속을 더 올려야 하면 그때 E를 더합니다.
에디터로 만드는 "진짜 엔진"을 배우고 싶다면 C(Godot)를, 수만 명 규모를 원하면 D(Unity DOTS)를 고르면 됩니다.

## 3. A 방법 단계별

### 0단계: 개발 환경 (한 번만)
1. Node.js LTS를 설치합니다 (이미 있음).
2. 새 프로젝트를 만듭니다.
   ```powershell
   npm create vite@latest shape-war-next -- --template vanilla-ts
   ```
   ```powershell
   cd shape-war-next
   ```
   ```powershell
   npm install pixi.js
   ```
   ```powershell
   npm run dev
   ```
3. `index.html` 한 파일을 역할별 파일로 나눕니다.
   - `src/sim/` — 전투 계산: `stepSim`, `think`, `separate`, 길찾기, 지휘관 기술. **화면·DOM을 전혀 쓰지 않게.**
   - `src/render/` — 그리기 (PixiJS)
   - `src/ui/` — 패널·버튼·저장·로그인

### 1단계: 전투 계산을 Web Worker로
- `src/sim/worker.ts`에서 `stepSim`을 돌립니다. 메인 화면에는 매 프레임 병사 상태만 보냅니다.
  - 같은 길이의 `Float32Array`에 x, y, 체력 비율, 종류, 편, 번쩍임을 담습니다.
  - `postMessage(buf, [buf.buffer])`로 복사 없이 넘깁니다.
- 화면에서 보내는 것은 명령뿐입니다. 예: `{type:'skill', id:'arrow', x, y}`, 배속, 일시정지.
- 결과: 계산이 아무리 무거워도 화면과 버튼은 60fps로 움직입니다. 계산이 밀리면 전투만 느려집니다.

### 2단계: PixiJS로 그리기
- 지형은 한 장의 텍스처로 만듭니다 (지금의 `renderTerrain`과 같은 방식).
- 병사 그리기
  - 도형 7종 × 색 2개 = 텍스처 14장만 만듭니다 (`Graphics`로 한 번 그려 `generateTexture`).
  - 병사는 `ParticleContainer` 안의 스프라이트로 그리고, 매 프레임 위치만 바꿉니다. 수만 개도 GPU가 한 번에 그립니다.
- 화살·돌·효과도 같은 방식, 확대·이동은 `Container`의 scale·position으로 처리합니다.

### 3단계: 배포 (GitHub Pages 그대로)
1. `vite.config.ts`에 `base: '/shape-war/'`를 넣습니다.
2. 저장소에 GitHub Actions 워크플로를 추가합니다: `npm ci && npm run build` → `actions/upload-pages-artifact`(dist) → `actions/deploy-pages`.
3. 저장소 Settings → Pages → Source를 "GitHub Actions"로 바꿉니다.

Firebase 로그인·저장 코드는 그대로 옮기면 됩니다.

### 4단계 (필요하면): 계산을 더 빠르게
- 병사를 객체 배열 대신 `Float32Array` 묶음으로 바꿉니다 (x[], y[], hp[]…). JS에서도 꽤 빨라집니다.
- 그래도 모자라면 `src/sim`을 Rust로 옮겨 `wasm-pack`으로 WebAssembly를 만들고 Worker 안에서 부릅니다.

### 옮길 때 지킬 것
- 지금의 `dev/tbench2.js`처럼 **난수를 고정하고 결과 해시를 비교**하면서 옮기면, 게임 결과가 바뀌지 않았는지 매 단계 확인할 수 있습니다.
- 한 번에 다 바꾸지 말고 0→1→2 순서로, 단계마다 지금 버전과 결과를 비교하세요.

## 4. Godot을 고른다면 (C)

1. godotengine.org에서 Godot 4 (Standard)를 내려받습니다. 설치 없이 바로 실행됩니다.
2. 새 프로젝트를 만듭니다 (Renderer: Compatibility — 웹에 가장 잘 맞음).
3. 구조 예시
   - `Battle.tscn` (Node2D)
     - `Terrain` (Sprite2D, 지형 이미지)
     - 병종·편마다 `MultiMeshInstance2D` 하나 — 병사 수천 명을 한 번에 그림
     - `UI` (CanvasLayer + Control)
4. 전투 계산은 `_physics_process`에서 GDScript로 그대로 옮깁니다. 큰 전투에서 느리면 계산 부분만 C++ GDExtension으로 옮깁니다.
5. 웹 내보내기: Project → Export → Web.
   - GitHub Pages는 특수 헤더(COOP/COEP)를 못 넣습니다. 그래서 스레드를 끈(Thread Support 해제) 단일 스레드 빌드로 내보내야 합니다 (Godot 4.3 이후 지원).
   - C# 프로젝트는 웹 내보내기 지원이 버전마다 다르니, 웹으로 낼 거면 GDScript로 하세요 (쓰는 버전의 문서를 확인하세요).
6. 로그인·저장: Firebase는 웹에서 `JavaScriptBridge`로 부르거나 REST API를 `HTTPRequest`로 씁니다.

## 5. Unity를 고른다면 (D)

- Unity Hub → Unity 6 LTS를 설치하고 2D (URP) 템플릿으로 시작합니다.
- 대량 유닛은 Entities(ECS) + Jobs + Burst로 짜야 진짜 빨라집니다. GameObject를 병사마다 하나씩 만들면 수천 명에서 느려집니다.
- 웹 빌드는 가능하지만 처음 로딩이 크고(수십 MB), 웹에서는 멀티스레드 이점이 줄어듭니다.
- 데스크톱·모바일 앱으로 낼 생각이 있으면 좋은 선택입니다.
