import * as THREE from 'three';
import { CONFIG } from '../data/gameConfig.js';
import { Villager } from '../entities/Villager.js';

/**
 * VillagerSystem
 * Spawns and manages all animal villagers, their wander AI, and dialogue triggers.
 */
export class VillagerSystem {
  constructor(scene, assetManager) {
    this.scene = scene;
    this.assetManager = assetManager;
    this.villagers = [];

    this.init();
  }

  init() {
    // 1. Milo the Bear (Near North forest / his house)
    const milo = new Villager('milo', {
      position: new THREE.Vector3(12, 0, -18),
    }, this.assetManager);
    this.scene.add(milo.mesh);
    this.villagers.push(milo);

    // 2. Luna the Bunny (Near Village Square & South zone)
    const luna = new Villager('luna', {
      position: new THREE.Vector3(-6, 0, 16),
    }, this.assetManager);
    this.scene.add(luna.mesh);
    this.villagers.push(luna);

    // 3. Coco the Cat (Near Pond & Fruit grove)
    const coco = new Villager('coco', {
      position: new THREE.Vector3(-14, 0, -14),
    }, this.assetManager);
    this.scene.add(coco.mesh);
    this.villagers.push(coco);
  }

  getNearbyVillager(playerPos, maxDist = CONFIG.PLAYER.INTERACTION_RADIUS) {
    let closest = null;
    let minDist = maxDist;

    for (const villager of this.villagers) {
      const dist = playerPos.distanceTo(villager.position);
      if (dist < minDist) {
        minDist = dist;
        closest = villager;
      }
    }

    return closest;
  }

  update(delta) {
    this.villagers.forEach(villager => villager.update(delta));
  }
}
