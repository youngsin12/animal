export class InteractionSystem {
  constructor(player) {
    this.player = player;
    this.targets = [];
    this.nearest = null;
  }
  add(target) {
    this.targets.push(target);
  }
  update() {
    let best = null, bestD = 7.84, bestP = -1; // Max interaction distance ~2.8m (sq: 7.84)
    for (const target of this.targets) {
      if (target.active === false) continue;
      const labelText = target.label(this.player.tool, this.player.group.position);
      if (!labelText) continue;

      const d = this.player.group.position.distanceToSquared(target.position);
      // A high-priority building target must not win from across the island.
      // The previous priority-first comparison showed an "Enter Miro Lounge"
      // prompt even while the player was nowhere near that entrance.
      if (d > 7.84) continue;
      const p = target.priority ?? (target.name ? 4 : 2);
      if (p > bestP || (p === bestP && d < bestD)) {
        best = target;
        bestD = d;
        bestP = p;
      }
    }
    this.nearest = best;
    return best;
  }
  interact(game) {
    return this.nearest?.interact(this.player, game) ?? false;
  }
}
