// You don't need to edit this file. Change content.js instead.
const $ = id => document.getElementById(id);
const empty = document.body.hasAttribute('data-empty');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

$('name').textContent = SITE.name;
['intro','about','thesis','contact-text'].forEach(id => $(id).textContent = SITE[id === 'contact-text' ? 'contact' : id]);
SITE.tags.forEach(t => $('tags').appendChild(Object.assign(document.createElement('li'), {textContent: t})));
SITE.projects.forEach(p => {
  const card = document.createElement('article'); card.className = 'card';
  const add = (tag, text, cls) => card.appendChild(Object.assign(document.createElement(tag), {textContent: text, className: cls || ''}));
  add('h3', p.title); add('p', p.text); add('p', p.where, 'where');
  if (p.link) Object.assign(add('a', 'Read more →'), {href: p.link, target: '_blank', rel: 'noopener'});
  $('project-list').appendChild(card);
});
const mail = Object.assign(document.createElement('a'), {textContent: SITE.email, href: 'mailto:' + SITE.email});
const webpage= Object.assign(document.createElement('a'), {textContent: SITE.webpageText, href: SITE.webpage});
$('addr').appendChild(mail);
$('institute-webpage').appendChild(webpage);

// flowers: 12 evenly spaced petals
function petals(){
  let out = '';
  for (let i = 0; i < 12; i++){
    const tip = i % 2 ? 188 : 202;
    out += `<g transform="rotate(${i*30})"><path style="animation-delay:-${(i%4)*.12}s" d="M86-8C112-11 ${tip-70}-32 ${tip-30}-32C${tip+10}-32 ${tip+10} 32 ${tip-30} 32C${tip-70} 32 112 11 86 8C76 6 76-6 86-8Z"/></g>`;
  }
  return out;
}
const NS = 'http://www.w3.org/2000/svg';
document.querySelectorAll('.bloom').forEach(el => {
  const key = el.dataset.flower;
  let center = '';
  if (key === 'home') {
    center = `<clipPath id="round"><circle r="92"/></clipPath><image x="-92" y="-92" width="184" height="184" preserveAspectRatio="xMidYMid slice" clip-path="url(#round)"/>`;
  }
  el.innerHTML = `<svg xmlns="${NS}" viewBox="-215 -215 430 430"><g class="petals">${petals()}</g><circle r="${key === 'home' ? 100 : 70}" fill="#f3b61f"/>${center}</svg>`;
  const svg = el.firstChild;
  if (key === 'home') {
    const photo = svg.querySelector('image');
    photo.setAttribute('href', SITE.photo);
    photo.setAttribute('aria-label', 'Profile picture');
  } else {
    const src = empty ? '' : SITE.flowers[key === 'home' ? 'homeSticker' : key];
    if (!src) return;
    const spot = key === 'home' ? {x: 40, y: 46, s: 92} : {x: -52, y: -52, s: 104};
    const g = document.createElementNS(NS, 'g'), pet = document.createElementNS(NS, 'image');
    //if (key === 'home') {
    //  const back = document.createElementNS(NS, 'circle');
    //  Object.entries({cx: 86, cy: 92, r: 52, fill: '#f7f2df'}).forEach(([a, v]) => back.setAttribute(a, v));
    //  g.appendChild(back);
    //} else {
    Object.entries({
        href: src,
        x: spot.x,
        y: spot.y,
        width: spot.s,
        height: spot.s
    }).forEach(([a, v]) => pet.setAttribute(a, v));
    pet.setAttribute('class', 'pet');
    pet.addEventListener('click', () => {
        pet.classList.remove('wig');
        pet.getBoundingClientRect();
        pet.classList.add('wig');
    });
    g.appendChild(pet);
    svg.appendChild(g);

  }

});

// lets a tap count as hover on phones
document.querySelectorAll('.bloom').forEach(el => el.addEventListener('touchstart', () => {}, {passive: true}));

const flowers = [...document.querySelectorAll('.petals')], links = [...document.querySelectorAll('nav a')];
function update(){
  if (!still) flowers.forEach((f, i) => f.setAttribute('transform', `rotate(${scrollY * .06 * (i % 2 ? -1 : 1)})`));
  let current = 'home';
  document.querySelectorAll('section').forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .4) current = s.id; });
  if (scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 4) current = 'say-hello';
  links.forEach(a => a.setAttribute('aria-current', a.hash === '#' + current));
}
addEventListener('scroll', update, {passive: true}); update();

$('copy').addEventListener('click', e => {
  const button = e.target;
  const select = () => { getSelection().selectAllChildren($('addr')); button.textContent = 'Selected'; };
  if (navigator.clipboard) navigator.clipboard.writeText(SITE.email).then(() => button.textContent = 'Copied', select); else select();
});
