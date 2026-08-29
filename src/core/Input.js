const CODE_TO_ACTION = {
  KeyW: 'w', KeyA: 'a', KeyS: 's', KeyD: 'd', KeyE: 'e', KeyQ: 'q', KeyR: 'r', KeyC: 'c', KeyT: 't', KeyY: 'y',
  ArrowUp: 'w', ArrowLeft: 'a', ArrowDown: 's', ArrowRight: 'd',
  Digit1: '1', Digit2: '2', Digit3: '3', Digit4: '4', Digit5: '5', Digit6: '6', Digit7: '7', Digit8: '8', Digit9: '9',
  ShiftLeft: 'shift', ShiftRight: 'shift', Escape: 'escape', Enter: 'enter', NumpadEnter: 'enter', Space: ' ', Tab: 'tab'
};

const KOREAN_TO_ACTION = {
  'ㅈ': 'w', 'ㅉ': 'w', 'ㅁ': 'a', 'ㄴ': 's', 'ㅇ': 'd', 'ㄷ': 'e', 'ㄸ': 'e', 'ㅊ': 'c', 'ㅅ': 't', 'ㅆ': 't', 'ㅛ': 'y'
};

export class Input {
  constructor() {
    this.keys = new Set();
    this.virtual = new Set();
    this.justPressed = new Set();

    const actionFor = event => {
      const codeAction = CODE_TO_ACTION[event.code];
      if (codeAction) return codeAction;
      const keyLower = event.key ? event.key.toLowerCase() : '';
      return KOREAN_TO_ACTION[event.key] ?? KOREAN_TO_ACTION[keyLower] ?? (['w', 'a', 's', 'd', 'q', 'e', 'c', 't', 'y', 'enter', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'tab', 'escape', 'shift'].includes(keyLower) ? keyLower : null);
    };

    const handleDown = event => {
      const key = actionFor(event);
      if (!key) return;

      if (!['Tab', 'F12', 'F5', 'KeyR'].includes(event.code)) {
        event.preventDefault();
      }

      if (!this.keys.has(key) && !this.virtual.has(key)) {
        this.justPressed.add(key);
      }
      this.keys.add(key);
    };

    const handleUp = event => {
      const key = actionFor(event);
      if (key) this.keys.delete(key);
    };

    window.addEventListener('keydown', handleDown, { passive: false });
    window.addEventListener('keyup', handleUp);
    window.addEventListener('blur', () => { this.keys.clear(); this.virtual.clear(); });
    document.addEventListener('visibilitychange', () => { if (document.hidden) { this.keys.clear(); this.virtual.clear(); } });
  }

  setVirtual(key, active) {
    if (active) {
      if (!this.virtual.has(key) && !this.keys.has(key)) this.justPressed.add(key);
      this.virtual.add(key);
    } else {
      this.virtual.delete(key);
    }
  }

  down(key) { return this.keys.has(key) || this.virtual.has(key); }
  pressed(key) { return this.justPressed.has(key); }
  endFrame() { this.justPressed.clear(); }
}
