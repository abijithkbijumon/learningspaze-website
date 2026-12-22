// Problem 1: one doubt on a textbook page. Each place the student looks lands on top of the page,
// until ten of them hide it. Runs only on screen; under reduced motion the pile is already complete.
const root = document.querySelector('.pile');
const items = [...root.querySelectorAll('.pile__it')], count = root.querySelector('.pile__n');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let n = 0, timer = 0;
function set(k) {
  n = k;
  items.forEach((it, i) => it.classList.toggle('is-in', i < k));
  count.textContent = k + 1;                 // the textbook is the first place
  root.querySelector('.pile__s').hidden = k === 0;
}
function next() {
  set(n === items.length ? 0 : n + 1);
  wait();
}
// the first ones come slowly, then faster; the full pile stays a while
const wait = () => { clearTimeout(timer); timer = setTimeout(next, n === 0 ? 1600 : n === items.length ? 5000 : Math.max(380, 900 - n * 80)); };
root.classList.add('is-js');
set(still ? items.length : 0);
if (!still) new IntersectionObserver(es => { if (es.at(-1).isIntersecting) wait(); else { clearTimeout(timer); set(0); } }, { threshold: .3 }).observe(root);
