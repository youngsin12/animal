# Movement Obstacle Audit

## Finding

Harvestable trees, bamboo, and every NPC were all registered as solid circular collision volumes. Their radii could overlap near paths and create invisible movement blockers.

## Changed

- Trees, fruit trees, bamboo, and NPCs are now `passThrough`: they remain visible and interactable, but never trap the player.
- Houses, Panda house, workbench, placed furniture, and low rocks remain solid.
- Low rocks keep the `jumpable` flag and can be crossed with a jump.
- River water remains non-walkable except at the bridge by design.

## Verification

- Collision gate test confirms `passThrough` objects do not block player movement while ordinary solid objects still do.
