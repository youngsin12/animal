import * as THREE from 'three';
import { CONFIG } from '../data/gameConfig.js';

/**
 * House Entity
 * Cute low-poly houses for Player and Villagers.
 * Supports .glb replacement or procedural placeholder.
 */
export class House {
  constructor(options = {}, assetManager = null) {
    this.name = options.name || 'Cozy House';
    this.owner = options.owner || 'villager';
    this.roofColor = options.roofColor || CONFIG.COLORS.HOUSE_ROOF_RED;
    this.wallColor = options.wallColor || CONFIG.COLORS.HOUSE_WALL;
    this.position = options.position || new THREE.Vector3(0, 0, 0);
    this.rotationY = options.rotationY || 0;
    this.assetManager = assetManager;

    this.mesh = this.createVisual();
    this.mesh.position.copy(this.position);
    this.mesh.rotation.y = this.rotationY;

    // Collision Box footprint
    this.collisionRadius = 2.4;
  }

  createVisual() {
    // Check if custom .glb model exists
    if (this.assetManager && this.assetManager.hasModel('house')) {
      const glb = this.assetManager.getModel('house');
      glb.castShadow = true;
      glb.receiveShadow = true;
      return glb;
    }

    const houseGroup = new THREE.Group();

    // 1. Base Walls
    const wallGeo = new THREE.BoxGeometry(4.2, 2.6, 3.6);
    const wallMat = new THREE.MeshStandardMaterial({
      color: this.wallColor,
      roughness: 0.7,
      flatShading: true,
    });
    const walls = new THREE.Mesh(wallGeo, wallMat);
    walls.position.y = 1.3;
    walls.castShadow = true;
    walls.receiveShadow = true;
    houseGroup.add(walls);

    // 2. Sloped Roof (Cone / Prism)
    const roofGeo = new THREE.ConeGeometry(3.6, 2.0, 4);
    roofGeo.rotateY(Math.PI / 4);
    const roofMat = new THREE.MeshStandardMaterial({
      color: this.roofColor,
      roughness: 0.5,
      flatShading: true,
    });
    const roof = new THREE.Mesh(roofGeo, roofMat);
    roof.position.y = 3.4;
    roof.scale.set(1.15, 1.0, 1.0);
    roof.castShadow = true;
    houseGroup.add(roof);

    // 3. Wooden Door
    const doorGeo = new THREE.BoxGeometry(1.0, 1.6, 0.1);
    const doorMat = new THREE.MeshStandardMaterial({
      color: CONFIG.COLORS.WOOD_BARK,
      roughness: 0.8,
    });
    const door = new THREE.Mesh(doorGeo, doorMat);
    door.position.set(0, 0.8, 1.81);
    houseGroup.add(door);

    // 4. Cozy Windows
    const windowGeo = new THREE.BoxGeometry(0.7, 0.7, 0.08);
    const windowMat = new THREE.MeshStandardMaterial({
      color: 0x90e0ef,
      roughness: 0.2,
      metalness: 0.1,
    });

    const leftWin = new THREE.Mesh(windowGeo, windowMat);
    leftWin.position.set(-1.3, 1.4, 1.81);
    houseGroup.add(leftWin);

    const rightWin = new THREE.Mesh(windowGeo, windowMat);
    rightWin.position.set(1.3, 1.4, 1.81);
    houseGroup.add(rightWin);

    // 5. Chimney
    const chimneyGeo = new THREE.BoxGeometry(0.6, 1.2, 0.6);
    const chimneyMat = new THREE.MeshStandardMaterial({
      color: 0x8b5a2b,
      roughness: 0.8,
    });
    const chimney = new THREE.Mesh(chimneyGeo, chimneyMat);
    chimney.position.set(1.2, 3.6, -0.6);
    chimney.castShadow = true;
    houseGroup.add(chimney);

    // 6. Name Sign Plate
    const signGeo = new THREE.BoxGeometry(1.2, 0.35, 0.05);
    const signMat = new THREE.MeshStandardMaterial({
      color: 0xf5deb3,
      roughness: 0.9,
    });
    const sign = new THREE.Mesh(signGeo, signMat);
    sign.position.set(0, 1.85, 1.82);
    houseGroup.add(sign);

    return houseGroup;
  }
}
