# Phase 11 Audit — Willowwake Island

## CURRENT

- Vite + Three.js ES module game with a persistent local development server.
- Single scene island plus a distant, toggleable cottage interior group.
- Placeholder geometry is already split between player, trees, villagers, island, water, UI, and systems.

## WORKING

- Start screen, renderer, elevated third-person camera, lighting and HUD.
- Keyboard and touch-pad movement, acceleration, run mode, basic collision.
- Hands / axe / fishing-rod selection, nearest-target interaction, dialogue lock.
- Fruit-tree shake, three-hit tree fall, resource counters and LocalStorage resource persistence.
- Basic fishing loop, villager wandering, and player-cottage enter/leave flow.

## PARTIAL

- World is sparse and flat; paths, landmarks, shoreline treatment, prop variety and bridge are missing.
- Tool selection changes HUD but needs equipped visuals.
- Pickups, fishing, NPC life, dialogue context and house transition feedback are minimal.
- Save does not retain player position or tree state.

## MISSING

- Inventory panel, reusable pickup-item structure, water-zone fish shadows, ambient creatures.
- Model transform configuration and explicit GLB asset-key registry.
- Browser-console validation is not available in this session; build and HTTP validation are available.

## RISK

- Preserve `Game` loop ownership, `InteractionSystem` priority, existing UI IDs and LocalStorage key.
- Avoid adding physics or an ECS; use bounded geometry and reusable scene groups.
- Keep repeated decoration lightweight and non-blocking; only landmark/building/tree objects become colliders.

## FILES_TO_CHANGE

- `src/world/Island.js`, `Water.js`, `Environment.js`, `Interior.js`
- `src/entities/Player.js`, `Tree.js`, `Villager.js`, new `PickupItem.js`
- `src/systems/FishingSystem.js`, new tool/action support as needed
- `src/core/Game.js`, `SaveManager.js`, `AssetManager.js`
- `src/ui/HUD.js`, `DialogueUI.js`, new inventory UI module
- `src/data/*`, `index.html`, `src/style.css`, `README.md`
