// The hero clips and the arrows that switch between them. Every clip runs the same way: one clock, and
// each part with data-at (and data-out), in seconds, has .is-on while the clock is between them. A clip
// that ends hands over to the next one. The first starts on its finished picture. The clock stops off
// screen and when paused; paused or under reduced motion a clip shows its finished picture.
const stage = document.querySelector('.hx__stage');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const phone = matchMedia('(max-width: 767px)');
const ease = k => k < .5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2;

/* A clip. end: its length; still: the second of its finished picture; steps: [time, label] of the window
   bar; path: when the cursor sets off, where to, when it clicks (0: it does not), which of the matches,
   how far along it; show: when the cursor is seen; each(t): the clip's own part. */
function clip(root, { end, still, steps, path, show, each, onLeg }) {
  const body = root.querySelector('.hc__body'), cur = root.querySelector('.hc__cur');
  const parts = [...root.querySelectorAll('[data-at]')].map(el => ({ el, a: +el.dataset.at, b: +(el.dataset.out || Infinity) }));
  const labels = [...root.querySelectorAll('.hc__steps span')];
  // text that types itself: one <i> per letter, so its box never changes size
  const letters = [...root.querySelectorAll('[data-typed]')].flatMap(el => {
    const text = el.textContent, from = +el.dataset.typed;
    el.textContent = '';
    return [...text].map((c, i) => { const l = document.createElement('i'); l.textContent = c; el.append(l); return { l, at: from + i * .032 }; });
  });
  const at = el => { const b = body.getBoundingClientRect(), r = (el.getClientRects()[0] || el.getBoundingClientRect()); return { x: r.left - b.left, y: r.top - b.top, w: r.width, h: r.height }; };

  let t = still, leg = -1, clicked = -1;
  function draw() {
    for (const p of parts) p.el.classList.toggle('is-on', t >= p.a && t < p.b);
    for (const { l, at } of letters) l.classList.toggle('is-on', t >= at);
    const now = steps.filter(s => t >= s[0]).at(-1)[1];
    labels.forEach((s, i) => s.classList.toggle('is-now', i === now));
    each?.(t, at);
    let n = -1;
    path.forEach((p, i) => { if (t >= p[0]) n = i; });
    cur.classList.toggle('is-on', show.some(([a, b]) => t >= a && t < b));
    if (n !== leg) {
      leg = n;
      onLeg?.(n, at);
      const r = at(n < 0 ? body : root.querySelectorAll(path[n][1])[path[n][3] || 0]);
      cur.style.transform = n < 0 ? `translate(${r.w * .6}px, ${r.h * .7}px)` : `translate(${r.x + r.w * (path[n][4] ?? .55)}px, ${r.y + r.h * .55}px)`;
    }
    const c = path.findIndex(p => p[2] && t >= p[2] && t < p[2] + .5);
    if (c !== clicked) { clicked = c; cur.classList.toggle('is-click', c >= 0); }
  }
  const cut = time => { root.classList.add('is-cut'); t = time; leg = -2; draw(); void root.offsetWidth; root.classList.remove('is-cut'); };
  cut(still);
  root.__seek = cut;
  return { root, name: root.dataset.clip, still, cut, step(dt) { if (t + dt >= end) return false; t += dt; draw(); return true; } };
}

/* 1. from a doubt to practice: Smart TB -> Clarify My Doubt -> key words -> Notebook */
function doubt(root) {
  const $ = s => root.querySelector(s);
  const body = $('.hc__body'), flow = $('.hc__flow'), ask = $('.hc__ask');
  // the terms lift off the page, gather in one group, and leave it for their cards once the Notebook is in
  const LIFT = [15.2, 15.35, 15.5], FLY = [17.6, 18.1, 18.6], AIR = .75, BIG = 1.35;
  const kws = [...root.querySelectorAll('.hc__kw')], slots = [...root.querySelectorAll('.hc__slot')];
  const chips = slots.map(s => { const c = document.createElement('span'); c.className = 'hc__chip'; c.textContent = s.textContent; body.append(c); return c; });
  return clip(root, {
    end: 25.5, still: 21.5,
    steps: [[0, 0], [5.4, 1], [11.3, 0], [12.3, 2], [16.5, 3]],
    path: [[.5, '.hc__tools span:last-child', 1.6], [2.8, '.hc__sel', 0, 0, .97], [4.2, '.hc__ask', 5.1], [10.1, '.hc__x', 11],
      [11.7, '.hc__kw', 0, 0, .97], [12.9, '.hc__kw', 0, 1, .97], [13.9, '.hc__kw', 0, 2, .97]],
    show: [[.5, 5.5], [9.9, 15.3]],
    onLeg(n, at) { if (n === 2 || n === 1) { const s = at($('.hc__sel')); ask.style.left = s.x + s.w - 150 + 'px'; ask.style.top = Math.max(8, s.y - 46) + 'px'; } },
    each(t, at) {
      root.classList.toggle('is-smart', t >= 1.7);
      // on a phone the panel covers the foot of the page, so the page scrolls to the key words
      flow.style.transform = phone.matches && t >= 11.3 ? `translateY(${-flow.querySelector('.hc__def').offsetTop + 2}px)` : '';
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
    },
  });
}

