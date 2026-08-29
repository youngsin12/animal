/**
 * NotificationUI
 * Manages floating toast popups for item collections and events.
 */
export class NotificationUI {
  constructor() {
    this.container = document.getElementById('notification-container');
  }

  show(text, icon = '✨') {
    if (!this.container) return;

    const toast = document.createElement('div');
    toast.className = 'notification-toast';
    toast.textContent = `${icon} ${text}`;

    this.container.appendChild(toast);

    setTimeout(() => {
      if (toast.parentNode === this.container) {
        this.container.removeChild(toast);
      }
    }, 1200);
  }
}
