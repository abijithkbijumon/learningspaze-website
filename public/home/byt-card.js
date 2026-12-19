// The BYT card: one textbook paragraph gets shorter three times, once per BYT version. Words that go are
// struck out and fade, then the ones that stay slide together. Runs only on screen; under reduced
// motion the card stays on the Digest.
const card = document.querySelector('.byt'), box = card.querySelector('.byt__page'), p = box.querySelector('p');
const VERSIONS = ['Textbook page', 'Concise Textbook', 'Digest', 'Handbook'];
const HOLD = [2600, 2600, 2600, 3600], GO = 520;

// Every word with the last version that keeps it (0 textbook, 1 Concise, 2 Digest, 3 Handbook).
// "a>b@n" reads b from version n on. 44 words, then 26, 21 and 13.
const TEXT = 'A/2 projectile>Projectile:@3/3 is/2 any/2 object/2 that/0 is/0 in/0 flight/0 after/0 being/0 thrown>thrown.@1/2 or/0 projected./0 ' +
  'Its/2 motion>motion:@2/2 has/1 two/1 parts>parts:@1/1 that/0 happen/0 together/0 at/0 the/0 same/0 time:/0 ' +
  'horizontal/3 motion,/0 with/1 constant/3 velocity,/3 and/2 vertical/3 motion,/0 with/1 constant/3 acceleration/3 g./3 Its/3 path/3 is/3 always/0 a/3 parabola./3';
p.textContent = '';
const words = TEXT.split(' ').map(w => {
  const [text, last] = w.split('/'), [a, rest] = text.split('>'), [b, from] = (rest ?? '').split('@');
  const el = document.createElement('span');
  p.append(el, ' ');
  return { el, last: +last, say: v => (from && v >= +from ? b : a) };
});
const name = card.querySelector('.fan__h'), pills = [...card.querySelectorAll('.byt__lvls span')];

let v = 0, timer = 0;
function set(n) {
  v = n;
  for (const w of words) { w.el.hidden = w.last < n; w.el.className = ''; w.el.textContent = w.say(n); }
  name.textContent = VERSIONS[n];
  pills.forEach((s, i) => s.classList.toggle('is-on', i === n - 1));
  box.style.height = p.offsetHeight + 14 + 'px';
}
const spot = w => [w.el.offsetLeft, w.el.offsetTop];   // layout position: the card's tilt does not matter
function next() {
  const n = (v + 1) % 4;
  if (!n) { set(0); p.animate([{ opacity: 0 }, { opacity: 1 }], 400); return wait(); }
  for (const w of words) if (!w.el.hidden && w.last < n) w.el.className = 'is-out';
  timer = setTimeout(() => {
    const was = words.map(spot);
    set(n);
    words.forEach((w, i) => {
      if (w.el.hidden) return;
      const [x, y] = spot(w), dx = was[i][0] - x, dy = was[i][1] - y;
      if (dx || dy) w.el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], { duration: 600, easing: 'cubic-bezier(.2, .8, .2, 1)' });
    });
    wait();
  }, GO);
}
const wait = () => { clearTimeout(timer); timer = setTimeout(next, HOLD[v]); };

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
set(still ? 2 : 0);
document.fonts?.ready.then(() => { box.style.height = p.offsetHeight + 14 + 'px'; });
if (!still) new IntersectionObserver(es => { if (es.at(-1).isIntersecting) wait(); else { clearTimeout(timer); set(v); } }, { threshold: .4 }).observe(card);
card.__set = n => { clearTimeout(timer); set(n); };
