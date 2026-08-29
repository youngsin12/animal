# PHASE 23 VISIBLE FISHING AUDIT

## CURRENT
Currently, the `FishingSystem.js` contains a rudimentary `WaterFish` object that spawns as a dark circle mesh and wanders in the water zones (River, Pond, Ocean). It has some basic state transitions (`WANDER`, `NOTICE_BOBBER`, `APPROACH`, `NIBBLE`, `BITE`). However, the actual catching logic completely bypasses this entity: it picks a random fish via `pickFish(zone)` upon `beginBite()` and ignores the `WaterFish` properties.

## WORKING
- `FishingSystem` state machine (IDLE, CASTING, WAITING, NIBBLE, BITE, REEL, CATCH_DISPLAY).
- Basic `WaterFish` wandering and noticing the bobber.
- Bobber casting logic and line drawing.
- HUD integration (adding fish to inventory).
- `fishData.js` provides species data (Creek Minnow, Silver Darter, River Sprig, etc.).

## PARTIAL
- **Fish Visualization**: Currently a generic dark circle `THREE.CircleGeometry` acting as a shadow. Need to connect it to specific fish types and give it more realistic swimming motion (sway).
- **Detection Logic**: Currently every fish has a random chance to notice the bobber each frame (`Math.random() < dt * 0.55`). Needs to be distance-based.
- **Catch Logic**: It creates a generic `catchMesh` on reel-in rather than using the actual entity that bit the bobber.
- **Reaction Window**: Currently fixed/generic based on food buffs, needs to be fish-specific.

## MISSING
- **Fish Object Mapping**: `WaterFish` needs to be initialized as a specific fish species from `fishData.js` (id, size, rarity, biteChance, reactionWindow).
- **Physical Catch Hookup**: The fish that bites must be the one that gets reeled in, jumps out of the water, and is added to the inventory.
- **Fish AI Tuning**: Smooth rotation (lerp), specific inspect/nibble sequences, escape speeds.
- **River Bounds / Zones**: More robust spawning logic based on `Water` bounds rather than a single center point.
- **Fish Respawn**: Logic to refill the zone over time.

## FILES TO MODIFY
- `src/systems/FishingSystem.js` (Core refactoring of `WaterFish` to `FishEntity` and the fishing state machine)
- `src/data/fishData.js` (Add reactionWindow, swimSpeed, etc. if missing)
- `src/core/Game.js` (For loading fish models or registering the system updates if needed)

## RISKS
- **Performance**: Many fish entities updating their distances to the bobber could cause minor overhead. Use simple distance squared checks.
- **Visual clipping**: Fish shadows rendering above or clipping through the water plane.
- **State desync**: The fishing state machine (Player/Bobber) and the Fish AI state machine must be carefully synchronized (e.g., if player cancels, fish must escape/wander).
