import { html, icon, render } from '../utils/html.js';

export class ProjectsView {
  constructor(filtersRoot, listRoot) {
    this.filtersRoot = filtersRoot;
    this.listRoot = listRoot;
  }

  renderFilters(tags, activeTag) {
    render(
      this.filtersRoot,
      html`${tags.map(
        (tag) =>
          html`<button type="button" data-tag="${tag}" aria-pressed="${tag === activeTag}">${tag}</button>`
      )}`
    );
  }

  renderList(projects) {
    if (projects.length === 0) {
      render(this.listRoot, html`<p class="empty">No projects with this tag yet.</p>`);
      return;
    }
    render(
      this.listRoot,
      html`<ul class="projects">
        ${projects.map(projectRow)}
      </ul>`
    );
  }

  onFilter(handler) {
    this.filtersRoot.addEventListener('click', (event) => {
      const button = event.target.closest('button[data-tag]');
      if (button) handler(button.dataset.tag);
    });
  }
}

const projectRow = (project) => html`
  <li class="project">
    ${project.image ? shot(project) : ''}
    <div class="project__main">
      <p class="project__meta">${project.status} · ${project.tags.join(', ')}</p>
      <h3>${project.title}</h3>
      <p>${project.summary}</p>
      <p class="project__links">
        ${linkIfSet('Live demo', project.links.demo, 'out')}${linkIfSet('Source code', project.links.repo, 'code')}
      </p>
    </div>
    ${project.caseStudy ? caseStudy(project.caseStudy) : ''}
  </li>
`;

const shot = ({ image, links }) => html`
  <a class="project__shot" href="${links.demo || links.repo}" target="_blank" rel="noopener noreferrer" tabindex="-1">
    <img src="${image.src}" alt="${image.alt}" width="1200" height="750" loading="lazy" decoding="async" />
  </a>
`;

const caseStudy = ({ problem, approach, decisions, next }) => html`
  <details class="case">
    <summary>Read the case study</summary>
    <dl>
      <div>
        <dt>Problem</dt>
        <dd>${problem}</dd>
      </div>
      <div>
        <dt>Approach</dt>
        <dd>${approach}</dd>
      </div>
      <div class="case__wide">
        <dt>Decisions</dt>
        <dd>
          <ul>
            ${decisions.map((decision) => html`<li>${decision}</li>`)}
          </ul>
        </dd>
      </div>
      <div class="case__wide">
        <dt>Next</dt>
        <dd>${next}</dd>
      </div>
    </dl>
  </details>
`;

const linkIfSet = (label, href, iconName) =>
  href ? html`<a href="${href}" target="_blank" rel="noopener noreferrer">${label} ${icon(iconName)}</a>` : '';
