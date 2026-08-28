import * as THREE from 'three';

const matGhost = color => new THREE.MeshStandardMaterial({ color, roughness: 0.5, transparent: true, opacity: 0.6, flatShading: true });
const matSolid = color => new THREE.MeshStandardMaterial({ color, roughness: 0.8, flatShading: true });

export class PlacementSystem {
  constructor(game) {
    this.game = game;
    this.active = false;
    this.itemKey = null;
    this.recipe = null;
    this.ghostGroup = null;
    this.rotationY = 0;
    this.targetPos = new THREE.Vector3();
  }

  startPlacement(itemKey, recipe) {
    if (this.active) this.cancelPlacement();

    this.active = true;
    this.itemKey = itemKey;
    this.recipe = recipe;
    this.rotationY = 0;

    const playerPos = this.game.player.group.position;
    const forward = new THREE.Vector3(0, 0, 2.0).applyQuaternion(this.game.player.group.quaternion);
    this.targetPos.copy(playerPos).add(forward);
    this.targetPos.y = 0;

    this.ghostGroup = this.createFurnitureMesh(itemKey, true);
    this.ghostGroup.position.copy(this.targetPos);
    this.game.scene.add(this.ghostGroup);

    this.game.hud.feedback('Ghost Mode: WASD position · Q/E rotate · ENTER place · ESC cancel');
  }

  cancelPlacement() {
    if (!this.active) return;
    this.ghostGroup?.removeFromParent();
    this.ghostGroup = null;
    this.active = false;
    this.itemKey = null;
    this.game.hud.feedback('Placement cancelled');
  }

  confirmPlacement() {
    if (!this.active || !this.ghostGroup) return;

    const placedPos = this.targetPos.clone();
    const rotY = this.rotationY;
    const itemKey = this.itemKey;

    // Deduct furniture inventory
    const inventory = this.game.hud.data.furnitureInventory ?? {};
    if ((inventory[itemKey] ?? 0) <= 0) {
      this.cancelPlacement();
      return;
    }

    inventory[itemKey]--;
    this.game.hud.data.furnitureInventory = inventory;

    // Save placed object
    this.game.hud.data.placedFurniture = this.game.hud.data.placedFurniture ?? [];
    this.game.hud.data.placedFurniture.push({
      itemKey,
      x: placedPos.x,
      y: placedPos.y,
      z: placedPos.z,
      rotY,
      interior: this.game.interiorOpen ? this.game.interiorOpen : 'island'
    });
    this.game.hud.setData();

    // Spawn permanent furniture entity
    this.spawnPermanentFurniture(itemKey, placedPos, rotY);

    this.ghostGroup.removeFromParent();
    this.ghostGroup = null;
    this.active = false;
    this.itemKey = null;

    this.game.audio.play('craft_complete');
    this.game.player.playAction('bounce');
    this.game.hud.feedback(`Placed ${this.recipe?.name ?? 'Furniture'}!`);
  }

  spawnPermanentFurniture(itemKey, pos, rotY) {
    const meshGroup = this.createFurnitureMesh(itemKey, false);
    meshGroup.position.copy(pos);
    meshGroup.rotation.y = rotY;
    this.game.scene.add(meshGroup);
    // Furniture is decorative/interactable; preserve freely walkable aisles.

    // Add seating interaction if it's a chair/bed/sofa/stool
    if (['wooden_chair', 'bamboo_stool', 'bamboo_bed', 'bamboo_sofa'].includes(itemKey)) {
      const seatLabel = itemKey.includes('bed') ? 'Rest on Bed 🛏️' : 'Sit on Chair 🪑';
      this.game.interactions.add({
        position: pos.clone(),
        active: true,
        priority: 4,
        label: () => this.game.player.action === 'sit' ? null : seatLabel,
        interact: (player) => {
          player.group.position.set(pos.x, 0, pos.z);
          player.playAction('sit');
          this.game.hud.feedback('✦ Resting on your placed furniture.');
          return true;
        }
      });
    }
  }

