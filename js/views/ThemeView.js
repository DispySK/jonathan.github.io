import { html, icon, render } from '../utils/html.js';

export class ThemeView {
  constructor(button, root = document.documentElement) {
    this.button = button;
    this.root = root;
  }

  render(theme) {
    this.root.dataset.theme = theme;
    const next = theme === 'dark' ? 'light' : 'dark';
    render(
      this.button,
      html`${icon(next === 'light' ? 'sun' : 'moon')}<span>${next === 'light' ? 'Light' : 'Dark'} theme</span>`
    );
  }

  onToggle(handler) {
    this.button.addEventListener('click', handler);
  }
}
