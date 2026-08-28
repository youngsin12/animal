import * as THREE from 'three';
import { Fruit } from './Fruit.js';

const FRUIT_REGROW_MS = 120000;
const STUMP_REGROW_MS = 180000;

export class Tree {
  constructor(position, { fruit = false, onDropWood, onDropFruit, id = 'tree', state = {}, onStateChange = () => {} }) {
    this.group = new THREE.Group();
    this.group.position.copy(position);
    this.position = this.group.position;
    // Use the trunk footprint, not the full crown, so walking around a tree feels natural.
    this.radius = 0.62;
    this.isFruit = fruit;
    this.id = id;
    this.onDropWood = onDropWood;
    this.onDropFruit = onDropFruit;
    this.onStateChange = onStateChange;

    this.hp = state.hp ?? 3;
    this.active = !state.chopped;
    this.fruitReady = state.fruitReady ?? true;
    this.regrowAt = state.regrowAt ?? 0;
    this.shakeTime = 0;
    this.shakeAmount = 0;
    this.fallen = Boolean(state.chopped);

    // Fall direction vector (opposite player)
    this.fallAngle = state.fallAngle ?? 0;
    this.fallProgress = 0;
    this.isFalling = false;
    this.fallImpactTriggered = false;

    // Trunk
    this.trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.43, 2.3, 7), new THREE.MeshStandardMaterial({ color: 0x805a43, roughness: 0.9 }));
    this.trunk.position.y = 1.15;
    this.trunk.castShadow = true;
    this.group.add(this.trunk);

    // Stump
    this.stump = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.55, 0.36, 7), new THREE.MeshStandardMaterial({ color: 0x76503b }));
    this.stump.position.y = 0.18;
    this.stump.visible = this.fallen;
    this.stump.castShadow = true;
    this.group.add(this.stump);

    // Crown
    this.crown = new THREE.Group();
    this.crown.position.y = 2.7;
    for (const [x, y, z, s] of [[0, 0, 0, 1.12], [0.5, 0.1, 0.1, 0.78], [-0.5, 0.12, 0.1, 0.74], [0.08, 0.36, -0.35, 0.72]]) {
      const leaf = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), new THREE.MeshStandardMaterial({ color: fruit ? 0x5eaa61 : 0x4c9866, flatShading: true }));
      leaf.position.set(x, y, z);
      leaf.castShadow = true;
      this.crown.add(leaf);
    }
    this.group.add(this.crown);

    this.fruitMeshes = [];
    if (fruit && this.fruitReady && !this.fallen) {
      this.createFruit();
    }

    if (this.fallen) {
      this.trunk.visible = false;
      this.crown.visible = false;
    }
  }

  createFruit() {
    if (!this.isFruit) return;
    this.fruitMeshes.forEach(m => m.removeFromParent());
    this.fruitMeshes = [];
    for (const [x, y, z] of [[-0.55, -0.08, 0.42], [0.55, 0.1, 0.25], [0.05, 0.48, 0.48]]) {
      const f = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), new THREE.MeshStandardMaterial({ color: 0xf18d55 }));
      f.position.set(x, y, z);
      this.crown.add(f);
      this.fruitMeshes.push(f);
    }
    this.fruitReady = true;
  }

  save(state) {
    this.onStateChange(this.id, state);
  }

  label(tool, playerPos) {
    if (!this.active) return null;
    if (playerPos && this.position.distanceTo(playerPos) > 3.2) return null; // Interaction distance

    if (this.isFruit && this.fruitReady && this.fruitMeshes.length > 0) {
      if (tool === 'hands') return '[E] Shake Fruit Tree';
      if (tool === 'axe') return `[E] Chop Fruit Tree (${this.hp}/3)`;
      return '[1] Equip Hands to Shake';
    }

    if (tool === 'axe') return `[E] Chop Tree (${this.hp}/3)`;
    return '[2] Equip Axe to Chop';
  }

  interact(player, game) {
    if (!this.active) return false;
    const dist = player.group.position.distanceTo(this.position);
    if (dist > 2.8) return false;

    // Check Fruit Shake with Hands
    if (this.isFruit && player.tool === 'hands' && this.fruitReady && this.fruitMeshes.length > 0) {
      player.turnToward(this.position);
      player.playAction('shake');
      game.audio.play('tree_shake');

      this.shakeTime = 0.7;
      this.shakeAmount = 0.6;
      this.fruitReady = false;
      this.regrowAt = Date.now() + FRUIT_REGROW_MS;
      this.save({ fruitReady: false, regrowAt: this.regrowAt });

      game.showTutorialHint('fruit', 'Use your hands to shake fruit trees.');

      const fruitsToDrop = [...this.fruitMeshes];
      this.fruitMeshes = [];

      // Drop 3 fruits sequentially at 0.18s, 0.28s, 0.38s
      const dropTimings = [180, 280, 380];
      fruitsToDrop.forEach((mesh, index) => {
        setTimeout(() => {
          const worldPos = new THREE.Vector3();
          mesh.getWorldPosition(worldPos);
          mesh.removeFromParent();

          game.audio.play('fruit_drop');
          const angle = Math.random() * Math.PI * 2;
          const dropRadius = 0.7 + Math.random() * 0.8;
          const dropTarget = new THREE.Vector3(
            this.position.x + Math.cos(angle) * dropRadius,
            0,
            this.position.z + Math.sin(angle) * dropRadius
          );

          game.addFruit(new Fruit(worldPos, () => game.hud.add('fruit'), new THREE.Vector3(
            (dropTarget.x - worldPos.x) * 1.5,
            1.6 + Math.random() * 0.6,
            (dropTarget.z - worldPos.z) * 1.5
          )));
        }, dropTimings[index] || 200);
      });

      game.hud.feedback('FRUIT SHAKEN!');
      return true;
    }

    // Chop Tree with Axe
    if (player.tool === 'axe') {
      player.turnToward(this.position);
      player.playAction('chop');
      game.audio.play('axe_swing');

      game.showTutorialHint('tree', 'Press 2 to equip your Axe.');

      // Damage applies strictly at 0.28s Impact Frame
      setTimeout(() => {
        if (!this.active) return;
        this.hp--;
        this.shakeTime = 0.35;
        this.shakeAmount = 0.2 + (3 - this.hp) * 0.15;

        game.audio.play('axe_hit');
        game.spawnWoodChips(this.position);
        game.triggerCameraImpulse(0.12);

        if (this.hp > 0) {
          game.hud.feedback(`CHOP! ${this.hp}/3 HP`);
        } else {
          // Tree Fall Sequence
          this.active = false;
          this.fallen = true;
          this.isFalling = true;
          this.fallProgress = 0;
          this.stump.visible = true;

          // Fall direction opposite player
          const dir = this.position.clone().sub(player.group.position).setY(0).normalize();
          this.fallAngle = Math.atan2(dir.x, dir.z);
          this.regrowAt = Date.now() + STUMP_REGROW_MS;
          this.save({ chopped: true, regrowAt: this.regrowAt, fallAngle: this.fallAngle });

          game.hud.feedback('TIMBER!');
        }
      }, 280); // 0.28s impact frame

      return true;
    }

    return false;
  }

  regrow() {
    this.fallen = false;
    this.active = true;
    this.hp = 3;
    this.isFalling = false;
    this.fallProgress = 0;
    this.fallImpactTriggered = false;

    this.trunk.visible = true;
    this.crown.visible = true;
    this.stump.visible = false;
    this.trunk.rotation.set(0, 0, 0);
    this.crown.rotation.set(0, 0, 0);
    this.regrowAt = 0;

    if (this.isFruit) {
      this.createFruit();
    }
    this.save({ chopped: false, fruitReady: this.fruitReady, hp: 3 });
  }

  update(dt, game) {
    const now = Date.now();

    if (this.isFalling) {
      this.fallProgress += dt / 0.9; // 0.9s fall sequence
      const p = Math.min(1, this.fallProgress);

      // 0.0 lean -> 0.3 rotation increase -> 0.7 near ground -> 0.9 ground impact
      const fallRot = Math.sin(p * (Math.PI / 2)) * (Math.PI / 2);
      this.trunk.rotation.x = Math.cos(this.fallAngle) * fallRot;
      this.trunk.rotation.z = -Math.sin(this.fallAngle) * fallRot;
      this.crown.rotation.x = this.trunk.rotation.x;
      this.crown.rotation.z = this.trunk.rotation.z;

      if (p >= 1.0 && !this.fallImpactTriggered) {
        this.fallImpactTriggered = true;
        this.isFalling = false;
        this.trunk.visible = false;
        this.crown.visible = false;

        // Ground Impact: dust, leaf particles, camera shake, sound
        if (game) {
          game.audio.play('tree_fall');
          game.spawnFallParticles(this.position);
          game.triggerCameraImpulse(0.35);

          // Wood spawn (2~4 pieces)
          const woodCount = 2 + Math.floor(Math.random() * 3);
          for (let i = 0; i < woodCount; i++) {
            const angle = (i / woodCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.5;
            const dist = 1.0 + Math.random() * 0.8;
            const spawnPos = this.position.clone().add(new THREE.Vector3(
              Math.cos(angle) * dist,
              0.4 + Math.random() * 0.2, // 0.3~0.6m height
              Math.sin(angle) * dist
            ));
            game.addWood(spawnPos);
          }
        }
      }
      return;
    }

    if (this.fallen) {
      if (now >= this.regrowAt) {
        this.regrow();
      }
      return;
    }

    // Gentle crown sway & hit shake
    if (this.shakeTime > 0) {
      this.shakeTime -= dt;
      const shakeFactor = Math.sin(performance.now() * 0.04) * this.shakeAmount;
      this.crown.rotation.z = shakeFactor;
      this.trunk.rotation.z = shakeFactor * 0.3;
    } else {
      this.crown.rotation.z = Math.sin(performance.now() * 0.002 + this.position.x) * 0.025;
      this.trunk.rotation.z = 0;
    }

    // Regrow fruit
    if (this.isFruit && !this.fruitReady && now >= this.regrowAt) {
      this.createFruit();
      this.save({ fruitReady: true });
    }
  }
}
