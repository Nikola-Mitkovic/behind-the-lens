'use strict';
const $ = id => document.getElementById(id);
const page = $('page'), journal = $('journal'), opening = $('opening'), index = $('index');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const timing = {prepare: 280, flash: 480, penPerLetter: 65, greeting: 2350, turn: 155, ink: 780, step: 320};
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const pad = n => String(n).padStart(2, '0');
const storageKey = 'didika.lens.2027.v1';
let memory = {};
try { memory = JSON.parse(localStorage.getItem(storageKey)) || {}; } catch {}
const viewed = new Set(Array.isArray(memory.viewed) ? memory.viewed : []);
function save() {
  try { localStorage.setItem(storageKey, JSON.stringify({...memory, viewed:[...viewed]})); } catch {}
}
let place = 0, busy = false, openingRun = 0;
const intro = {title:'24 Little Adventures Behind the Lens', date:'12 months, 24 challenges, countless little moments worth capturing.', description:"Grab your camera, dust off your imagination and get ready for a year of photographic adventures. Remember, life isn't always perfectly in focus, and some of the best moments happen outside the frame!"};
const closing = {title:'A little reminder from behind the lens:', description:"Stay focused on what makes you happy. Don't dwell on the negatives. Give yourself plenty of exposure to new experiences. Adjust your perspective when things get blurry, and remember that every mistake is simply another opportunity to develop.", note:'Believe in your selfie. The world looks a little more magical through your lens.'};
const keyFor = n => n === 0 ? 'intro' : n === 25 ? 'closing' : pad(n);
const images = new Map();
function loadArt(path) {
  if (!images.has(path)) {
    images.set(path, new Promise(resolve => {
      const image = new Image();
      image.onload = () => resolve(path);
      image.onerror = () => resolve(null);
      image.src = path;
    }));
  }
  return images.get(path);
}
function decorate(n) {
  page.removeAttribute('style');
  const season = Math.floor((n - 1) / 6);
  if (n > 0 && n < 25) page.style.setProperty('--accent',['#92754c','#788258','#9c7841','#97684e'][season]);
  const art = artwork[keyFor(n)] || {};
  for (const [property,value] of Object.entries(art.layout || {})) page.style.setProperty('--' + property,value);
  for (const i of [n,n-1,n+1]) {
    if (i < 0 || i > 25) continue;
    const path = artwork[keyFor(i)]?.image;
    if (path) loadArt(path).then(src => {
      if (src && place === i) page.style.setProperty('--art','url(' + JSON.stringify(src) + ')');
    });
  }
}
function action(label, handler, secondary = false) {
  const b = document.createElement('button');
  b.textContent = label;
  if (secondary) b.className = 'secondary';
  b.onclick = handler;
  $('actions').append(b);
}
function render(n, direction = 1) {
  place = n;
  const challenge = challenges[n-1];
  const item = challenge || (n === 0 ? intro : closing);
  const key = keyFor(n), fast = viewed.has(key);
  page.className = n === 0 ? 'intro' : n === 25 ? 'closing' : 'challenge';
  decorate(n);
  page.style.setProperty('--shift', direction > 0 ? '-22px' : '22px');
  page.style.setProperty('--quill', (fast ? 210 : timing.ink) + 'ms');
  $('number').textContent = challenge ? 'Challenge No. ' + item.number : n === 0 ? 'Didika’s photography journal · 2027' : 'December 2027';
  const parts = {title:item.title,date:challenge ? 'Post on ' + item.date : item.date,body:item.description,note:item.note};
  let step = 0;
  for (const [id,value] of Object.entries(parts)) {
    const el = $(id);
    el.hidden = !value;
    el.textContent = value || '';
    el.className = 'ink';
    if (value) el.style.setProperty('--delay', (step++ * (fast ? 50 : timing.step)) + 'ms');
  }
  if (item.occasion) {
    const occasion = document.createElement('small');
    occasion.textContent = item.occasion;
    $('date').append(occasion);
  }
  $('story').scrollTop = 0;
  $('actions').replaceChildren();
  if (!n) {
    action('Let the magic begin', () => turn(1));
    if (Number.isInteger(memory.last) && memory.last >= 1 && memory.last <= 24)
      action('Resume challenge ' + pad(memory.last), () => turn(memory.last),true);
  } else if (!challenge) {
    action('Return to the beginning', () => turn(0));
    action('Journal index', showIndex,true);
  }
  $('pager').hidden = !challenge;
  $('counter').textContent = challenge ? item.number + ' / 24' : '';
  $('home').style.visibility = n ? 'visible' : 'hidden';
  if (challenge) memory.last = n;
  viewed.add(key);
  save();
  void page.offsetWidth;
  page.classList.add('writing','arrive','develop');
  $('title').focus({preventScroll:true});
}
async function turn(n) {
  if (busy || n === place || n < 0 || n > 25 || journal.hidden) return;
  busy = true;
  try {
    const direction = Math.sign(n-place);
    page.style.setProperty('--shift',direction > 0 ? '-22px' : '22px');
    page.classList.remove('arrive','develop','writing');
    page.classList.add('depart');
    if (!motion.matches) await sleep(timing.turn);
    const changingSection = !challenges[place-1] || !challenges[n-1];
    render(n,direction);
    if (changingSection) window.scrollTo(0,0);
    if (!motion.matches) await sleep(290);
  } finally { busy = false; }
}
function finishOpening() {
  openingRun++;
  opening.hidden = true;
  journal.hidden = false;
  memory.opened = true;
  render(0);
  window.scrollTo(0,0);
}
// Reserve each word's full width so wrapping stays natural while the ink travels.
function writeGreeting(message) {
  const fragment = document.createDocumentFragment();
  let elapsed = 0;
  for (const word of message.split(' ')) {
    if (elapsed) fragment.append(' ');
    const span = document.createElement('span');
    const duration = word.length * timing.penPerLetter;
    span.style.setProperty('--start', elapsed + 'ms');
    span.style.setProperty('--duration', duration + 'ms');
    span.textContent = word;
    fragment.append(span);
    elapsed += duration;
  }
  $('greeting').replaceChildren(fragment);
  return motion.matches ? 0 : elapsed;
}
async function playOpening() {
  const run = ++openingRun;
  journal.hidden = true;
  opening.hidden = false;
  $('greeting').textContent = '';
  $('skip').focus({preventScroll:true});
  for (const message of ['Hello Didika,','Hope you have a wonderful year ahead','Ready for some camera magic']) {
    $('greeting').replaceChildren();
    opening.classList.remove('shoot');
    await sleep(timing.prepare);
    if (run !== openingRun) return;
    opening.classList.add('shoot');
    await sleep(timing.flash);
    if (run !== openingRun) return;
    const writing = writeGreeting(message);
    await sleep(writing + Math.max(timing.greeting, message.length * 85));
    if (run !== openingRun) return;
  }
  finishOpening();
}
function showIndex() {
  for (const b of $('months').querySelectorAll('button')) {
    if (+b.dataset.page === place) b.setAttribute('aria-current','page');
    else b.removeAttribute('aria-current');
  }
  index.showModal();
  index.scrollTop = 0;
}
for (const c of challenges) {
  const month = c.date.split(' ')[0];
  if (+c.number % 2) {
    const h = document.createElement('h3');
    h.textContent = month;
    $('months').append(h);
  }
  const b = document.createElement('button');
  b.dataset.page = c.number;
  const title = document.createElement('span'), date = document.createElement('small');
  title.textContent = c.title;
  date.textContent = month.slice(0,3) + ' ' + c.date.split(' ')[1].replace(',','');
  b.append(title,date);
  b.onclick = () => { index.close(); turn(+c.number); };
  $('months').append(b);
}
$('indexBtn').onclick = showIndex;
$('close').onclick = () => index.close();
$('home').onclick = () => turn(0);
$('prev').onclick = () => turn(place-1);
$('next').onclick = () => turn(place+1);
$('skip').onclick = finishOpening;
$('replay').onclick = () => { if (!busy) playOpening(); };
document.addEventListener('keydown', e => {
  if (!index.open && !journal.hidden && !e.altKey && !e.metaKey && !e.ctrlKey) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      turn(place + (e.key === 'ArrowRight' ? 1 : -1));
    }
    if (e.key === 'Escape') page.classList.remove('writing');
  }
});
let start;
page.addEventListener('pointerdown', e => {
  start = null;
  if (!e.isPrimary || e.button !== 0 || e.target.closest('button') || e.clientX < 22 || e.clientX > innerWidth-22) return;
  start = {x:e.clientX,y:e.clientY,id:e.pointerId};
});
window.addEventListener('pointercancel', () => {start = null;});
window.addEventListener('pointerup', e => {
  if (!start || start.id !== e.pointerId) return;
  const dx = e.clientX-start.x, dy = e.clientY-start.y;
  start = null;
  if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)*1.5 && !String(getSelection())) turn(place + (dx < 0 ? 1 : -1));
});
page.addEventListener('click', e => {if (!e.target.closest('button')) page.classList.remove('writing');});
if (memory.opened) finishOpening(); else playOpening();