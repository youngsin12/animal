/**
 * StartScreen
 * Controls the intro title screen overlay and transitions into active gameplay.
 */
export class StartScreen {
  constructor(onStart) {
    this.onStart = onStart;
    this.screenEl = document.getElementById('start-screen');
    this.startBtn = document.getElementById('start-game-btn');

    this.init();
  }

  init() {
    if (this.startBtn) {
      this.startBtn.addEventListener('click', () => {
        this.hide();
        if (this.onStart) {
          this.onStart();
        }
      });
    }
  }

  hide() {
    if (this.screenEl) {
      this.screenEl.style.opacity = '0';
      setTimeout(() => {
        this.screenEl.classList.add('hidden');
      }, 500);
    }
  }
}
