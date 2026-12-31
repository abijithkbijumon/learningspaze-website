// Problem 1: one doubt on a textbook page. Each place the student looks lands on top of the page,
// until ten of them hide it. Problem 2: chapters fill the shelf of the year, the last ones in a hurry.
// Both run only on screen; under reduced motion the picture is already complete.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
function drop(root, items, pace) {
  let n = 0, timer = 0;
  function set(k) {
    n = k;
    items.forEach((it, i) => it.classList.toggle('is-in', i < k));
  }
  function next() {
    set(n === items.length ? 0 : n + 1);
    wait();
  }
  // the first ones come slowly, then faster; the full picture stays a while
  const wait = () => { clearTimeout(timer); timer = setTimeout(next, n === items.length ? 5000 : pace(n)); };
  root.classList.add('is-js');
  set(still ? items.length : 0);
  if (!still) new IntersectionObserver(es => { if (es.at(-1).isIntersecting) wait(); else { clearTimeout(timer); set(0); } }, { threshold: .3 }).observe(root);
}
const all = sel => [...document.querySelectorAll(sel)];
drop(document.querySelector('.pile'), all('.pile__it'), n => n === 0 ? 1600 : Math.max(380, 900 - n * 80));
drop(document.querySelector('.shelf'), all('.shelf__bk'), n => n === 0 ? 700 : Math.max(130, 1000 - n * 100));
