import { h, getJSON, loadCollection, icon, leaf, arrowLink } from './lib.js';

const page = document.body.dataset.page;
const app = document.getElementById('app');

async function main() {
  try {
    const site = await getJSON('data/site.json');
    renderHeader(site);
    renderFooter(site);
    const pageData = await getJSON(`data/pages/${page}.json`);
    document.title = `${pageData.title || page} · ${site.name}`;

    if (page === 'home') await renderHome(pageData);
    else if (page === 'portfolio') await renderPortfolio(pageData);
    else if (page === 'contact') await renderContact(pageData);
    else if (page === 'music') {
      const { renderMusic } = await import('./music.js');
      await renderMusic(app, pageData);
    }
  } catch (err) {
    console.error(err);
    app.replaceChildren(
      h('div', { class: 'error-box' },
        h('strong', { text: 'Something went wrong loading this page.' }),
        h('p', { text: err.message }),
        h('p', { text: 'Tip: open the site through a local server (see README), not by double-clicking the file.' })
      )
    );
  }
}

/* ---------- Shared chrome ---------- */
function renderHeader(site) {
  const nav = h('nav', { class: 'nav', id: 'nav', 'aria-label': 'Main' },
    site.nav.map((item) =>
      h('a', { href: item.href, 'aria-current': item.page === page ? 'page' : null, text: item.label })
    )
  );
  const menuBtn = h('button', {
    class: 'menu-btn', 'aria-label': 'Menu', 'aria-controls': 'nav', 'aria-expanded': 'false',
    onclick: () => {
      const open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    },
  }, icon('menu'));

  document.getElementById('site-header').replaceChildren(
    h('div', { class: 'container header-inner' },
      h('a', { class: 'brand', href: 'index.html' },
        h('strong', { text: site.name }),
        h('span', { text: site.tagline })
      ),
      nav,
      h('div', { class: 'header-note' },
        h('span', { class: 'hand', text: site.headerNote }),
        leaf()
      ),
      menuBtn
    )
  );
}

function renderFooter(site) {
  document.getElementById('site-footer').replaceChildren(h('p', { text: site.footer }));
}

/* ---------- Home ---------- */
async function renderHome(p) {
  const [skills, services] = await Promise.all([loadCollection('skills'), loadCollection('services')]);

  const hero = h('section', { class: 'hero-band' },
    h('div', { class: 'container' },
      h('div', { class: 'hero-grid' },
        h('div', {},
          h('div', { class: 'hero-card' },
            h('h1', { text: p.hero.title }),
            h('p', { text: p.hero.text }),
            arrowLink(p.hero.buttonLabel, p.hero.buttonLink, 'btn')
          ),
          h('div', { class: 'skill-row' },
            skills.map((s) => h('div', { class: 'skill-circle' }, icon(s.icon), h('span', { text: s.title })))
          )
        ),
        h('div', { class: 'hero-photo' },
          h('div', { class: 'avatar-ring' },
            h('img', { src: p.hero.image, alt: p.hero.imageAlt || '' })
          )
        )
      ),
      h('div', { class: 'hero-note hand' }, p.hero.note.map((line) => h('div', { text: line })))
    ),
    leaf('hero-leaf')
  );

  const what = h('section', { class: 'section-white', id: 'what-i-do' },
    h('div', { class: 'container' },
      h('div', { class: 'section-head' },
        h('div', {}, h('h2', { text: p.whatIDo.title }), h('p', { text: p.whatIDo.subtitle })),
        arrowLink(p.whatIDo.linkLabel, p.whatIDo.linkHref)
      ),
      h('div', { class: 'card-grid' },
        services.map((s) =>
          h('article', { class: 'service-card' },
            h('div', { class: 'service-icon' }, icon(s.icon)),
            h('div', {}, h('h3', { text: s.title }), h('p', { text: s.text }))
          )
        )
      ),
      musicCta(p.musicCta)
    )
  );

  app.replaceChildren(hero, what);
}

