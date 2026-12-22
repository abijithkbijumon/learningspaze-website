// The Notebook and Workbook cards. Both open on the same index of the Class 11 Maths chapter Sets.
// The Notebook marks the topics, the Workbook marks the exercises. Then each one opens those textbook
// pages in turn: a beam reads the page, one line lights up, and that line moves down and becomes a
// question that keeps its page number. Runs only on screen; under reduced motion the card stays on
// its finished list.
// The index, the page text and the page numbers are from the NCERT book (kemh101, reprint 2026-27).
const INDEX = [
  ['1.3', 'The Empty Set', 5], ['1.4', 'Finite and Infinite Sets', 6], ['1.5', 'Equal Sets', 7],
  ['', 'Exercise 1.2', 8], ['1.6', 'Subsets', 9], ['', 'Exercise 1.3', 12],
  ['1.8', 'Venn Diagrams', 13], ['1.9', 'Operations on Sets', 13], ['', 'Exercise 1.4', 17],
];
const BOOKS = {
  notebook: {
    pick: row => row[0], finding: 'Finding topics', done: 'Questions from the topics',
    // the Notebook writes a new question from a line of the text
    reads: [
      { row: 0, page: 6, text: ['', 'A set which does not contain any element is called the empty set', ' or the null set or the void set.'], q: 'Is {x ∈ N : 1 < x < 2} an empty set?' },
      { row: 1, page: 6, text: ['', 'A set which is empty or consists of a definite number of elements is called finite', ' otherwise, the set is called infinite.'], q: 'Is {x : x² = 16} finite or infinite?' },
      { row: 4, page: 9, text: ['A set A is said to be a subset of a set B if ', 'every element of A is also an element of B.', ''], q: 'Show that every set is a subset of itself.' },
    ],
  },
  workbook: {
    pick: row => !row[0], finding: 'Finding exercises', done: 'Questions from the exercises',
    // the Workbook takes the question as the book prints it
    reads: [
      { row: 3, page: 8, text: ['1. Which of the following are examples of the null set\n', '2. Which of the following sets are finite or infinite', ''], q: 'Which of the following sets are finite or infinite' },
      { row: 5, page: 13, text: ['', '5. Write the following as intervals :', '\n(i) {x : x ∈ R, −4 < x ≤ 6} (ii) {x : x ∈ R, −12 < x < −10}'], q: 'Write the following as intervals' },
      { row: 8, page: 18, text: ['', '8. Which of the following pairs of sets are disjoint', '\n(i) {1, 2, 3, 4} and {x : x is a natural number and 4 ≤ x ≤ 6}'], q: 'Which of the following pairs of sets are disjoint' },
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
    head.textContent = 'Maths · 1 Sets'; state.textContent = 'Index';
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
