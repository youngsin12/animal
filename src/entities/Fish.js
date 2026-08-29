import * as THREE from 'three';
import { FISH_DATA, FISH_BY_ZONE, RARITY_WEIGHTS, FISH_SPRITE_UV } from '../data/fishData.js';

const textureLoader = new THREE.TextureLoader();
const fishTexture = textureLoader.load('/textures/fish_sprites.jpg');
fishTexture.colorSpace = THREE.SRGBColorSpace;

const TEMP_VEC3 = new THREE.Vector3();

export class FishEntity {
  constructor(game, zoneData, zoneName) {
    this.game = game;
    this.zoneData = zoneData; // { center, radius }
    this.zoneName = zoneName;
    
    // Pick specific fish type for this entity
    this.fishData = this.pickRandomFishForZone(zoneName);
    
    this.state = 'WANDER';
    this.active = true;
    this.caught = false;
    
    this.position = new THREE.Vector3();
    this.velocity = new THREE.Vector3();
    this.target = new THREE.Vector3();
    
    this.timer = 0;
    this.nibbleCount = 0;
    
    // Make them swim much closer to the surface (0.02 to 0.06m below)
    this.depthOffset = 0.02 + Math.random() * 0.04; 
    
    this.setupVisuals();
    this.spawn();
  }

  pickRandomFishForZone(zoneName) {
    let roll = Math.random() * 100;
    const list = FISH_BY_ZONE[zoneName] || FISH_BY_ZONE.river;
    for (const fish of list) {
      roll -= RARITY_WEIGHTS[fish.rarity];
      if (roll <= 0) return fish;
    }
    return list[0];
  }

