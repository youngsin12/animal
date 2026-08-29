import * as THREE from 'three';
import { CONFIG } from '../data/gameConfig.js';

/**
 * ItemDrop Entity
 * Collectible 3D item on the ground (Wood log, Fruit, or Fish).
 * Features bounce physics, idle hover rotation, and magnetic pickup.
 */
export class ItemDrop {
  constructor(type, position, assetManager = null) {
    this.type = type; // 'wood' | 'fruit' | 'fish'
    this.position = position.clone();
    this.assetManager = assetManager;

    this.mesh = this.createVisual();
    this.mesh.position.copy(this.position);

    // Bounce physics
    this.velocity = new THREE.Vector3(
      (Math.random() - 0.5) * 3.5,
      4.2 + Math.random() * 1.5,
      (Math.random() - 0.5) * 3.5
    );
    this.groundY = 0.25;
    this.isBouncing = true;
    this.bounceCount = 0;
    this.age = 0;
    this.collected = false;
  }

  createVisual() {
    const group = new THREE.Group();

    if (this.type === 'wood') {
      const geo = new THREE.CylinderGeometry(0.18, 0.18, 0.65, 8);
      geo.rotateZ(Math.PI / 2);
      const mat = new THREE.MeshStandardMaterial({
        color: CONFIG.COLORS.WOOD_LOG,
        roughness: 0.8,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = true;
      group.add(mesh);
    } else if (this.type === 'fruit') {
      const geo = new THREE.SphereGeometry(0.22, 10, 10);
      const mat = new THREE.MeshStandardMaterial({
        color: CONFIG.COLORS.APPLE,
        roughness: 0.3,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = true;
      group.add(mesh);

      // Leaf stem
      const stemGeo = new THREE.CylinderGeometry(0.02, 0.02, 0.1, 4);
      const stemMat = new THREE.MeshStandardMaterial({ color: 0x4a7c29 });
      const stem = new THREE.Mesh(stemGeo, stemMat);
      stem.position.y = 0.24;
      group.add(stem);
    } else if (this.type === 'fish') {
      const geo = new THREE.SphereGeometry(0.24, 8, 8);
      geo.scale(1.8, 0.6, 0.7);
      const mat = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        metalness: 0.3,
        roughness: 0.3,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = true;
      group.add(mesh);
    }

    return group;
  }

  update(delta, playerPos) {
    if (this.collected) return;
    this.age += delta;

    // 1. Bounce physics on spawn
    if (this.isBouncing) {
      this.velocity.y -= 14.0 * delta; // Gravity
      this.position.x += this.velocity.x * delta;
      this.position.y += this.velocity.y * delta;
      this.position.z += this.velocity.z * delta;

      if (this.position.y <= this.groundY) {
        this.position.y = this.groundY;
        this.velocity.y = -this.velocity.y * 0.45;
        this.velocity.x *= 0.6;
        this.velocity.z *= 0.6;
        this.bounceCount++;

        if (this.bounceCount >= 3 || Math.abs(this.velocity.y) < 0.3) {
          this.isBouncing = false;
          this.position.y = this.groundY;
        }
      }
    } else {
      // Idle floating bobbing animation
      this.position.y = this.groundY + Math.sin(this.age * 3.5) * 0.08;
      this.mesh.rotation.y += 1.8 * delta;
    }

    // 2. Magnetic Attraction to Player
    if (playerPos) {
      const dist = this.position.distanceTo(playerPos);
      if (dist < 2.0) {
        const dir = new THREE.Vector3().subVectors(playerPos, this.position).normalize();
        const speed = 7.0 * (1.0 - dist / 2.0) + 3.0;
        this.position.addScaledVector(dir, speed * delta);
      }
    }

    this.mesh.position.copy(this.position);
  }
}
