import * as THREE from 'three';
import { FishEntity } from '../entities/Fish.js';

const ZONES = { 
  river: { center: new THREE.Vector3(-12, .05, 0), size: new THREE.Vector3(7, 0, 90), maxFish: 5 }, 
  pond: { center: new THREE.Vector3(22, .05, 20), size: new THREE.Vector3(10, 0, 10), maxFish: 0 }, 
  ocean: { center: new THREE.Vector3(0, -.1, -54), size: new THREE.Vector3(80, 0, 12), maxFish: 0 } 
};

export class FishingSystem {
  constructor(game) { 
    this.game = game; 
    this.state = 'IDLE'; 
    this.timer = 0; 
    this.zone = 'river'; 
    this.hookedFish = null; 
    this.bobber = null; 
    this.line = null; 
    this.catchMesh = null; 
    this.splash = []; 
    this.target = new THREE.Vector3(); 
    this.start = new THREE.Vector3(); 
    this.lineStart = new THREE.Vector3(); 
    this.waterFish = []; 
    
    // Spawn initial fish
    Object.entries(ZONES).forEach(([zoneName, zoneData]) => { 
      for (let i = 0; i < zoneData.maxFish; i++) {
        this.waterFish.push(new FishEntity(this.game, zoneData, zoneName));
      }
    }); 
  }
  
  get isLocked() { return this.state !== 'IDLE'; }
  canCast() { return this.game.player.tool === 'rod' && this.state === 'IDLE'; }
  
