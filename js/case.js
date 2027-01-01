// Menu lateral dos cases: marca a última seção cujo título já passou do topo. Sem este arquivo, os links funcionam igual.
const links = [...document.querySelectorAll('.case__nav a')];
const titles = links.map((a) => document.querySelector(`${a.hash} > h2`));
let raf = 0;
const spy = () => {
  raf = 0;
  let now = 0;
  titles.forEach((h, i) => { if (h && h.getBoundingClientRect().top < 160) now = i; });
  links.forEach((a, i) => { if (i === now) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); });
};
const queue = () => { if (!raf) raf = requestAnimationFrame(spy); };
if (links.length) {
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue, { passive: true });
  spy();
}
