export class HUD {
  constructor(save) {
    this.save = save;
    this.data = save.load();
    this.data.seenTutorials = this.data.seenTutorials ?? {};
    this.prompt = document.querySelector('#prompt');
    this.feedbackEl = document.querySelector('#feedback');
    this.buffEl = document.querySelector('#food-buff');
    this.tool = 'hands';
    this.setData();
    document.querySelectorAll('[data-tool]').forEach(b => b.onclick = () => this.setTool(b.dataset.tool));
    
    document.querySelector('#time-toggle-btn')?.addEventListener('click', (e) => {
      e.target.blur();
      this.onTimeToggle?.();
    });
    document.querySelector('#weather-toggle-btn')?.addEventListener('click', (e) => {
      e.target.blur();
      this.onWeatherToggle?.();
    });
  }

  updateClock(timeText, weather) {
    const timeEl = document.querySelector('#time-text');
    const weatherEl = document.querySelector('#weather-text');
    if (timeEl && timeEl.textContent !== timeText) timeEl.textContent = timeText;
    if (weatherEl) {
      const weatherLabel = weather === 'RAIN' ? 'Rain 🌧️' : 'Clear ☀️';
      if (weatherEl.textContent !== weatherLabel) weatherEl.textContent = weatherLabel;
    }
  }

  setData() {
    for (const k of ['wood', 'fruit', 'fish', 'bamboo']) {
      const el = document.querySelector(`#${k}-count`);
      if (el) el.textContent = String(this.data[k] ?? 0).padStart(2, '0');
    }
    this.save.save(this.data);
    this.onChange?.();
  }

  pulseCounter(type) {
    const el = document.querySelector(`#${type}-count`);
    if (!el) return;
    el.parentElement?.classList.remove('pulse');
    void el.parentElement?.offsetWidth; // trigger reflow
    el.parentElement?.classList.add('pulse');
  }

  showTutorialHint(key, text) {
    if (this.data.seenTutorials?.[key]) return;
    this.data.seenTutorials[key] = true;
    this.setData();
    setTimeout(() => {
      this.feedback(`💡 HINT: ${text}`);
    }, 600);
  }

  updateBuff(dt) {
    const buff = this.data.activeFoodBuff;
    if (!buff) {
      this.buffEl?.classList.add('hidden');
      return;
    }
    buff.remaining -= dt;
    if (buff.remaining <= 0) {
      this.data.activeFoodBuff = null;
      this.setData();
      this.feedback('FOOD BUFF FADED');
      return;
    }
    if (this.buffEl) {
      this.buffEl.classList.remove('hidden');
      const min = Math.floor(buff.remaining / 60);
      const sec = Math.floor(buff.remaining % 60);
      this.buffEl.textContent = `${buff.name}  ${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
    }
  }

  add(type, n = 1) {
    this.data[type] = (this.data[type] ?? 0) + n;
    this.setData();
    this.pulseCounter(type);
    this.feedback(`${type.toUpperCase()} +${n}`);
  }

  addFish(fish) {
    const entry = typeof fish === 'string' ? { id: fish, name: fish, rarity: 'common' } : fish;
    this.data.fish++;
    this.data.fishInventory = this.data.fishInventory ?? {};
    this.data.fishInventory[entry.id] = (this.data.fishInventory[entry.id] ?? 0) + 1;
    this.data.fishLog = this.data.fishLog ?? {};
    const old = this.data.fishLog[entry.name];
    this.data.fishLog[entry.name] = { count: (typeof old === 'number' ? old : old?.count ?? 0) + 1, rarity: entry.rarity };
    this.setData();
    this.pulseCounter('fish');
    this.feedback(`CAUGHT: ${entry.name} · ${entry.rarity.toUpperCase()}`);
  }

  addFood(id, n = 1) {
    this.data.foodInventory = this.data.foodInventory ?? {};
    this.data.foodInventory[id] = (this.data.foodInventory[id] ?? 0) + n;
    this.setData();
  }

  setTreeState(id, state) {
    this.data.treeStates = this.data.treeStates ?? {};
    this.data.treeStates[id] = state;
    this.setData();
  }

  canSpend(cost) {
    return Object.entries(cost).every(([key, value]) => (this.data[key] ?? 0) >= value);
  }

  spend(cost) {
    if (!this.canSpend(cost)) return false;
    for (const [key, value] of Object.entries(cost)) {
      this.data[key] -= value;
    }
    this.setData();
    return true;
  }

  setTool(tool) {
    this.tool = tool;
    document.querySelectorAll('[data-tool]').forEach(b => b.classList.toggle('active', b.dataset.tool === tool));
  }

  promptFor(label) {
    this.prompt.querySelector('span').textContent = label;
    this.prompt.classList.remove('hidden');
  }

  clearPrompt() {
    this.prompt.classList.add('hidden');
  }

  feedback(text) {
    this.feedbackEl.textContent = text;
    this.feedbackEl.classList.add('show');
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.feedbackEl.classList.remove('show'), 1600);
  }
}

