# Willowwake Island

Three.js와 Vite로 만든 오리지널 3D 로우폴리 섬 생활 게임 프로토타입입니다. 특정 상용 게임의 캐릭터·에셋·사운드를 사용하지 않습니다.

## Installation

```bash
cd /Users/youna/workspace/animal
npm install
```

## Running

```bash
npm run dev
```

표시되는 `http://127.0.0.1:5173` 주소를 브라우저에서 엽니다.

## Controls

- `W A S D`: 이동
- `Shift`: 달리기
- `E`: 현재 행동 수행 / 대화 넘기기 / 물고기 낚기
- `1`, `2`, `3`: 손 / 도끼 / 낚싯대 선택
- `Esc`: 대화 닫기

## Current features

- 120m 규모의 잔디 섬, 바다·강·연못·해변·광장·집·숲
- 3인칭 부드러운 카메라와 간단한 오브젝트 충돌
- 과일나무 흔들기, 과일 자동 획득
- 3회 벌목, 쓰러짐, 목재 자동 획득
- 낚싯줄·찌·랜덤 입질과 타이밍 낚시
- 세 주민의 배회와 타이핑 대화 UI
- 플레이어 집 진입/퇴장과 침대·책상·책장·창문·화분이 있는 실내 공간
- Wood / Fruit / Fish LocalStorage 저장

## Project structure

```text
src/
  core/        Game loop, input, assets, save, audio hook
  world/       Island, water, environment
  entities/    Player, Tree, Fruit, Villager, Fish
  systems/     Interaction, fishing, collision
  ui/          HUD and dialogue
  data/        Config and dialogue data
```

## Adding GLB models

모델이 없는 현재도 기본 Geometry placeholder가 사용됩니다. 이후 아래 파일을 추가합니다.

```text
public/models/player.glb
public/models/tree.glb
public/models/fruit_tree.glb
public/models/villager_01.glb
public/models/villager_02.glb
public/models/villager_03.glb
public/models/house.glb
public/models/rock.glb
public/models/fish.glb
public/models/axe.glb
public/models/fishing_rod.glb
```

`src/core/AssetManager.js`의 `load(key, url)`로 모델을 등록하고, 엔티티의 visual 생성 부분에서 `getOrFallback(key, fallback)`을 사용하면 게임 로직을 바꾸지 않고 교체할 수 있습니다.

## Known limitations

- 현재 모델·음원 파일은 의도적으로 포함하지 않았습니다.
- 물·그림자·아이템은 프로토타입용 경량 표현입니다.
- 모바일 터치 조작, 제작·상점·멀티플레이는 범위 밖입니다.
