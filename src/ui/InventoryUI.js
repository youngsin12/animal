import { FISH_DATA } from '../data/fishData.js';
import { FOOD_DATA } from '../data/cookingRecipes.js';

export class InventoryUI {
  constructor(hud, game) {
    this.hud = hud;
    this.game = game;
    this.el = document.querySelector('#inventory-panel');
    this.grid = document.querySelector('#inventory-grid');
    this.opened = false;
    this.hud.onChange = () => this.opened && this.render();
    this.render();
  }

  toggle() {
    this.opened = !this.opened;
    this.el.classList.toggle('hidden', !this.opened);
    this.render();
    return this.opened;
  }

  close() {
    this.opened = false;
    this.el.classList.add('hidden');
  }

  eat(id) {
    const data = this.hud.data;
    if (!data.foodInventory?.[id]) return;
    data.foodInventory[id]--;
    const effect = FOOD_DATA[id].effect;
    data.activeFoodBuff = { ...effect, remaining: effect.duration };
    this.hud.setData();
    this.game.playEatPresentation(id);
    this.game.player.playAction('nod');
    this.game.audio.play('eat');
    this.hud.feedback('THAT WAS DELICIOUS!');
  }

  placeFurniture(itemKey) {
    this.close();
    const recipe = this.game.crafting?.recipes?.[itemKey] ?? { name: itemKey.replace('_', ' ') };
    this.game.placement?.startPlacement(itemKey, recipe);
  }

  render() {
    const data = this.hud.data;
    const resources = [
      ['WOOD', '♢', data.wood ?? 0],
      ['FRUIT', '●', data.fruit ?? 0],
      ['BAMBOO', '🎋', data.bamboo ?? 0]
    ];
    const fish = Object.entries(data.fishInventory ?? {}).filter(([, count]) => count).map(([id, count]) => [FISH_DATA[id]?.name ?? id, '⌁', count]);
    const foods = Object.entries(data.foodInventory ?? {}).filter(([, count]) => count).map(([id, count]) => [FOOD_DATA[id]?.name ?? id, '🍲', count, id]);

    const furnitureNames = {
      wooden_chair: 'Wooden Chair',
      bamboo_stool: 'Bamboo Stool',
      bamboo_table: 'Bamboo Table',
      bamboo_lamp: 'Bamboo Lamp',
      bamboo_screen: 'Bamboo Screen',
      bamboo_bed: 'Bamboo Bed',
      bamboo_sofa: 'Bamboo Sofa'
    };

    const furniture = Object.entries(data.furnitureInventory ?? {}).filter(([, count]) => count > 0).map(([id, count]) => [furnitureNames[id] ?? id, '🪑', count, id]);

    const section = (title, items, isFood = false, isFurniture = false) => `
      <h3>${title}</h3>
      ${items.length === 0 ? '<p class="empty-slot">None</p>' : items.map(([name, icon, count, id]) => `
        <div class="slot filled">
          <i>${icon}</i>
          <span>${name}</span>
          <b>x${count}</b>
          ${isFood && id ? `<button data-eat="${id}">EAT</button>` : ''}
          ${isFurniture && id ? `<button data-place="${id}">PLACE</button>` : ''}
        </div>
      `).join('')}
    `;

    this.grid.innerHTML = section('RESOURCES', resources) + section('FISH', fish) + section('FOOD', foods, true) + section('FURNITURE', furniture, false, true);

    this.grid.querySelectorAll('[data-eat]').forEach(button => button.addEventListener('click', () => this.eat(button.dataset.eat)));
    this.grid.querySelectorAll('[data-place]').forEach(button => button.addEventListener('click', () => this.placeFurniture(button.dataset.place)));
  }
}
