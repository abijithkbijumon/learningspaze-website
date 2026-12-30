// The three-step clip. One clock, as in hero-clip.js: a part with data-at (and data-out), in seconds,
// has .is-on while the clock is between them. The steps beside the window follow the clock, and a click
// on one jumps to it. Under reduced motion nothing plays: a step shows its finished picture.
const root = document.querySelector('.sc');
const END = 36;
const STEPS = [{ from: 0, still: 10.4 }, { from: 10.8, still: 14 }, { from: 24.8, still: 35 }];
const body = root.querySelector('.sc__body'), cur = root.querySelector('.sc__cur');
const parts = [...root.querySelectorAll('[data-at]')].map(el => ({ el, a: +el.dataset.at, b: +(el.dataset.out || Infinity) }));
const nums = [...root.querySelectorAll('[data-num]')].map(el => { const [a, b, t0] = el.dataset.num.split(',').map(Number); return { el, a, b, t0, d: b % 1 ? 1 : 0 }; });
const steps = [...root.querySelectorAll('.sc__step')];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

// cursor: when it sets off, where to, when it clicks
const PATH = [[.7, '.sc__drop'], [2.9, '.sc__act', 3.9], [5.9, '.sc__copy', 6.9], [7.6, '.sc__keep', 8.6],
  [11.2, '.sc__idx .sc__bk:nth-of-type(1)', 12.1], [14.2, '.sc__idx .sc__bk:nth-of-type(2)', 15.1], [17.2, '.sc__idx .sc__bk:nth-of-type(3)', 18.1], [20.2, '.sc__idx .sc__bk:nth-of-type(4)', 21.1],
  [29.8, '.sc__grab', 30.8], [31, '.sc__grab ~ u']];
const SHOW = [[.3, 4.6], [5.8, 9.4], [11.1, 21.9], [29.7, 32.8]];

let t = 0, leg = -1, clicked = -1;
function draw() {
  for (const p of parts) p.el.classList.toggle('is-on', t >= p.a && t < p.b);
  for (const n of nums) { const k = Math.min(1, Math.max(0, (t - n.t0) / .9)), v = (n.a + (n.b - n.a) * k).toFixed(n.d); if (n.el.textContent !== v) n.el.textContent = v; }
  const now = STEPS.findLastIndex(s => t >= s.from);
  steps.forEach((s, i) => {
    if (i === now) s.setAttribute('aria-current', 'step'); else s.removeAttribute('aria-current');
    const a = STEPS[i].from, b = STEPS[i + 1]?.from ?? END;
    s.querySelector('i').style.transform = `scaleX(${i === now && !still ? (t - a) / (b - a) : 0})`;
  });

  cur.classList.toggle('is-on', SHOW.some(([a, b]) => t >= a && t < b));
  const n = PATH.findLastIndex(p => t >= p[0]);
  if (n !== leg) {
    leg = n;
    const b = body.getBoundingClientRect();
    if (n < 0) cur.style.transform = `translate(${b.width * .12}px, ${b.height * .82}px)`;
    else {
      // layout offsets, so a view still sliding in does not throw the aim off
      let el = root.querySelector(PATH[n][1]), x = el.offsetWidth * (n ? .6 : .4), y = el.offsetHeight * (n ? .6 : .45);
      for (; el && el !== body; el = el.offsetParent) { x += el.offsetLeft; y += el.offsetTop; }
      cur.style.transform = `translate(${x}px, ${y}px)`;
    }
  }
  const c = PATH.findIndex(p => p[2] && t >= p[2] && t < p[2] + .5);
  if (c !== clicked) { clicked = c; cur.classList.toggle('is-click', c >= 0); }
}
function cut(time) { root.classList.add('is-cut'); t = time; leg = -2; draw(); void root.offsetWidth; root.classList.remove('is-cut'); }
root.__seek = cut;
cut(still ? STEPS[0].still : 0);

if (still) steps.forEach((s, i) => s.addEventListener('click', () => cut(STEPS[i].still)));
else {
  const ICON = { pause: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 3h3v10H4zM9 3h3v10H9z"/></svg>', play: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3l8 5-8 5z"/></svg>' };
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'loop-pause';
  let paused = false, seen = false, last = 0, raf = 0;
  const label = () => { btn.innerHTML = paused ? ICON.play : ICON.pause; btn.setAttribute('aria-label', paused ? 'Play animation' : 'Pause animation'); };
  label();
  root.querySelector('.sc__stage').append(btn);
  const tick = now => {
    raf = 0;
    if (paused || !seen) return;
    const dt = last ? Math.min(.1, (now - last) / 1000) : 0;   // a hidden tab does not skip ahead
    last = now;
    if (t + dt >= END) cut(0); else { t += dt; draw(); }
    raf = requestAnimationFrame(tick);
  };
  const go = () => { last = 0; if (!raf && !paused && seen) raf = requestAnimationFrame(tick); };
  btn.addEventListener('click', () => { paused = !paused; label(); go(); });
  // a paused clip stays paused: the step then shows its finished picture
  steps.forEach((s, i) => s.addEventListener('click', () => cut(paused ? STEPS[i].still : STEPS[i].from)));
  new IntersectionObserver(es => { seen = es.at(-1).isIntersecting; go(); }, { threshold: .35 }).observe(root.querySelector('.sc__win'));
}