  update(dt, input) {
    if (!this.active || !this.ghostGroup) return;

    const moveStep = dt * 3.5;
    if (input.down('w') || input.down('up')) this.targetPos.z -= moveStep;
    if (input.down('s') || input.down('down')) this.targetPos.z += moveStep;
    if (input.down('a') || input.down('left')) this.targetPos.x -= moveStep;
    if (input.down('d') || input.down('right')) this.targetPos.x += moveStep;

    if (input.pressed('q')) this.rotationY += Math.PI / 4;
    if (input.pressed('e')) this.rotationY -= Math.PI / 4;

    if (input.pressed('enter')) {
      this.confirmPlacement();
      return;
    }
    if (input.pressed('escape')) {
      this.cancelPlacement();
      return;
    }

    this.ghostGroup.position.copy(this.targetPos);
    this.ghostGroup.rotation.y = this.rotationY;
  }

  createFurnitureMesh(itemKey, isGhost = false) {
    const group = new THREE.Group();
    const getMat = c => isGhost ? matGhost(0x52b788) : matSolid(c);

    if (itemKey === 'wooden_chair') {
      const seat = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.15, 1.2), getMat(0x8e6045));
      seat.position.y = 0.6;
      const back = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.2, 0.15), getMat(0x76503b));
      back.position.set(0, 1.2, -0.52);
      for (const x of [-0.5, 0.5]) {
        for (const z of [-0.5, 0.5]) {
          const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.6, 0.14), getMat(0x654321));
          leg.position.set(x, 0.3, z);
          group.add(leg);
        }
      }
      group.add(seat, back);
    } else if (itemKey === 'bamboo_stool') {
      const top = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 0.18, 12), getMat(0x52b788));
      top.position.y = 0.55;
      for (let i = 0; i < 3; i++) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.55, 8), getMat(0x2d6a4f));
        const a = (i / 3) * Math.PI * 2;
        leg.position.set(Math.cos(a) * 0.45, 0.28, Math.sin(a) * 0.45);
        group.add(leg);
      }
      group.add(top);
    } else if (itemKey === 'bamboo_table') {
      const top = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.18, 1.8), getMat(0x52b788));
      top.position.y = 0.9;
      for (const x of [-1.0, 1.0]) {
        for (const z of [-0.7, 0.7]) {
          const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.9, 8), getMat(0x2d6a4f));
          leg.position.set(x, 0.45, z);
          group.add(leg);
        }
      }
      group.add(top);
    } else if (itemKey === 'bamboo_lamp') {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.4, 0.4, 8), getMat(0x2d6a4f));
      base.position.y = 0.2;
      const shoot = new THREE.Mesh(new THREE.ConeGeometry(0.35, 1.2, 8), getMat(0x52b788));
      shoot.position.y = 0.9;
      group.add(base, shoot);
      if (!isGhost) {
        const light = new THREE.PointLight(0xffb703, 0, 8);
        light.name = 'lampLight';
        light.position.y = 1.2;
        group.add(light);
      }
    } else if (itemKey === 'bamboo_screen') {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.4, 0.15), getMat(0x40916c));
      frame.position.y = 1.2;
      group.add(frame);
    } else if (itemKey === 'bamboo_bed') {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.4, 4.8), getMat(0x2d6a4f));
      frame.position.y = 0.2;
      const mattress = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.35, 4.4), getMat(0xfdfbf7));
      mattress.position.y = 0.5;
      const pillow = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.2, 1.0), getMat(0x52b788));
      pillow.position.set(0, 0.7, -1.5);
      group.add(frame, mattress, pillow);
    } else if (itemKey === 'bamboo_sofa') {
      const base = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.45, 1.6), getMat(0x40916c));
      base.position.y = 0.25;
      const back = new THREE.Mesh(new THREE.BoxGeometry(3.6, 1.2, 0.3), getMat(0x2d6a4f));
      back.position.set(0, 0.85, -0.65);
      const cushion = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.25, 1.3), getMat(0x52b788));
      cushion.position.set(0, 0.5, 0.1);
      group.add(base, back, cushion);
    } else {
      const box = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.2, 1.2), getMat(0x8e6045));
      box.position.y = 0.6;
      group.add(box);
    }

    return group;
  }
}
