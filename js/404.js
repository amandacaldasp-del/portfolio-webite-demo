// O gato da 404: leva um susto quando a página abre, e de novo no hover ou no toque (no máximo um a cada 900 ms).
// Entre um susto e outro, as pupilas seguem o mouse. Com movimento reduzido, nada se mexe.
const cat = document.querySelector('.lost__cat');
if (cat && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const pupils = cat.querySelectorAll('[data-pupil]');
  let last = Date.now() + 500, x = 0, y = 0, raf = 0;

  const startle = () => {
    if (Date.now() - last < 900) return;
    last = Date.now();
    cat.style.setProperty('--startle-wait', '0s');
    cat.classList.remove('is-startled');
    cat.getBoundingClientRect(); // reinicia a animação
    cat.classList.add('is-startled');
  };
  cat.addEventListener('pointerenter', startle);
  cat.addEventListener('click', startle);

  const aim = () => {
    raf = 0;
    const r = cat.getBoundingClientRect(), k = r.width / 200 || 1;
    const dx = x - (r.left + 47 * k), dy = y - (r.top + 117 * k);
    const d = Math.hypot(dx, dy) || 1, m = Math.min(4.5, d / k / 20);
    pupils.forEach((p) => p.setAttribute('transform', `translate(${(dx / d * m).toFixed(1)} ${(dy / d * m * .9).toFixed(1)})`));
  };
  addEventListener('mousemove', (e) => { x = e.clientX; y = e.clientY; if (!raf) raf = requestAnimationFrame(aim); }, { passive: true });
}
