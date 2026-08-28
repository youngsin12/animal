# PHASE 21 — Fishing to Meal Loop Audit

## CURRENT

- `Player` has tool selection, a replaceable placeholder rod, cast animation, movement locking support, and third-person camera integration.
- `FishingSystem` already provides a cast arc, bobber, line, timed bite, reel mesh, splash, and safe audio hook.
- `Island` exposes river, pond, and coast interaction points; `Interior` provides a player cottage and generic interactables.
- HUD, inventory, and LocalStorage already persist aggregate fish and per-fish names.

## WORKING

- `1/2/3` tool selection, `E` interactions, HUD feedback, tree/crafting/NPC systems, cottage transition, and Vite build are present.
- Existing fishing is a compact prototype and is retained as the extension point rather than removed.

## PARTIAL

- Fishing has one temporary shadow per cast rather than independently spawning fish shadows.
- Fish persistence stores display names, not fish ids; inventory has no food category.
- Fish zone selection is proximity based and does not yet require forward-facing water validation.

## MISSING

- Data-driven nine fish and five recipes, fish spawning FSM, nibble/early-cancel states, cooking station/UI, food consumption/buff, and their save fields.

## REUSABLE

- `/Users/youna/workspace/animal/src/systems/FishingSystem.js`
- `/Users/youna/workspace/animal/src/entities/Player.js`
- `/Users/youna/workspace/animal/src/ui/HUD.js`
- `/Users/youna/workspace/animal/src/ui/InventoryUI.js`
- `/Users/youna/workspace/animal/src/core/SaveManager.js`
- `/Users/youna/workspace/animal/src/world/Interior.js`

## FILES_TO_CHANGE

- Add fish/recipe data, cooking station and cooking UI.
- Extend fishing, player, HUD, inventory, save, interior, game loop, markup and styles.

## RISKS

- `E` is shared by dialogue, interactions and fishing: game-loop dispatch must prioritize fishing states.
- Existing LocalStorage records may have legacy fish name entries: migration must preserve them.
- Browser vertical-slice validation is still **확인 필요** until a live playthrough is performed.
