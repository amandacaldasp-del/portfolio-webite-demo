// Header e footer, em todas as páginas. O conteúdo funciona sem este arquivo.

// ---- menu do mobile ----
const button = document.querySelector('.menu-button');
const nav = document.querySelector('.site-nav');
if (button && nav) {
  const set = (open) => { button.setAttribute('aria-expanded', String(open)); nav.classList.toggle('is-open', open); };
  button.addEventListener('click', () => set(button.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
  // o foco saiu do menu pelo teclado: fecha, para não cobrir a página
  nav.addEventListener('focusout', (e) => {
    const to = e.relatedTarget;
    if (to && !nav.contains(to) && to !== button) set(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') { set(false); button.focus(); }
  });
}

// ---- copy email ----
const copy = document.querySelector('[data-copy-email]');
const cat = document.querySelector('.footer-cat');
if (copy) {
  const email = copy.dataset.copyEmail;
  const label = copy.querySelector('[data-label]');
  const [iconCopy, iconDone] = copy.querySelectorAll('svg');
  let timer;
  const show = (text, done) => {
    label.textContent = text;
    iconCopy.toggleAttribute('hidden', done || text === email);
    iconDone.toggleAttribute('hidden', !done);
    if (cat) cat.classList.toggle('is-happy', done);
  };
  copy.addEventListener('click', async () => {
    let ok = true;
    try { await navigator.clipboard.writeText(email); } catch { ok = false; }
    clearTimeout(timer);
    // se o navegador bloquear a cópia, o endereço fica no botão para ser lido
    show(ok ? 'email copied' : email, ok);
    if (ok) timer = setTimeout(() => show('copy email', false), 2600);
  });
}

// ---- o gato do footer segue o mouse com os olhos ----
if (cat) {
  const pupils = cat.querySelectorAll('[data-pupil]');
  let x = 0, y = 0, raf = 0;
  const aim = () => {
    raf = 0;
    const r = cat.getBoundingClientRect(), lift = cat.classList.contains('is-happy') ? 0 : 34;
    const dx = x - (r.left + 130), dy = y - (r.top + 104 + lift);
    const d = Math.hypot(dx, dy) || 1, m = Math.min(11, d / 12);
    const px = (dx / d * m * .8).toFixed(1), py = (dy / d * m * .56).toFixed(1);
    pupils.forEach((p) => p.setAttribute('transform', `translate(${px} ${py})`));
  };
  addEventListener('mousemove', (e) => { x = e.clientX; y = e.clientY; if (!raf) raf = requestAnimationFrame(aim); }, { passive: true });
}
