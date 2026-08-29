import * as THREE from 'three';
import { npcChatter } from '../data/npcChatter.js';

const APPROACH = 'AMBIENT_APPROACH';
const TALK = 'AMBIENT_TALK';
const AVAILABLE = new Set(['IDLE', 'LOOK_AROUND']);

function makeTexture(text) {
  const canvas = document.createElement('canvas');
  canvas.width = 384; canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fffbed'; ctx.strokeStyle = '#e6bf7b'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(8, 8, 368, 92, 24); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#315b54'; ctx.font = '700 22px Nunito, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const lines = []; let line = '';
  for (const word of text.split(' ')) {
    const next = `${line} ${word}`.trim();
    if (line && ctx.measureText(next).width > 330) { lines.push(line); line = word; } else line = next;
  }
  lines.push(line);
  lines.slice(0, 2).forEach((value, i) => ctx.fillText(value, 192, 40 + i * 28));
  return new THREE.CanvasTexture(canvas);
}

function makeBubble() {
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthWrite: false }));
  sprite.position.y = 3.2; sprite.scale.set(2.8, .93, 1); sprite.visible = false;
  return sprite;
}

function setText(sprite, text) {
  sprite.material.map?.dispose();
  sprite.material.map = makeTexture(text);
  sprite.material.needsUpdate = true;
}

function dispose(sprite) {
  sprite.removeFromParent(); sprite.material.map?.dispose(); sprite.material.dispose();
}

export class NpcConversationSystem {
  constructor(game) {
    this.game = game; this.active = null; this.cooldowns = new Map(); this.checkTimer = 2.5;
  }

  key(a, b) { return [a.name, b.name].sort().join(':'); }
  eligible(npc) { return Boolean(npc?.active !== false && !npc.previewActive && AVAILABLE.has(npc.state)); }

  findPair() {
    const candidates = [];
    for (const [firstName, secondName, lines] of npcChatter) {
      const first = this.game.villagers.find(npc => npc.name === firstName);
      const second = this.game.villagers.find(npc => npc.name === secondName);
      if (!this.eligible(first) || !this.eligible(second)) continue;
      const key = this.key(first, second);
      if ((this.cooldowns.get(key) ?? 0) > performance.now()) continue;
      const distance = first.position.distanceTo(second.position);
      const midpoint = first.position.clone().add(second.position).multiplyScalar(.5);
      if (distance <= 18 && this.game.island.isNpcSafe(midpoint)) candidates.push({ first, second, lines, key, distance });
    }
    candidates.sort((a, b) => a.distance - b.distance);
    return candidates[Math.floor(Math.random() * Math.min(3, candidates.length))] ?? null;
  }

  begin(pair) {
    if (!pair) return false;
    const midpoint = pair.first.position.clone().add(pair.second.position).multiplyScalar(.5);
    const direction = pair.second.position.clone().sub(pair.first.position).setY(0).normalize();
    Object.assign(pair, {
      phase: 'approach', time: 0, turn: -1,
      firstSpot: midpoint.clone().addScaledVector(direction, -1.05),
      secondSpot: midpoint.clone().addScaledVector(direction, 1.05),
      bubbleA: makeBubble(), bubbleB: makeBubble()
    });
    pair.first.group.add(pair.bubbleA); pair.second.group.add(pair.bubbleB);
    for (const npc of [pair.first, pair.second]) {
      npc.state = APPROACH; npc.wait = 30;
      if (npc.bubble) npc.bubble.visible = false;
    }
    this.active = pair;
    return true;
  }

  move(npc, target, dt) {
    const delta = target.clone().sub(npc.position).setY(0);
    if (delta.lengthSq() < .04) return true;
    delta.normalize();
    const next = npc.position.clone().addScaledVector(delta, dt * .9);
    if (!this.game.island.isNpcSafe(next)) return false;
    npc.position.copy(next);
    npc.group.rotation.y = THREE.MathUtils.lerp(npc.group.rotation.y, Math.atan2(delta.x, delta.z), Math.min(1, dt * 7));
    return false;
  }

  showTurn(index) {
    const talk = this.active; const first = index % 2 === 0;
    talk.turn = index; talk.bubbleA.visible = first; talk.bubbleB.visible = !first;
    setText(first ? talk.bubbleA : talk.bubbleB, talk.lines[index]);
  }

  startTalking() {
    this.active.phase = 'talk'; this.active.time = 0;
    for (const npc of [this.active.first, this.active.second]) { npc.state = TALK; npc.wait = 30; }
    this.showTurn(0);
  }

  finish(interrupted = false) {
    const talk = this.active; if (!talk) return;
    dispose(talk.bubbleA); dispose(talk.bubbleB);
    for (const npc of [talk.first, talk.second]) {
      if (npc.state === TALK || npc.state === APPROACH) { npc.state = 'IDLE'; npc.wait = 2 + Math.random() * 2; }
    }
    this.cooldowns.set(talk.key, performance.now() + (interrupted ? 10000 : 30000));
    this.active = null; this.checkTimer = interrupted ? 6 : 12 + Math.random() * 8;
  }

  update(dt) {
    if (this.game.interiorOpen || this.game.dialogue.active || this.game.miroPreview?.active) { this.finish(true); return; }
    if (!this.active) {
      this.checkTimer -= dt;
      if (this.checkTimer <= 0 && !this.begin(this.findPair())) this.checkTimer = 4;
      return;
    }
    const talk = this.active;
    if (!talk.first.active || !talk.second.active || talk.first.previewActive || talk.second.previewActive) { this.finish(true); return; }
    talk.time += dt;
    if (talk.phase === 'approach') {
      talk.first.state = APPROACH; talk.second.state = APPROACH;
      const readyA = this.move(talk.first, talk.firstSpot, dt);
      const readyB = this.move(talk.second, talk.secondSpot, dt);
      if (readyA && readyB) this.startTalking(); else if (talk.time > 16) this.finish(true);
      return;
    }
    talk.first.state = TALK; talk.second.state = TALK;
    talk.first.group.lookAt(talk.second.position.x, talk.first.position.y, talk.second.position.z);
    talk.second.group.lookAt(talk.first.position.x, talk.second.position.y, talk.first.position.z);
    const nextTurn = Math.floor(talk.time / 2.15);
    if (nextTurn !== talk.turn && nextTurn < talk.lines.length) this.showTurn(nextTurn);
    if (talk.time >= talk.lines.length * 2.15) this.finish();
  }
}
