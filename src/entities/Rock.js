import * as THREE from 'three';
import { CONFIG } from '../data/gameConfig.js';

/**
 * Rock Entity
 * Low-poly stones and boulders scattered across the island.
 */
export class Rock {
  constructor(position, scale = 1.0, assetManager = null) {
    this.position = position;
    this.scale = scale;
    this.collisionRadius = 0.85 * scale;
    this.assetManager = assetManager;

    this.mesh = this.createVisual();
    this.mesh.position.copy(position);
  }

  createVisual() {
    if (this.assetManager && this.assetManager.hasModel('rock')) {
      const glb = this.assetManager.getModel('rock');
      glb.scale.setScalar(this.scale);
      glb.castShadow = true;
      glb.receiveShadow = true;
      return glb;
    }

    const geo = new THREE.DodecahedronGeometry(0.85 * this.scale, 0);
    const mat = new THREE.MeshStandardMaterial({
      color: CONFIG.COLORS.ROCK,
      roughness: 0.85,
      flatShading: true,
    });

    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.y = 0.4 * this.scale;
    mesh.rotation.set(
      Math.random() * Math.PI,
      Math.random() * Math.PI,
      Math.random() * Math.PI
    );
    mesh.scale.set(1.1, 0.75, 0.95);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  }
}
