import { html, icon, render } from '../utils/html.js';

export class ContactView {
  constructor(root) {
    this.root = root;
  }

  render(links, resume) {
    const all = resume ? [...links, resume] : links;
    render(
      this.root,
      html`
        <p class="section__lead">Looking for a junior developer? Send me a message.</p>
        <ul class="contact__links">
          ${all.map(contactLink)}
        </ul>
      `
    );
  }
}

const ICONS = { Email: 'mail', GitHub: 'code', LinkedIn: 'user', CV: 'file' };

const shortAddress = (href) => href.replace(/^(mailto:|https?:\/\/(www\.)?)/, '').replace(/\/$/, '');

const contactLink = ({ label, href, value, download }) => html`
  <li>
    <a href="${href}"${download ? html` download` : ''}>
      ${icon(ICONS[label] ?? 'out')}
      <span class="contact__label">${label}</span>
      <span class="contact__value">${value ?? shortAddress(href)}</span>
    </a>
  </li>
`;
