// The hero clip. One clock drives everything: each part with data-at (and data-out), in seconds, gets
// .is-on while the clock is between them. It starts on the finished picture, stops off screen and when
// paused, and stays on the finished picture under reduced motion.
const root = document.querySelector('.hc');
const END = 25.5, STILL = 21.5;
const $ = s => root.querySelector(s);
const body = $('.hc__body'), flow = $('.hc__flow'), cur = $('.hc__cur'), ask = $('.hc__ask');
const phone = matchMedia('(max-width: 767px)');
const parts = [...root.querySelectorAll('[data-at]')].map(el => ({ el, a: +el.dataset.at, b: +(el.dataset.out || Infinity) }));
const steps = [...root.querySelectorAll('.hc__steps span')];
const STEP_AT = [[0, 0], [5.4, 1], [11.3, 0], [12.3, 2], [16.5, 3]];   // [time, label]
const SMART = 1.7;

// the question types itself: one <i> per letter, so its box never changes size
const q = $('.hc__q'), text = q.textContent, TYPE = 6.2, RATE = .032;
q.textContent = '';
const letters = [...text].map(c => { const i = document.createElement('i'); i.textContent = c; q.append(i); return i; });

// cursor: when it sets off, where to, when it clicks
const PATH = [[.5, '.hc__tools span:last-child', 1.6], [2.8, '.hc__sel', 0], [4.2, '.hc__ask', 5.1], [10.1, '.hc__x', 11],
  [11.7, '.hc__kw', 0, 0], [12.9, '.hc__kw', 0, 1], [13.9, '.hc__kw', 0, 2]];
// the terms lift off the page, gather in one group, and leave it for their cards once the Notebook is in
const LIFT = [15.2, 15.35, 15.5], FLY = [17.6, 18.1, 18.6], AIR = .75, BIG = 1.35;
const kws = [...root.querySelectorAll('.hc__kw')], slots = [...root.querySelectorAll('.hc__slot')];
const chips = slots.map(s => { const c = document.createElement('span'); c.className = 'hc__chip'; c.textContent = s.textContent; body.append(c); return c; });

const at = el => { const b = body.getBoundingClientRect(), r = (el.getClientRects()[0] || el.getBoundingClientRect()); return { x: r.left - b.left, y: r.top - b.top, w: r.width, h: r.height }; };
const ease = k => k < .5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2;

let t = STILL, leg = -1, clicked = -1;
function draw() {
  root.classList.toggle('is-smart', t >= SMART);
  for (const p of parts) p.el.classList.toggle('is-on', t >= p.a && t < p.b);
  letters.forEach((l, i) => l.classList.toggle('is-on', t >= TYPE + i * RATE));
  const now = STEP_AT.filter(s => t >= s[0]).at(-1)[1];
  steps.forEach((s, i) => s.classList.toggle('is-now', i === now));
  // on a phone the panel covers the foot of the page, so the page scrolls to the key words
  flow.style.transform = phone.matches && t >= 11.3 ? `translateY(${-flow.querySelector('.hc__def').offsetTop + 2}px)` : '';

  let n = -1;
  PATH.forEach((p, i) => { if (t >= p[0]) n = i; });
  cur.classList.toggle('is-on', (n >= 0 && t < 5.5) || (t >= 9.9 && t < 15.3));
  if (n !== leg) {
    leg = n;
    if (n === 2 || n === 1) { const s = at($('.hc__sel')); ask.style.left = s.x + s.w - 150 + 'px'; ask.style.top = Math.max(8, s.y - 46) + 'px'; }
    const el = n < 0 ? body : root.querySelectorAll(PATH[n][1])[PATH[n][3] || 0];
    const r = at(el), end = n === 1 || n > 3 ? .97 : .55;
    cur.style.transform = n < 0 ? `translate(${r.w * .6}px, ${r.h * .7}px)` : `translate(${r.x + r.w * end}px, ${r.y + r.h * .55}px)`;
  }
  const c = PATH.findIndex(p => p[2] && t >= p[2] && t < p[2] + .5);
  if (c !== clicked) { clicked = c; cur.classList.toggle('is-click', c >= 0); }

  const on = t >= LIFT[0] && t < FLY.at(-1) + AIR;
  if (!on) { chips.forEach(c => { c.style.visibility = ''; }); return; }
  const W = body.clientWidth, H = body.clientHeight;
  chips.forEach((chip, i) => {
    const show = t >= LIFT[i] && t < FLY[i] + AIR;
    chip.style.visibility = show ? 'visible' : '';
    if (!show) return;
    const w = chip.offsetWidth, h = chip.offsetHeight;
    const group = { x: (W - w * BIG) / 2, y: H * .44 + (i - 1) * (h * BIG + 6) - h * BIG / 2, s: BIG };
    const out = t >= FLY[i], k = ease(Math.min(1, (t - (out ? FLY : LIFT)[i]) / AIR));
    const a = out ? group : { ...at(kws[i]), s: 1 }, b = out ? { ...at(slots[i]), s: 1 } : group;
    const mix = p => a[p] + (b[p] - a[p]) * k;
    chip.style.transform = `translate(${mix('x')}px, ${mix('y')}px) scale(${mix('s')})`;
  });
}
function cut(time) { root.classList.add('is-cut'); t = time; leg = -2; draw(); void root.offsetWidth; root.classList.remove('is-cut'); }
cut(STILL);
root.__seek = cut;

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const ICON = { pause: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 3h3v10H4zM9 3h3v10H9z"/></svg>', play: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3l8 5-8 5z"/></svg>' };
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'loop-pause';
  let paused = false, seen = false, last = 0, raf = 0;
  const label = () => { btn.innerHTML = paused ? ICON.play : ICON.pause; btn.setAttribute('aria-label', paused ? 'Play animation' : 'Pause animation'); };
  label();
  root.parentElement.append(btn);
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
  new IntersectionObserver(es => { seen = es.at(-1).isIntersecting; go(); }, { threshold: .15 }).observe(root);
}
