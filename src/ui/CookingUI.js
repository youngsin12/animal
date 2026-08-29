import { COOKING_RECIPES, FOOD_DATA } from '../data/cookingRecipes.js';
import { FISH_DATA } from '../data/fishData.js';

export class CookingUI {
  constructor(game) {
    this.game = game;
    this.el = document.querySelector('#cooking-panel');
    this.list = document.querySelector('#cooking-recipes');
    this.opened = false;
    this.cooking = null;
    this.render();
  }
  open() {
    if (this.cooking) return;
    this.opened = true;
    this.el.classList.remove('hidden');
    this.render();
    this.game.showTutorialHint('kitchen', 'Fresh ingredients can be turned into meals.');
  }
  close() {
    if (this.cooking) return;
    this.opened = false;
    this.el.classList.add('hidden');
  }
  totalFish(filter) {
    return Object.entries(this.game.hud.data.fishInventory ?? {}).reduce((total, [id, count]) => total + ((!filter || FISH_DATA[id]?.zone === filter) ? count : 0), 0);
  }
  canCook(recipe) {
    return recipe.ingredients.every(ingredient => {
      if (ingredient.type === 'fruit') return (this.game.hud.data.fruit ?? 0) >= ingredient.amount;
      if (ingredient.type === 'bamboo') return (this.game.hud.data.bamboo ?? 0) >= ingredient.amount;
      if (ingredient.type === 'any_fish') return this.totalFish() >= ingredient.amount;
      if (ingredient.type.endsWith('_fish')) return this.totalFish(ingredient.type.replace('_fish', '')) >= ingredient.amount;
      return false;
    });
  }
  fishChoices(recipe) {
    const zone = recipe.ingredients.find(i => i.type.endsWith('_fish'))?.type.replace('_fish', '');
    return Object.entries(this.game.hud.data.fishInventory ?? {}).filter(([id, count]) => count > 0 && (!zone || FISH_DATA[id]?.zone === zone));
  }
  render() {
    if (!this.list) return;
    this.list.innerHTML = COOKING_RECIPES.map(recipe => {
      const ok = this.canCook(recipe);
      const reqs = recipe.ingredients.map(i => {
        const count = this.game.hud.data[i.type] ?? 0;
        const color = count >= i.amount ? '#8cc681' : '#e66b6b';
        return `<span style="color:${color}">${i.type} ${count}/${i.amount}</span>`;
      }).join(' ');

      const sprite = FOOD_DATA[recipe.result.item]?.sprite;
      const bgStyle = sprite ? `background: url(/textures/food_sprites.jpg) ${sprite.x}% ${sprite.y}% / 300% 300%; width: 48px; height: 48px; display: inline-block; border-radius: 8px; margin-right: 12px;` : `font-size: 2em;`;
      const iconHtml = sprite ? `<div style="${bgStyle}"></div>` : `<div class="cook-icon">🍲</div>`;

      return `
        <article class="cook-card" style="display:flex; align-items:center;">
          ${iconHtml}
          <div class="cook-info">
            <h4>${recipe.name}</h4>
            <p>${recipe.effect.name} · ${reqs}</p>
          </div>
          <button data-cook="${recipe.id}" ${ok ? '' : 'disabled'}>
            ${ok ? 'COOK' : 'NEED MORE'}
          </button>
        </article>
      `;
    }).join('');

    this.list.querySelectorAll('[data-cook]').forEach(button => {
      button.addEventListener('click', () => {
        const recipe = COOKING_RECIPES.find(r => r.id === button.dataset.cook);
        if (!recipe) return;
        const hasFish = recipe.ingredients.some(i => i.type.includes('fish'));
        if (hasFish) {
          this.selectFish(recipe);
        } else {
          this.cook(recipe, null);
        }
      });
    });
  }

  selectFish(recipe) {
    const choices = this.fishChoices(recipe);
    const required = recipe.ingredients.find(i => i.type.includes('fish'))?.amount ?? 0;
    if (choices.length === 0) return;

    const selection = choices.map(([id, count]) => `<button data-fish="${id}">${FISH_DATA[id].name} x${count}</button>`).join('');
    document.querySelector('#cooking-choice').innerHTML = `<p>Choose fish for ${recipe.name} (${required} needed)</p>${selection}`;
    document.querySelector('#cooking-choice').querySelectorAll('[data-fish]').forEach(button => {
      button.addEventListener('click', () => this.cook(recipe, button.dataset.fish));
    });
  }

  cook(recipe, fishId) {
    const data = this.game.hud.data;
    const fishNeeded = recipe.ingredients.find(i => i.type.includes('fish'))?.amount ?? 0;

    if (fishNeeded > 0) {
      if ((data.fishInventory?.[fishId] ?? 0) < fishNeeded) {
        this.game.hud.feedback(`Need ${fishNeeded} ${FISH_DATA[fishId]?.name ?? 'Fish'}`);
        return;
      }
      data.fishInventory[fishId] -= fishNeeded;
      data.fish -= fishNeeded;
    }

    for (const ingredient of recipe.ingredients) {
      if (ingredient.type === 'fruit') data.fruit -= ingredient.amount;
      if (ingredient.type === 'bamboo') data.bamboo -= ingredient.amount;
    }

    this.cooking = { recipe, timer: 1.2 };
    document.querySelector('#cooking-choice').innerHTML = '<p class="cooking-status">MAKING JUICE / MEAL...</p>';
    this.game.player.playAction('cook');
    this.game.interior?.beginCooking();
    this.game.audio.play('cooking_sizzle');
    this.game.hud.setData();
  }

  update(dt) {
    if (!this.cooking) return;
    this.cooking.timer -= dt;
    if (this.cooking.timer > 0) return;

    const recipe = this.cooking.recipe;
    this.game.hud.addFood(recipe.result.item, recipe.result.amount);
    this.game.audio.play('food_complete');
    this.game.player.playAction('bounce'); // Happy bounce!
    this.game.hud.feedback(`${recipe.name.toUpperCase()} READY!`);

    this.cooking = null;
    this.close();
  }
}
