import { CONFIG } from '../data/gameConfig.js';

/**
 * ToolBar
 * Controls bottom-center tool selector, clicks, hotkeys, and active state.
 */
export class ToolBar {
  constructor(onToolChange) {
    this.onToolChange = onToolChange;
    this.currentTool = CONFIG.TOOLS.HANDS;

    this.btn1 = document.getElementById('tool-btn-1');
    this.btn2 = document.getElementById('tool-btn-2');
    this.btn3 = document.getElementById('tool-btn-3');

    this.slots = [
      { el: this.btn1, tool: CONFIG.TOOLS.HANDS },
      { el: this.btn2, tool: CONFIG.TOOLS.AXE },
      { el: this.btn3, tool: CONFIG.TOOLS.ROD },
    ];

    this.init();
  }

  init() {
    this.slots.forEach(({ el, tool }) => {
      if (el) {
        el.addEventListener('click', () => {
          this.selectTool(tool);
        });
      }
    });
  }

  selectTool(tool) {
    if (this.currentTool === tool) return;
    this.currentTool = tool;

    this.slots.forEach(({ el, tool: slotTool }) => {
      if (el) {
        if (slotTool === tool) {
          el.classList.add('active');
        } else {
          el.classList.remove('active');
        }
      }
    });

    if (this.onToolChange) {
      this.onToolChange(tool);
    }
  }

  update(input) {
    if (input.keys.tool1) {
      this.selectTool(CONFIG.TOOLS.HANDS);
    } else if (input.keys.tool2) {
      this.selectTool(CONFIG.TOOLS.AXE);
    } else if (input.keys.tool3) {
      this.selectTool(CONFIG.TOOLS.ROD);
    }
  }
}
