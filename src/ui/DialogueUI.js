import { NPC_TRADES } from '../data/npcTrading.js';

export class DialogueUI {
  constructor() {
    this.el = document.querySelector('#dialogue');
    this.text = document.querySelector('#dialogue-text');
    this.speaker = document.querySelector('#speaker');
    this.giftBtn = document.querySelector('#gift-btn');
    this.active = false;
    this.timer = null;
    this.currentNpc = null;
    this.game = null;
    this.onGift = null;
    document.querySelector('#next-dialogue').onclick = () => this.close();
  }

  setGame(game) {
    this.game = game;
    if (this.giftBtn) {
      this.giftBtn.onclick = () => this.handleGift();
    }
  }

  open(name, line, color) {
    this.active = true;
    this.currentNpc = name;
    this.el.classList.remove('hidden');
    this.speaker.textContent = name.toUpperCase();
    document.querySelector('#portrait').style.background = `linear-gradient(145deg, ${color}, #f4d887)`;
    this.text.textContent = '';
    clearInterval(this.timer);
    let i = 0;
    this.timer = setInterval(() => {
      this.text.textContent = line.slice(0, ++i);
      if (i >= line.length) clearInterval(this.timer);
    }, 27);

    // Update gift button visibility
    this.updateGiftButton();
  }

  updateGiftButton() {
    if (!this.giftBtn || !this.game || !this.currentNpc) return;

    // Remove old food buttons
    this.el.querySelectorAll('.food-gift-btn').forEach(b => b.remove());

    const trade = NPC_TRADES[this.currentNpc];
    if (trade) {
      const canGift = this.game.hud.canSpend(trade.wants);
      this.giftBtn.classList.remove('hidden');
      this.giftBtn.disabled = !canGift;

      // Build cost label
      const costParts = [];
      for (const [key, amount] of Object.entries(trade.wants)) {
        const icons = { fruit: '🍎', wood: '🪵', fish: '🐟', bamboo: '🎋' };
        costParts.push(`${icons[key] || key} ×${amount}`);
      }
      this.giftBtn.innerHTML = canGift
        ? `🎁 선물하기 (${costParts.join(' + ')} → ${trade.rewardLabel})`
        : `🎁 재료 부족 (${costParts.join(' + ')})`;
    } else {
      this.giftBtn.classList.add('hidden');
    }

    // Add Food Gift Buttons
    const foodInventory = this.game.hud.data.foodInventory || {};
    const availableFoods = Object.keys(foodInventory).filter(k => foodInventory[k] > 0);
    
    if (availableFoods.length > 0) {
      const actions = document.querySelector('.dialogue-actions');
      import('../data/cookingRecipes.js').then(module => {
        for (const foodId of availableFoods) {
          const food = module.FOOD_DATA[foodId];
          const btn = document.createElement('button');
          btn.className = 'food-gift-btn';
          btn.style.marginLeft = '8px';
          btn.style.background = '#e7a868';
          btn.innerHTML = `🍲 ${food?.name || foodId} 주기`;
          btn.onclick = () => this.handleFoodGift(foodId, food);
          actions.insertBefore(btn, document.querySelector('#next-dialogue'));
        }
      });
    }
  }

  handleFoodGift(foodId, food) {
    if (!this.game || !this.currentNpc) return;
    
    // Spend food
    this.game.hud.data.foodInventory[foodId]--;
    this.game.hud.setData();

    // Track friendship
    const data = this.game.hud.data;
    data.npcFriendship = data.npcFriendship ?? {};
    const friendCount = (data.npcFriendship[this.currentNpc] ?? 0) + 3;
    data.npcFriendship[this.currentNpc] = friendCount;
    this.game.hud.save.save(data);

    // Get the villager entity
    const npc = this.game.villagers.find(v => v.name === this.currentNpc);
    if (npc && npc.eatFood) {
      npc.eatFood(foodId, this.game);
    }

    // Dialogue text
    const lines = [
      `우와! ${food?.name}? 정말 맛있겠다! 고마워!`,
      `내가 제일 좋아하는 음식이야! 잘 먹을게!`,
      `냄새가 끝내주는데? 최고의 선물이야!`
    ];
    const giftLine = lines[Math.floor(Math.random() * lines.length)];

    this.text.textContent = '';
    clearInterval(this.timer);
    let i = 0;
    this.timer = setInterval(() => {
      this.text.textContent = giftLine.slice(0, ++i);
      if (i >= giftLine.length) clearInterval(this.timer);
    }, 27);

    this.game.hud.feedback(`🍔 ${this.currentNpc}에게 ${food?.name} 선물 완료!`);

    this.updateGiftButton();
  }

  handleGift() {
    if (!this.game || !this.currentNpc) return;
    const trade = NPC_TRADES[this.currentNpc];
    if (!trade) return;

    if (!this.game.hud.canSpend(trade.wants)) {
      this.game.hud.feedback('❌ 재료가 부족합니다!');
      return;
    }

    // Spend items
    this.game.hud.spend(trade.wants);

    // Give rewards
    for (const [key, amount] of Object.entries(trade.reward)) {
      this.game.hud.add(key, amount);
    }

    // Track friendship
    const data = this.game.hud.data;
    data.npcFriendship = data.npcFriendship ?? {};
    const friendCount = (data.npcFriendship[this.currentNpc] ?? 0) + 1;
    data.npcFriendship[this.currentNpc] = friendCount;
    this.game.hud.save.save(data);

    // Show gift dialogue
    let giftLine;
    if (friendCount >= 5 && trade.friendLines?.length) {
      giftLine = trade.friendLines[Math.floor(Math.random() * trade.friendLines.length)];
    } else {
      giftLine = trade.lines[Math.floor(Math.random() * trade.lines.length)];
    }

    // Update dialogue text with gift response
    this.text.textContent = '';
    clearInterval(this.timer);
    let i = 0;
    this.timer = setInterval(() => {
      this.text.textContent = giftLine.slice(0, ++i);
      if (i >= giftLine.length) clearInterval(this.timer);
    }, 27);

    this.game.hud.feedback(`🎁 ${this.currentNpc}에게 선물 완료! → ${trade.rewardLabel}`);

    // Update button state after trade
    this.updateGiftButton();
  }

  close() {
    this.active = false;
    this.currentNpc = null;
    clearInterval(this.timer);
    this.el.classList.add('hidden');
    if (this.giftBtn) this.giftBtn.classList.add('hidden');
  }
}
