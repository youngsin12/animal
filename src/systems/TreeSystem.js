import * as THREE from 'three';
import { CONFIG } from '../data/gameConfig.js';
import { ItemDrop } from '../entities/ItemDrop.js';

/**
 * TreeSystem
 * Manages tree interactions (chopping with Axe, shaking Fruit trees with Hands),
 * dropping collectible items, and updating dropped item physics.
 */
export class TreeSystem {
  constructor(scene, island, audioManager, hud, notifications) {
    this.scene = scene;
    this.island = island;
    this.audioManager = audioManager;
    this.hud = hud;
    this.notifications = notifications;

    this.itemDrops = [];
  }

  /**
   * Finds the closest interactable tree within range.
   */
  getNearbyTree(playerPos, maxDist = CONFIG.PLAYER.INTERACTION_RADIUS) {
    if (!this.island || !this.island.trees) return null;

    let closest = null;
    let minDist = maxDist;

    for (const tree of this.island.trees) {
      if (tree.isFallen) continue;
      const dist = playerPos.distanceTo(tree.position);
      if (dist < minDist) {
        minDist = dist;
        closest = tree;
      }
    }

    return closest;
  }

  /**
   * Performs Tree Action depending on the player's active tool.
   */
  interactWithTree(player, tree) {
    if (!tree || tree.isFallen) return false;

    if (player.currentTool === CONFIG.TOOLS.AXE) {
      // --- AXE: CHOP TREE ---
      player.triggerSwingAnimation();
      this.audioManager.playTreeHit();

      const result = tree.hit(player.position);
      if (result === 'fell') {
        this.audioManager.playTreeFall();
        // Drop 2 to 4 Wood logs
        const woodCount = Math.floor(
          Math.random() * (CONFIG.TREES.WOOD_DROP_MAX - CONFIG.TREES.WOOD_DROP_MIN + 1)
        ) + CONFIG.TREES.WOOD_DROP_MIN;

        for (let i = 0; i < woodCount; i++) {
          this.spawnItemDrop('wood', tree.position);
        }
      }
      return true;
    } else if (player.currentTool === CONFIG.TOOLS.HANDS) {
      // --- HANDS: SHAKE TREE ---
      if (tree.type === 'fruit' && tree.hasFruit) {
        tree.shake(0.4);
        tree.harvestFruits();
        this.audioManager.playFruitShake();

        // Spawn 3 Fruit drops
        for (let i = 0; i < CONFIG.TREES.FRUIT_PER_TREE; i++) {
          this.spawnItemDrop('fruit', tree.position);
        }
        return true;
      } else {
        // Shake regular tree
        tree.shake(0.25);
        this.audioManager.playFruitShake();
        return true;
      }
    }

    return false;
  }

  spawnItemDrop(type, originPos) {
    const offset = new THREE.Vector3(
      (Math.random() - 0.5) * 1.5,
      1.5,
      (Math.random() - 0.5) * 1.5
    );
    const drop = new ItemDrop(type, originPos.clone().add(offset));
    this.scene.add(drop.mesh);
    this.itemDrops.push(drop);
  }

  update(delta, player) {
    const pPos = player.position;

    // Update ItemDrops & check magnetic pickup
    for (let i = this.itemDrops.length - 1; i >= 0; i--) {
      const drop = this.itemDrops[i];
      drop.update(delta, pPos);

      // Pickup distance check (< 1.2m)
      if (drop.position.distanceTo(pPos) < 1.2 && !drop.collected) {
        drop.collected = true;
        this.scene.remove(drop.mesh);
        this.itemDrops.splice(i, 1);

        // Play sound & update inventory
        this.audioManager.playPickup();

        if (drop.type === 'wood') {
          this.hud.addWood(1);
          this.notifications.show('+1 Wood', '🪵');
        } else if (drop.type === 'fruit') {
          this.hud.addFruit(1);
          this.notifications.show('+1 Fruit', '🍎');
        } else if (drop.type === 'fish') {
          this.hud.addFish(1);
          this.notifications.show('+1 Fish', '🐟');
        }
      }
    }
  }
}
