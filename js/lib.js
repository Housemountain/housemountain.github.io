// Shared helpers: DOM builder, JSON loading, icons.

/** Tiny DOM builder. h('div', {class:'x', text:'hi'}, child1, child2) */
export function h(tag, attrs = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'text') el.textContent = v;
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat()) {
    if (kid == null || kid === false) continue;
    el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
  }
  return el;
}

export async function getJSON(path) {
  const res = await fetch(path, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`Could not load ${path} (${res.status})`);
  try {
    return await res.json();
  } catch (e) {
    throw new Error(`${path} is not valid JSON: ${e.message}`);
  }
}

/** Loads every file listed in data/<dir>/index.json (one JSON file per item). */
export async function loadCollection(dir) {
  const index = await getJSON(`data/${dir}/index.json`);
  const items = await Promise.all(
    index.files.map(async (file) => {
      try {
        return await getJSON(`data/${dir}/${file}`);
      } catch (err) {
        console.warn(`Skipping data/${dir}/${file}:`, err.message);
        return null;
      }
    })
  );
  return items.filter(Boolean);
}

const ICONS = {
  brush: '<path d="M18 3l3 3-9 9-3-3z"/><path d="M9 12c-3 0-4 2-4 4 0 1.5-1 2.5-2 3 3 1 7 1 8-2 .5-1.5 0-3-2-5z"/>',
  mouse: '<rect x="7" y="2" width="10" height="20" rx="5"/><path d="M12 6v4"/>',
  users: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6"/><path d="M15 14.5c3 0 6 1.5 6 5"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.5"/><path d="M4 18l5-5 4 4 3-3 4 4"/>',
  cursor: '<path d="M5 3l14 7-6 2-2 6z"/>',
  chart: '<path d="M5 20V10M12 20V4M19 20v-7"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v6M8 7.5v.01M12 17v-6M12 13c0-2 4-3 4 0v4"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/>',
  dribbble: '<circle cx="12" cy="12" r="9"/><path d="M5 7c5 1 10 1 14 5M8 4c3 5 5 10 5 16M3.5 13c6-1 12 0 16 3"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/>',
  music: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  github: '<path d="M9 19c-4 1.5-4-2-6-2m12 4v-3.5c0-1 .1-1.4-.5-2 2.800-.3 5.500-1.400 5.500-6a4.600 4.600 0 0 0-1.300-3.200 4.200 4.200 0 0 0-.1-3.200s-1.100-.3-3.500 1.300a12 12 0 0 0-6.200 0C6.500 2.800 5.400 3.100 5.400 3.100a4.200 4.200 0 0 0-.1 3.200A4.600 4.600 0 0 0 4 9.500c0 4.600 2.700 5.700 5.500 6-.6.600-.6 1.200-.5 2V21"/>',
};

/** icon('brush') -> built-in icon. icon('images/my-icon.svg') -> your own image file. */
export function icon(name) {
  if (!name) return null;
  if (/[./]/.test(name)) return h('img', { src: name, alt: '', class: 'icon-img' });
  const span = h('span', { class: 'icon', 'aria-hidden': 'true' });
  span.innerHTML = ICONS[name] || ICONS.image; // trusted: static strings above
  return span;
}

export function leaf(className = '') {
  const span = h('span', { class: `leaf ${className}`, 'aria-hidden': 'true' });
  span.innerHTML =
    '<svg viewBox="0 0 80 130" fill="none"><path d="M40 128V50" stroke="#6faa4c" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M40 60C14 52 8 28 12 6c24 6 34 26 28 54z" fill="#8cc66a"/>' +
    '<path d="M40 78c22-6 34-22 36-42-22 2-38 16-36 42z" fill="#9fd37a"/></svg>';
  return span;
}

export function arrowLink(label, href, cls = 'link-arrow') {
  return h('a', { class: cls, href }, label, icon('arrow'));
}
