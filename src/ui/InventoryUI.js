import { FISH_DATA, FISH_SPRITE_UV } from '../data/fishData.js';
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

  releaseFish(id) {
    const data=this.hud.data,fish=FISH_DATA[id];
    if(!fish||(data.fishInventory?.[id]??0)<1)return;
    data.fishInventory[id]--;
    data.fish=Math.max(0,(data.fish??0)-1);
    const effects={
      common:{name:"WATER'S THANKS",description:'Fish bite wait time -10%',duration:120,biteWait:.9},
      uncommon:{name:'RIVER LUCK',description:'Fish bite wait time -20%',duration:180,biteWait:.8},
      rare:{name:'GOLDEN TIDE',description:'Run speed +8% · bite wait -30%',duration:300,runSpeed:1.08,biteWait:.7}
    };
    const effect=effects[fish.rarity]??effects.common;
    data.activeFoodBuff={...effect,remaining:effect.duration};
    this.hud.setData();this.game.player.playAction('wave');this.game.audio.play('fish_catch');
    this.hud.feedback(`${fish.name} 방생! ${effect.name}`);this.render();
  }

  render() {
    const data = this.hud.data;
    const resources = [
      ['WOOD', '♢', data.wood ?? 0],
      ['FRUIT', '●', data.fruit ?? 0],
      ['BAMBOO', '🎋', data.bamboo ?? 0]
    ];
    const fish = Object.entries(data.fishInventory ?? {}).filter(([, count]) => count).map(([id, count]) => [FISH_DATA[id]?.name ?? id, '⌁', count]);
    const foods = Object.entries(data.foodInventory ?? {}).filter(([, count]) => count).map(([id, count]) => {
      const sprite = FOOD_DATA[id]?.sprite;
      const icon = sprite ? `<i style="background: url(/textures/food_sprites.jpg) ${sprite.x}% ${sprite.y}% / 300% 300%; width: 24px; height: 24px; display: inline-block; border-radius: 4px; vertical-align: middle; margin-right: 4px;"></i>` : `<i>🍲</i>`;
      return [FOOD_DATA[id]?.name ?? id, icon, count, id];
    });

    const fishItems = Object.entries(data.fishInventory ?? {}).filter(([, count]) => count).map(([id, count]) => {
      const sprite = FISH_SPRITE_UV[id];
      const icon = sprite ? `<i style="background: url(/textures/fish_sprites.jpg) ${sprite.x}% ${sprite.y}% / 300% 300%; width: 24px; height: 24px; display: inline-block; border-radius: 4px; vertical-align: middle; margin-right: 4px;"></i>` : `<i>🐟</i>`;
      return [FISH_DATA[id]?.name ?? id, icon, count, id];
    });
    
    const furnitureNames = {
      wooden_chair: 'Wooden Chair',
      bamboo_stool: 'Bamboo Stool',
      bamboo_table: 'Bamboo Table',
      bamboo_lamp: 'Bamboo Lamp',
      bamboo_screen: 'Bamboo Screen',
      bamboo_bed: 'Bamboo Bed',
      bamboo_sofa: 'Bamboo Sofa'
    };

    const furniture = Object.entries(data.furnitureInventory ?? {}).filter(([, count]) => count > 0).map(([id, count]) => [furnitureNames[id] ?? id, '<i>🪑</i>', count, id]);

    const section = (title, items, isFood = false, isFurniture = false, isFish = false) => `
      <h3>${title}</h3>
      ${items.length === 0 ? '<p class="empty-slot">None</p>' : items.map(([name, icon, count, id]) => `
        <div class="slot filled">
          ${icon}
          <span>${name}</span>
          <b>x${count}</b>
          ${isFood && id ? `<button data-eat="${id}">EAT</button>` : ''}
          ${isFurniture && id ? `<button data-place="${id}">PLACE</button>` : ''}
          ${isFish && id ? `<button data-release="${id}" title="방생하면 희귀도에 따라 낚시 행운 버프를 받아요">RELEASE</button>` : ''}
        </div>
      `).join('')}
    `;

    this.grid.innerHTML = section('RESOURCES', resources) + section('FISH · COOK OR RELEASE FOR LUCK', fishItems, false, false, true) + section('FOOD', foods, true) + section('FURNITURE', furniture, false, true);

    this.grid.querySelectorAll('[data-eat]').forEach(button => button.addEventListener('click', () => this.eat(button.dataset.eat)));
    this.grid.querySelectorAll('[data-place]').forEach(button => button.addEventListener('click', () => this.placeFurniture(button.dataset.place)));
    this.grid.querySelectorAll('[data-release]').forEach(button => button.addEventListener('click', () => this.releaseFish(button.dataset.release)));
  }
}