/* 2. Build Your Textbook: the same section, shorter each time */
const byt = root => clip(root, {
  end: 16.5, still: 14,
  steps: [[0, 0], [2.4, 1], [6.8, 2], [11.2, 3]],
  path: [[1.2, '.hc__lvl', 2.3, 0], [5.6, '.hc__lvl', 6.7, 1], [10, '.hc__lvl', 11.1, 2]],
  show: [[1, 3.4], [5.4, 7.8], [9.8, 12.2]],
});

/* 3. the Workbook: write, check, see the answer, watch the video */
const workbook = root => clip(root, {
  end: 22, still: 19,
  steps: [[0, 0], [8.5, 1], [11.6, 2], [16.6, 3]],
  path: [[.5, '.hc__ans', 1.4, 0, .3], [7.3, '.hc__t1', 8.4], [10.4, '.hc__t2', 11.5], [15.4, '.hc__t3', 16.5]],
  show: [[.4, 2], [7.1, 9.6], [10.2, 12.4], [15.2, 17.4]],
});

const MAKE = [doubt, byt, workbook];
const clips = [...stage.querySelectorAll('.hc')].map((root, i) => MAKE[i](root));
let now = 0, first = true, paused = false, seen = false, last = 0, raf = 0;

const button = (cls, html) => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.innerHTML = html; return b; };
const arrow = (dir, d) => button(`hx__arrow hx__arrow--${dir}`, `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`);
const prev = arrow('prev', 'M15 5l-7 7 7 7'), next = arrow('next', 'M9 5l7 7-7 7');
const said = document.createElement('span');   // tells a screen reader which clip an arrow opened
said.className = 'hx__said'; said.setAttribute('role', 'status');
const near = d => (now + d + clips.length) % clips.length;

function show(i, dir) {
  first = false;
  stage.style.setProperty('--dir', dir);
  clips[i].cut(still || paused ? clips[i].still : 0);
  now = i;
  clips.forEach((c, k) => c.root.classList.toggle('is-shown', k === i));
  name();
}
function name() {
  prev.setAttribute('aria-label', `Previous clip: ${clips[near(-1)].name}`);
  next.setAttribute('aria-label', `Next clip: ${clips[near(1)].name}`);
}
for (const [b, d] of [[prev, -1], [next, 1]]) b.addEventListener('click', () => { show(near(d), d); said.textContent = `Clip ${now + 1} of ${clips.length}: ${clips[now].name}`; });
name();
stage.prepend(prev);
stage.append(next, said);

if (!still) {
  const ICON = { pause: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 3h3v10H4zM9 3h3v10H9z"/></svg>', play: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3l8 5-8 5z"/></svg>' };
  const btn = button('loop-pause', '');
  const label = () => { btn.innerHTML = paused ? ICON.play : ICON.pause; btn.setAttribute('aria-label', paused ? 'Play animation' : 'Pause animation'); };
  label();
  stage.append(btn);
  const tick = time => {
    raf = 0;
    if (paused || !seen) return;
    const dt = last ? Math.min(.1, (time - last) / 1000) : 0;   // a hidden tab does not skip ahead
    last = time;
    if (!clips[now].step(dt)) { if (first) { first = false; clips[now].cut(0); } else show(near(1), 1); }
    raf = requestAnimationFrame(tick);
  };
  const go = () => { last = 0; if (!raf && !paused && seen) raf = requestAnimationFrame(tick); };
  btn.addEventListener('click', () => { paused = !paused; label(); go(); });
  new IntersectionObserver(es => { seen = es.at(-1).isIntersecting; go(); }, { threshold: .15 }).observe(stage);
}
