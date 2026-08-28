import * as THREE from 'three';
import { npcChatter } from '../data/npcChatter.js';

const AMBIENT_STATE = 'AMBIENT_TALK';
const LOOKING_STATES = new Set(['IDLE', 'LOOK_AROUND']);

function bubbleTexture(text) {
  const canvas = document.createElement('canvas'); canvas.width = 320; canvas.height = 112;
  const ctx = canvas.getContext('2d'); ctx.fillStyle = '#fffbed'; ctx.strokeStyle = '#e6bf7b'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(8, 8, 304, 78, 22); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#315b54'; ctx.font = '700 22px Nunito, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const lines = []; let line = '';
  for (const word of text.split(' ')) { const next = `${line} ${word}`.trim(); if (ctx.measureText(next).width > 260) { lines.push(line); line = word; } else line = next; }
  lines.push(line); lines.slice(0, 2).forEach((value, index) => ctx.fillText(value, 160, 39 + index * 25));
  return new THREE.CanvasTexture(canvas);
}
function makeBubble(text) { const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: bubbleTexture(text), transparent: true, depthWrite: false })); sprite.position.y = 3.15; sprite.scale.set(2.3, .81, 1); return sprite; }
function disposeBubble(sprite) { sprite.removeFromParent(); sprite.material.map?.dispose(); sprite.material.dispose(); }

export class NpcConversationSystem {
  constructor(game) { this.game = game; this.active = null; this.cooldowns = new Map(); this.checkTimer = 4 + Math.random() * 3; }
  pairKey(a, b) { return [a.name, b.name].sort().join(':'); }
  isEligible(npc) { return Boolean(npc?.active !== false && !npc.previewActive && LOOKING_STATES.has(npc.state)); }
  findPair() {
    const npcs = this.game.villagers;
    for (let a = 0; a < npcs.length; a++) for (let b = a + 1; b < npcs.length; b++) {
      const first = npcs[a], second = npcs[b], key = this.pairKey(first, second);
      if (this.cooldowns.get(key) > performance.now() || !this.isEligible(first) || !this.isEligible(second)) continue;
      if (first.position.distanceToSquared(second.position) < 25) return { first, second, key };
    }
    return null;
  }
  start(pair) {
    if (this.active || !pair || !this.isEligible(pair.first) || !this.isEligible(pair.second)) return false;
    const matching = npcChatter.find(row => (row[0] === pair.first.name && row[1] === pair.second.name) || (row[1] === pair.first.name && row[0] === pair.second.name));
    const messages = matching ? [matching[0] === pair.first.name ? matching[2] : matching[3], matching[0] === pair.first.name ? matching[3] : matching[2]] : ['좋은 날이네.', '응, 천천히 걸어 보자.'];
    const bubbleA = makeBubble(messages[0]), bubbleB = makeBubble(messages[1]); bubbleB.visible = false;
    pair.first.group.add(bubbleA); pair.second.group.add(bubbleB);
    for (const npc of [pair.first, pair.second]) { npc.state = AMBIENT_STATE; npc.wait = 6; npc.target?.copy(npc.position); }
    this.active = { ...pair, bubbleA, bubbleB, time: 0, duration: 4.2 };
    return true;
  }
  finish(reason = 'complete') {
    const talk = this.active; if (!talk) return;
    disposeBubble(talk.bubbleA); disposeBubble(talk.bubbleB);
    for (const npc of [talk.first, talk.second]) if (npc.state === AMBIENT_STATE) { npc.state = 'IDLE'; npc.wait = 1.5 + Math.random() * 2; }
    this.cooldowns.set(talk.key, performance.now() + (reason === 'complete' ? 12000 : 7000));
    this.active = null;
  }
  update(dt) {
    const paused = this.game.interiorOpen || this.game.dialogue.active || this.game.miroPreview?.active;
    if (paused) { this.finish('interrupted'); return; }
    if (this.active) {
      const { first, second, bubbleA, bubbleB } = this.active;
      if (!first.active || !second.active || first.state === 'TALK' || second.state === 'TALK' || first.previewActive || second.previewActive) { this.finish('interrupted'); return; }
      // Keep autonomous movement systems from taking this pair back over while talking.
      first.state = AMBIENT_STATE; second.state = AMBIENT_STATE; first.wait = Math.max(first.wait ?? 0, 5); second.wait = Math.max(second.wait ?? 0, 5);
      first.group.lookAt(second.position.x, first.position.y, second.position.z); second.group.lookAt(first.position.x, second.position.y, second.position.z);
      this.active.time += dt; if (this.active.time > 1.85) { bubbleA.visible = false; bubbleB.visible = true; }
      if (this.active.time >= this.active.duration) this.finish();
      return;
    }
    this.checkTimer -= dt;
    if (this.checkTimer <= 0) { this.checkTimer = 5 + Math.random() * 4; this.start(this.findPair()); }
  }
}