function musicCta(c) {
  if (!c) return null;
  const swatches = (c.swatches || []).map((hex) => h('i', { style: `background:${hex}` }));
  return h('div', { class: 'music-cta' },
    h('div', {},
      h('h3', { text: c.title }),
      h('p', { text: c.text }),
      swatches.length ? h('div', { class: 'swatches', 'aria-hidden': 'true' }, swatches) : null
    ),
    arrowLink(c.buttonLabel, c.buttonLink, 'btn')
  );
}

/* ---------- Portfolio ---------- */
async function renderPortfolio(p) {
  const projects = await loadCollection('projects');
  let active = p.categories[0];

  const grid = h('div', { class: 'project-grid', 'aria-live': 'polite' });
  const filters = h('div', { class: 'filters', role: 'group', 'aria-label': 'Filter projects' });

  const draw = () => {
    const visible = projects.filter((pr) => active === p.categories[0] || (pr.categories || []).includes(active));
    grid.replaceChildren(
      ...(visible.length
        ? visible.map(projectCard)
        : [h('p', { text: p.emptyText || 'Nothing here yet.' })])
    );
    [...filters.querySelectorAll('button')].forEach((b) =>
      b.setAttribute('aria-pressed', String(b.dataset.cat === active))
    );
  };

  filters.append(
    h('strong', { text: p.filterLabel }),
    ...p.categories.map((cat) =>
      h('button', { class: 'chip-btn', type: 'button', 'data-cat': cat, text: cat, onclick: () => { active = cat; draw(); } })
    )
  );

  app.replaceChildren(
    pageHead(p),
    h('div', { class: 'container page-body' }, filters, grid, publicationsBanner(p.publications))
  );
  draw();
}

function publicationsBanner(b) {
  if (!b) return null;
  return h('div', { class: 'music-cta', style: 'margin-top:2.5rem' },
    h('div', {}, h('h3', { text: b.title }), h('p', { text: b.text })),
    h('a', { class: 'btn', href: b.url, target: '_blank', rel: 'noopener' }, b.buttonLabel, icon('arrow'))
  );
}

function projectCard(pr) {
  const inner = [
    h('img', { src: pr.image, alt: pr.imageAlt || pr.title, loading: 'lazy' }),
    h('h3', { text: pr.title }),
    pr.role ? h('p', { class: 'project-role', text: pr.role }) : null,
    pr.period ? h('p', { class: 'project-period', text: pr.period }) : null,
    h('p', { text: pr.description }),
    h('div', { class: 'tags' }, (pr.tags || []).map((t) => h('span', { class: 'tag', text: t }))),
  ];
  return pr.link
    ? h('a', { class: 'project-card', href: pr.link, target: '_blank', rel: 'noopener' }, inner)
    : h('article', { class: 'project-card' }, inner);
}

/* ---------- Contact ---------- */
async function renderContact(p) {
  const socials = await loadCollection('socials');

  app.replaceChildren(
    pageHead(p),
    h('div', { class: 'container page-body' },
      h('div', { class: 'contact-grid' },
        h('div', { class: 'collab-card' },
          h('h2', { text: p.collab.title }),
          h('p', { text: p.collab.text }),
          arrowLink(p.collab.buttonLabel, `mailto:${p.email}`, 'btn')
        ),
        h('div', { class: 'contact-center' },
          h('h2', { text: p.headline }),
          h('p', { text: p.text }),
          h('a', { class: 'email-box', href: `mailto:${p.email}` }, icon('mail'), p.email),
          h('div', { class: 'socials' },
            socials.map((s) =>
              h('a', { class: 'social', href: s.url, 'aria-label': s.name, target: '_blank', rel: 'noopener' }, icon(s.icon))
            )
          )
        ),
        h('div', { class: 'contact-photo' }, h('img', { src: p.image, alt: p.imageAlt || '' }))
      )
    )
  );
}

function pageHead(p) {
  return h('section', { class: 'page-head container' },
    h('h1', { text: p.heading }),
    p.subtitle ? h('p', { text: p.subtitle }) : null,
    h('hr')
  );
}

main();
