export class CraftingUI {
  constructor(game) {
    this.game = game;
    this.panel = document.querySelector('#crafting-panel');
    this.openBtn = document.querySelector('#craft-open-btn');
    this.closeBtn = document.querySelector('#craft-close-btn');
    this.opened = false;
    this.isCrafting = false;

    this.recipes = {
      wooden_chair: { name: 'Wooden Chair', cost: { wood: 2, bamboo: 1 } },
      bamboo_stool: { name: 'Bamboo Stool', cost: { wood: 1, bamboo: 2 } },
      bamboo_table: { name: 'Bamboo Table', cost: { wood: 2, bamboo: 3 } },
      bamboo_lamp: { name: 'Bamboo Lamp', cost: { bamboo: 3, wood: 2 } },
      bamboo_screen: { name: 'Bamboo Screen', cost: { wood: 1, bamboo: 4 } },
      bamboo_bed: { name: 'Bamboo Bed', cost: { bamboo: 3, wood: 2 } },
      bamboo_sofa: { name: 'Bamboo Sofa', cost: { bamboo: 2, wood: 1 } }
    };

    this.bindEvents();
  }

  bindEvents() {
    this.openBtn?.addEventListener('click', () => this.toggle());
    this.closeBtn?.addEventListener('click', () => this.close());

    window.addEventListener('keydown', (e) => {
      if (e.key.toLowerCase() === 'c' && !this.game.dialogue?.active && !this.game.fishing?.isLocked && !this.game.cooking?.opened && !this.game.placement?.active) {
        this.toggle();
      }
    });
  }

  toggle() {
    if (this.isCrafting) return;
    this.opened = !this.opened;
    this.panel.classList.toggle('hidden', !this.opened);
    this.openBtn?.classList.toggle('active', this.opened);
    if (this.opened) {
      this.renderRecipes();
      this.game.showTutorialHint('workbench', 'Collected materials can be crafted into furniture.');
    }
  }

  open() {
    if (this.isCrafting) return;
    this.opened = true;
    this.panel.classList.remove('hidden');
    this.openBtn?.classList.add('active');
    this.renderRecipes();
    this.game.showTutorialHint('workbench', 'Collected materials can be crafted into furniture.');
  }

  close() {
    if (this.isCrafting) return;
    this.opened = false;
    this.panel.classList.add('hidden');
    this.openBtn?.classList.remove('active');
  }

  renderRecipes() {
    const recipeContainer = this.panel.querySelector('.crafting-recipes');
    if (!recipeContainer) return;

    recipeContainer.innerHTML = Object.entries(this.recipes).map(([id, recipe]) => {
      const canCraft = this.game.hud.canSpend(recipe.cost);
      const costStr = Object.entries(recipe.cost)
        .map(([k, v]) => `${k === 'wood' ? '♢ Wood' : '🎋 Bamboo'} x${v}`)
        .join(' · ');

      const icons = {
        wooden_chair: '🪑',
        bamboo_stool: '🪑',
        bamboo_table: '🪵',
        bamboo_lamp: '🎋',
        bamboo_screen: '🎍',
        bamboo_bed: '🛏️',
        bamboo_sofa: '🛋️'
      };

      return `
        <div class="recipe-card" data-recipe="${id}">
          <div class="recipe-icon">${icons[id] || '🔨'}</div>
          <div class="recipe-info">
            <b>${recipe.name}</b>
            <span class="recipe-cost">${costStr}</span>
          </div>
          <button class="craft-btn" data-craft="${id}" ${canCraft ? '' : 'disabled'}>
            ${canCraft ? 'CRAFT 🔨' : 'NEED MATERIALS'}
          </button>
        </div>
      `;
    }).join('');

    recipeContainer.querySelectorAll('[data-craft]').forEach(btn => {
      btn.addEventListener('click', () => {
        const recipeId = btn.dataset.craft;
        this.craftItem(recipeId);
      });
    });
  }

  craftItem(recipeId) {
    if (this.isCrafting) return;
    const recipe = this.recipes[recipeId];
    if (!recipe) return;

    if (!this.game.hud.canSpend(recipe.cost)) {
      const missing=Object.entries(recipe.cost).filter(([key,amount])=>(this.game.hud.data[key]??0)<amount).map(([key,amount])=>`${key.toUpperCase()} ${amount-(this.game.hud.data[key]??0)}`).join(' · ');
      this.game.hud.feedback(`부족한 재료: ${missing}`);
      return;
    }

    this.isCrafting = true;
    this.game.hud.spend(recipe.cost);

    // Crafting Animation Timeline
    // 0.0s Workbench movement & player motion
    this.game.player.playAction('chop');
    this.game.audio.play('axe_swing');
    this.game.hud.feedback('CRAFTING...');

    // 0.3s Wood chips particles
    setTimeout(() => {
      this.game.spawnWoodChips(this.game.player.group.position);
    }, 300);

    // 0.8s Silhouette / sparkle
    setTimeout(() => {
      this.game.audio.play('cooking_sizzle');
    }, 800);

    // 1.0s Craft complete
    setTimeout(() => {
      this.isCrafting = false;

      // Add to furniture inventory
      const data = this.game.hud.data;
      data.furnitureInventory = data.furnitureInventory ?? {};
      data.furnitureInventory[recipeId] = (data.furnitureInventory[recipeId] ?? 0) + 1;
      this.game.hud.setData();

      this.game.audio.play('craft_complete');
      this.game.player.playAction('bounce'); // Happy bounce!
      this.game.hud.feedback(`${recipe.name.toUpperCase()} MADE!`);

      this.close();

      // Ask if player wants to place now
      setTimeout(() => {
        this.game.hud.feedback(`Select ${recipe.name} in Inventory (TAB) and press PLACE.`);
      }, 1200);
    }, 1000);
  }
}