  cast(zone) { 
    if (!this.canCast(zone)) { 
      this.game.hud.feedback(this.game.player.tool === 'rod' ? '낚싯줄이 이미 물에 있어요' : '낚싯대를 먼저 선택하세요'); 
      return false; 
    } 
    const p = this.game.player.group.position; 
    const towardWater = zone === 'ocean' ? p.clone().setY(0).normalize() : ZONES[zone].center.clone().sub(p).setY(0).normalize(); 
    this.game.player.group.rotation.y = Math.atan2(towardWater.x, towardWater.z); 
    this.game.player.playAction('cast'); 
    
    this.state = 'CASTING'; 
    this.zone = zone; 
    this.hookedFish = null; 
    this.timer = .62; 
    this.game.audio.play('fishing_cast'); 
    this.start.set(p.x + towardWater.x * .6, 1.25, p.z + towardWater.z * .6); 
    this.target.copy(p).addScaledVector(towardWater, 4.2); 
    this.target.y = .1;
    
    this.bobber = new THREE.Mesh(new THREE.SphereGeometry(.14, 10, 8), new THREE.MeshStandardMaterial({ color: 0xf7f0d2, emissive: 0xd6594a, emissiveIntensity: .25 })); 
    this.bobber.position.copy(this.start); 
    this.game.scene.add(this.bobber); 
    
    this.line = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xf9f0cf })); 
    this.game.scene.add(this.line); 
    
    return true; 
  }

  registerCandidateFish(fishEntity, distSq) {
    if (this.state !== 'WAITING') return;
    
    // Nearest fish selection logic
    if (!this.candidateFish || distSq < this.candidateDistSq) {
      this.candidateFish = fishEntity;
      this.candidateDistSq = distSq;
    }
  }

  beginNibble(fishEntity) { 
    if (this.state !== 'WAITING') return; 
    this.hookedFish = fishEntity; 
    this.state = 'NIBBLE'; 
    this.game.audio.play('fish_nibble'); 
  }
  
  beginBite(fishEntity) {
    if (this.state !== 'NIBBLE' && this.state !== 'WAITING') return;
    this.hookedFish = fishEntity;
    this.state = 'BITE';
    const buff = this.game.hud.data.activeFoodBuff;
    this.timer = fishEntity.fishData.reactionWindow * (buff?.reaction ?? 1); 
    this.game.audio.play('fish_bite');
    this.addSplash();
    this.game.hud.feedback('! BITE — PRESS E NOW!');
  }

  update(dt, input) {
    // Process fish respawn
    this.updateRespawn(dt);
    
    // Reset candidate each frame to pick nearest detecting fish
    this.candidateFish = null;
    this.candidateDistSq = Infinity;
    
    // Update all fish entities
    this.waterFish.forEach(fish => fish.update(dt, this));
    
    // If a candidate found the bobber, make it notice!
    if (this.candidateFish && !this.hookedFish && this.state === 'WAITING') {
      this.hookedFish = this.candidateFish;
      this.hookedFish.startNotice();
    }
    
    if (this.state === 'IDLE') return;

    const p = this.game.player.group.position;
    this.lineStart.set(p.x, p.y + 1.35, p.z);
    if (this.line && this.bobber) this.line.geometry.setFromPoints([this.lineStart, this.bobber.position]);

    if (input.pressed('escape') && ['CASTING', 'WAITING', 'NIBBLE'].includes(this.state)) {
      this.game.hud.feedback('LINE REELED IN');
      this.hookedFish?.escape();
      this.clear();
      return;
    }

    if (this.state === 'CASTING') {
      this.timer -= dt;
      const t = 1 - this.timer / 0.62;
      this.bobber.position.lerpVectors(this.start, this.target, t);
      this.bobber.position.y = 0.1 + Math.sin(t * Math.PI) * 1.5;
      if (this.timer <= 0) {
        this.bobber.position.copy(this.target);
        this.addSplash();
        this.game.audio.play('bobber_splash');
        this.state = 'WAITING';
        this.game.showTutorialHint('fishing', 'Watch the bobber. Press E when the fish bites.');
      }
    } else if (this.state === 'WAITING') {
      this.bobber.position.y = 0.12 + Math.sin(performance.now() * 0.006) * 0.025;
      // Fish handles inspection and transitions to NIBBLE
    } else if (this.state === 'NIBBLE') {
      this.bobber.position.y = 0.1 + Math.sin(performance.now() * 0.022) * 0.05;
      if (input.pressed('e')) {
        this.game.hud.feedback('Too early! Fish escapes.');
        this.hookedFish?.escape();
        this.game.audio.play('fish_escape');
        this.clear();
      }
    } else if (this.state === 'BITE') {
      this.timer -= dt;
      this.bobber.position.y = -0.18 + Math.sin(performance.now() * 0.03) * 0.05;
      if (input.pressed('e')) {
        this.state = 'REEL';
        this.timer = 0.8;
        this.game.player.playAction('cast');
        this.hookedFish.caught = true; // Stop AI
        this.game.audio.play('fish_catch');
      } else if (this.timer <= 0) {
        this.hookedFish?.escape();
        this.game.audio.play('fish_escape');
        this.game.hud.feedback('THE FISH GOT AWAY.');
        this.clear();
      }
    } else if (this.state === 'REEL') {
      this.timer -= dt;
      const t = 1 - Math.max(this.timer, 0) / 0.8;
      this.bobber.position.lerp(p, dt * 7);
      
      if (this.hookedFish) {
        // Water jump arc!
        this.hookedFish.visualRoot.position.lerpVectors(this.target, p, t);
        this.hookedFish.visualRoot.position.y = 0.15 + Math.sin(t * Math.PI) * 1.5;
        this.hookedFish.visualRoot.rotation.z += dt * 9; // Flapping around
      }
      
      if (this.timer <= 0) {
        this.game.hud.addFish(this.hookedFish.fishData);
        this.game.player.playAction('hop'); // Celebratory hop on catch!
        this.state = 'CATCH_DISPLAY';
        this.timer = 1.5;
        this.game.hud.feedback(`${this.hookedFish.fishData.name} +1 획득`);
      }
    } else if (this.state === 'CATCH_DISPLAY') {
      this.timer -= dt;
      if (input.pressed('e') || this.timer <= 0) {
        this.hookedFish.remove();
        this.waterFish = this.waterFish.filter(f => f !== this.hookedFish);
        this.clear();
      }
    }

    this.updateSplashes(dt);
  }

  updateRespawn(dt) {
    if (Math.random() < dt * 0.1) { // Occasional respawn check
      Object.entries(ZONES).forEach(([zoneName, zoneData]) => { 
        const count = this.waterFish.filter(f => f.zoneName === zoneName).length;
        if (count < zoneData.maxFish) {
           this.waterFish.push(new FishEntity(this.game, zoneData, zoneName));
        }
      });
    }
  }

  updateSplashes(dt) {
    this.splash.forEach(s => {
      s.age += dt;
      s.scale.setScalar(1 + s.age * 4);
      s.material.opacity = Math.max(0, 0.65 - s.age * 1.6);
    });
    this.splash = this.splash.filter(s => {
      if (s.age > 0.45) {
        s.removeFromParent();
        s.material.dispose();
        s.geometry.dispose();
        return false;
      }
      return true;
    });
  }

  addSplash() { 
    for (let i = 0; i < 5; i++) { 
      const s = new THREE.Mesh(new THREE.RingGeometry(.05, .1, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .65, side: THREE.DoubleSide })); 
      s.rotation.x = -Math.PI / 2; 
      s.position.copy(this.bobber?.position ?? this.target); 
      s.position.x += (i - 2) * .12; 
      s.position.z += (i % 2) * .1; 
      s.age = 0; 
      this.game.scene.add(s); 
      this.splash.push(s); 
    } 
  }
  
  clear() { 
    this.bobber?.removeFromParent(); 
    this.line?.removeFromParent(); 
    this.catchMesh?.removeFromParent(); 
    this.bobber = this.line = this.catchMesh = null; 
    
    if (this.hookedFish && !this.hookedFish.caught) {
      if (this.hookedFish.state !== 'ESCAPE') this.hookedFish.state = 'WANDER';
    }
    this.hookedFish = null; 
    this.state = 'IDLE'; 
  }
}
