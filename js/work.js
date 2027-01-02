// Telas de toque não têm hover: marca o card que cruza o meio da tela, e só ele toca a ilustração.
if (matchMedia('(hover: none)').matches) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => e.target.classList.toggle('is-centered', e.isIntersecting));
  }, { rootMargin: '-35% 0px -35% 0px' });
  document.querySelectorAll('.case-card').forEach((card) => io.observe(card));
}
