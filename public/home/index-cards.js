// The Notebook and Workbook cards. Both open on the index of the Class 11 Physics chapter Motion in a
// Plane, the chapter that the Smart Textbook and BYT cards show.
// The Notebook marks the topics, the Workbook marks the exercises. Then each one opens those textbook
// pages in turn: a beam reads the page, one line lights up, and that line moves down and becomes a
// question that keeps its page number. Runs only on screen; under reduced motion the card stays on
// its finished list.
// The index, the page text and the page numbers are from the NCERT book (keph103, reprint 2026-27).
const INDEX = [
  ['3.4', 'Addition and Subtraction of Vectors', 29], ['3.5', 'Resolution of Vectors', 31],
  ['3.6', 'Vector Addition – Analytical Method', 33], ['3.7', 'Motion in a Plane', 34],
  ['3.8', 'Motion in a Plane with Constant Acceleration', 37], ['3.9', 'Projectile Motion', 38],
  ['3.10', 'Uniform Circular Motion', 40], ['', 'Summary', 43], ['', 'Exercises', 46],
];
const BOOKS = {
  notebook: {
    pick: row => row[0], finding: 'Finding topics', done: 'Questions from the topics',
    // the Notebook writes a new question from a line of the text
    reads: [
      { row: 5, page: 38, text: ['', 'An object that is in flight after being thrown or projected is called a projectile.', ' Such a projectile might be a football'], q: 'What is a projectile? Give two examples.' },
      { row: 5, page: 39, text: ['This is the equation of a parabola, i.e. ', 'the path of the projectile is a parabola', ' (Fig. 3.17).'], q: 'Show that the path of a projectile is a parabola.' },
      { row: 6, page: 40, text: ['', 'When an object follows a circular path at a constant speed', ', the motion of the object is called uniform circular motion.'], q: 'Why does a body in uniform circular motion accelerate?' },
    ],
  },
  workbook: {
    pick: row => row[1] === 'Exercises', finding: 'Finding exercises', done: 'Questions from the exercises',
    // the Workbook takes the question as the book prints it
    reads: [
      { row: 8, page: 46, text: ['3.2 ', 'Pick out the two scalar quantities in the following list :', '\nforce, angular momentum, work, current'], q: 'Pick out the two scalar quantities in the following list' },
      { row: 8, page: 47, text: ['3.8 … following different paths as shown in Fig. 3.19. ', 'What is the magnitude of the displacement vector', ' for each ?'], q: 'What is the magnitude of the displacement vector' },
      { row: 8, page: 48, text: ['3.18 … What is the y-coordinate of the particle at that time? (b) ', 'What is the speed of the particle at the time ?', ''], q: 'What is the speed of the particle at the time' },
    ],
  },
};
const EASE = 'cubic-bezier(.2, .8, .2, 1)';
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const el = (tag, cls, text = '') => { const e = document.createElement(tag); e.className = cls; e.textContent = text; return e; };

function start(card) {
  const book = BOOKS[card.dataset.ix];
  const $ = s => card.querySelector(s);
  const state = $('.ix__state'), head = $('.fan__h'), list = $('.ix__list'), page = $('.ix__page'), qs = $('.ix__qs');
  const rows = INDEX.map(r => {
    const li = el('li', r[0] ? 'ix__row' : 'ix__row ix__row--ex');
    li.append(el('span', '', r[0] ? `${r[0]} ${r[1]}` : r[1]), el('small', '', r[2]));
    list.append(li);
    return li;
  });
  const picked = rows.filter((_, i) => book.pick(INDEX[i]));

  let run = 0;   // a new run, or leaving the screen, ends the old one
  const sleep = (ms, id) => new Promise((go, stop) => setTimeout(() => (id === run ? go() : stop('stopped')), ms));
  const stage = s => { card.dataset.stage = s; };

  function open(read) {
    const [no, name] = INDEX[read.row], [before, line, after] = read.text;
    head.textContent = no ? `${no} ${name}` : name;
    state.textContent = `Reading p. ${read.page}`;
    const p = el('p', '');
    p.append(before, el('mark', '', line), after);
    page.replaceChildren(p, el('span', 'ix__beam'));
    page.classList.remove('is-read');
    return p.querySelector('mark');
  }
  function question(read) {
    const li = el('li', '');
    li.append(el('span', '', read.q), el('small', '', `p. ${read.page}`));
    qs.append(li);
    return li;
  }
  function index() {
    stage('index');
    head.textContent = 'Physics · 3 Motion in a Plane'; state.textContent = 'Index';
    qs.replaceChildren(); page.replaceChildren();
    rows.forEach(r => r.classList.remove('is-hit'));
  }
  function finish() {
    stage('done');
    head.textContent = book.done; state.textContent = `${new Set(book.reads.map(r => r.page)).size} pages read ✓`;
  }

  async function play() {
    const id = ++run;
    try {
      for (;;) {
        index();
        await sleep(1500, id);
        state.textContent = book.finding;
        for (const r of picked) { r.classList.add('is-hit'); await sleep(260, id); }
        await sleep(900, id);
        stage('picked');                      // the other rows fade
        await sleep(800, id);
        for (const read of book.reads) {
          const mark = open(read);
          stage('read');
          page.animate([{ transform: 'perspective(600px) rotateY(-70deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 480, easing: EASE });
          await sleep(1300, id);              // the beam goes down the page
          page.classList.add('is-read');
          await sleep(800, id);
          const li = question(read);
          // layout offsets: the card's tilt does not matter
          const dy = page.offsetTop + mark.offsetTop - li.offsetTop;
          li.animate([
            { transform: `translateY(${dy}px)`, background: '#ffe27a', opacity: .2 },
            { transform: `translateY(${dy}px)`, background: '#ffe27a', opacity: 1, offset: .2 },
            { transform: 'none', background: '#ffe27a', opacity: 1, offset: .75 },
            { transform: 'none', opacity: 1 },
          ], { duration: 1100, easing: EASE });
          await sleep(1500, id);
        }
        finish();
        await sleep(4200, id);
      }
    } catch (e) { if (e !== 'stopped') throw e; }
  }

  if (still) { book.reads.forEach(question); finish(); return; }
  index();
  new IntersectionObserver(es => { if (es.at(-1).isIntersecting) play(); else { run++; index(); } }, { threshold: .4 }).observe(card);
}
document.querySelectorAll('[data-ix]').forEach(start);