  setupVisuals() {
    this.visualRoot = new THREE.Group();
    
    const uv = FISH_SPRITE_UV[this.fishData.id] || FISH_SPRITE_UV.creek_minnow;
    
    // Create a specific texture clone for this fish's offset
    const tex = fishTexture.clone();
    tex.needsUpdate = true;
    tex.repeat.set(1/3, 1/3);
    tex.offset.set((uv.x / 100) * (2/3), ((100 - uv.y) / 100) * (2/3));
    
    // Plane geometry for the 2D fish image
    const s = this.fishData.size * 1.8; // Adjust size to look good
    const geo = new THREE.PlaneGeometry(s * 1.5, s);
    
    // Use MultiplyBlending so the cream/white background becomes transparent
    // and the fish itself appears like a colored shadow under the water!
    const mat = new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      blending: THREE.MultiplyBlending,
      opacity: 0.95,
      depthWrite: false,
      depthTest: false // Render on top of opaque river bed
    });

    this.mesh = new THREE.Mesh(geo, mat);
    this.mesh.rotation.x = -Math.PI / 2;
    // The fish in the image face left. So we rotate the plane so that left points forward (+Z).
    this.mesh.rotation.z = Math.PI / 2;
    this.mesh.renderOrder = 10;
    
    this.visualRoot.add(this.mesh);
    this.game.scene.add(this.visualRoot);
  }

  getRandomPosition() {
    if (this.zoneData.size) {
      // Box based
      const x = this.zoneData.center.x + (Math.random() - 0.5) * this.zoneData.size.x;
      const z = this.zoneData.center.z + (Math.random() - 0.5) * this.zoneData.size.z;
      return new THREE.Vector3(x, this.zoneData.center.y - this.depthOffset, z);
    } else {
      // Circle based fallback
      const angle = Math.random() * Math.PI * 2;
      const r = Math.random() * (this.zoneData.radius - 1);
      return new THREE.Vector3(
        this.zoneData.center.x + Math.cos(angle) * r,
        this.zoneData.center.y - this.depthOffset,
        this.zoneData.center.z + Math.sin(angle) * r
      );
    }
  }

  spawn() {
    this.position.copy(this.getRandomPosition());
    this.visualRoot.position.copy(this.position);
    this.setNewWanderTarget();
  }

  setNewWanderTarget() {
    this.target.copy(this.getRandomPosition());
  }

  update(dt, fishingSystem) {
    if (!this.active || this.caught) return;

    const bobber = fishingSystem.bobber;
    
    switch (this.state) {
      case 'WANDER':
        this.updateWander(dt, bobber, fishingSystem);
        break;
      case 'IDLE':
        this.updateIdle(dt, bobber, fishingSystem);
        break;
      case 'NOTICE_BOBBER':
        this.updateNotice(dt, bobber);
        break;
      case 'APPROACH_BOBBER':
        this.updateApproach(dt, bobber);
        break;
      case 'INSPECT_BOBBER':
        this.updateInspect(dt, bobber);
        break;
      case 'NIBBLE':
        this.updateNibble(dt, bobber);
        break;
      case 'BITE':
        // Waiting for player to reel
        break;
      case 'ESCAPE':
        this.updateEscape(dt);
        break;
    }

    // Apply swaying motion and gentle pulsing scale for swimming feeling
    if (this.velocity.lengthSq() > 0.01) {
      const time = performance.now() * 0.001;
      this.visualRoot.rotation.y += Math.sin(time * 10 * this.fishData.swimSpeed) * 0.015;
      
      // Pulse scale slightly to draw the eye
      const scaleBase = 1.0 + Math.sin(time * 8) * 0.05;
      this.visualRoot.scale.setScalar(scaleBase);
    } else {
      this.visualRoot.scale.setScalar(1.0);
    }
  }

  moveTowardsTarget(dt, speedMultiplier = 1.0) {
    TEMP_VEC3.subVectors(this.target, this.position);
    const dist = TEMP_VEC3.length();
    
    if (dist > 0.05) {
      TEMP_VEC3.normalize();
      const speed = this.fishData.swimSpeed * speedMultiplier * dt;
      this.velocity.copy(TEMP_VEC3).multiplyScalar(speed);
      
      this.position.add(this.velocity);
      
      // Smooth rotation
      const targetAngle = Math.atan2(this.velocity.x, this.velocity.z);
      // Simple lerp angle
      const currentAngle = this.visualRoot.rotation.y;
      
      // Shortest path angle diff
      let diff = targetAngle - currentAngle;
      while (diff < -Math.PI) diff += Math.PI * 2;
      while (diff > Math.PI) diff -= Math.PI * 2;
      
      this.visualRoot.rotation.y += diff * 5 * dt;
    }
    
    this.visualRoot.position.copy(this.position);
    return dist;
  }

  updateWander(dt, bobber, fishingSystem) {
    const dist = this.moveTowardsTarget(dt, 0.7);
    if (dist < 0.5) {
      this.state = 'IDLE';
      this.timer = 0.5 + Math.random() * 1.5;
    }
    this.checkBobberDetection(bobber, fishingSystem);
  }

  updateIdle(dt, bobber, fishingSystem) {
    this.timer -= dt;
    if (this.timer <= 0) {
      this.setNewWanderTarget();
      this.state = 'WANDER';
    }
    this.checkBobberDetection(bobber, fishingSystem);
  }

  checkBobberDetection(bobber, fishingSystem) {
    // Bobber detection radius: ~3-4m
    if (bobber && fishingSystem.zone === this.zoneName && fishingSystem.state === 'WAITING' && !fishingSystem.hookedFish) {
      const distSq = this.position.distanceToSquared(bobber.position);
      if (distSq < 16) { // 4m radius (4*4=16)
        // Request to be the hooked fish (nearest check happens in fishing system)
        fishingSystem.registerCandidateFish(this, distSq);
      }
    }
  }

  startNotice() {
    this.state = 'NOTICE_BOBBER';
    this.timer = 0.3 + Math.random() * 0.4;
  }

  updateNotice(dt, bobber) {
    this.timer -= dt;
    // Turn towards bobber
    TEMP_VEC3.subVectors(bobber.position, this.position).normalize();
    const targetAngle = Math.atan2(TEMP_VEC3.x, TEMP_VEC3.z);
    
    let diff = targetAngle - this.visualRoot.rotation.y;
    while (diff < -Math.PI) diff += Math.PI * 2;
    while (diff > Math.PI) diff -= Math.PI * 2;
    
    this.visualRoot.rotation.y += diff * 8 * dt;

    if (this.timer <= 0) {
      this.state = 'APPROACH_BOBBER';
    }
  }

  updateApproach(dt, bobber) {
    // Target is slightly near bobber, not directly on it
    this.target.copy(bobber.position);
    this.target.y = this.position.y;
    
    const dist = this.moveTowardsTarget(dt, 0.6); // Slightly slower approach
    
    if (dist < 0.45) {
      this.state = 'INSPECT_BOBBER';
      this.timer = 0.5 + Math.random() * 0.7;
      this.nibbleCount = Math.floor(Math.random() * 2) + 1; // 1 to 2 nibbles
    }
  }

  updateInspect(dt, bobber) {
    this.timer -= dt;
    
    // Circle around the bobber slowly
    const time = performance.now() * 0.001;
    this.target.set(
      bobber.position.x + Math.cos(time) * 0.4,
      this.position.y,
      bobber.position.z + Math.sin(time) * 0.4
    );
    this.moveTowardsTarget(dt, 0.4);

    if (this.timer <= 0) {
      if (this.nibbleCount > 0) {
        this.state = 'NIBBLE';
        this.timer = 0.4;
        this.nibbleCount--;
        this.game.fishing.beginNibble(this);
      } else {
        this.state = 'BITE';
        this.game.fishing.beginBite(this);
      }
    }
  }

  updateNibble(dt, bobber) {
    this.timer -= dt;
    
    // Dart towards bobber slightly
    if (this.timer > 0.2) {
      this.target.copy(bobber.position).setY(this.position.y);
      this.moveTowardsTarget(dt, 1.5);
    } else {
      // Dart away slightly
      TEMP_VEC3.subVectors(this.position, bobber.position).normalize().multiplyScalar(0.2);
      this.target.copy(this.position).add(TEMP_VEC3);
      this.moveTowardsTarget(dt, -1.0); // move backwards
    }

    if (this.timer <= 0) {
      this.state = 'INSPECT_BOBBER';
      this.timer = 0.5 + Math.random() * 0.5;
    }
  }

  escape() {
    if (this.caught) return;
    this.state = 'ESCAPE';
    this.timer = 2.0; // Flee for 2 seconds
    
    // Pick target far away from player/bobber
    TEMP_VEC3.subVectors(this.position, this.game.player.group.position).normalize().multiplyScalar(6);
    this.target.copy(this.position).add(TEMP_VEC3);
  }

  updateEscape(dt) {
    this.timer -= dt;
    this.moveTowardsTarget(dt, 2.5); // Flee fast!
    
    if (this.timer <= 0) {
      this.state = 'WANDER';
      this.setNewWanderTarget();
    }
  }

  remove() {
    this.visualRoot.removeFromParent();
    this.mesh.material.dispose();
    this.mesh.geometry.dispose();
    this.active = false;
  }
}
