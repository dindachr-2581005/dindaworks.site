// home.js — hero slider and video scroller on the home page.
document.addEventListener('DOMContentLoaded', () => {
  const hero = document.getElementById('hero');
  const slides = [...document.querySelectorAll('.hero-slide')];
  const dots = [...document.querySelectorAll('.hero-dot')];
  if (!hero || slides.length === 0) return;

  let current = 0;
  let timer = null;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function show(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((s, i) => {
      const active = i === current;
      s.classList.toggle('opacity-0', !active);
      s.classList.toggle('pointer-events-none', !active);
      if (active) s.removeAttribute('aria-hidden');
      else s.setAttribute('aria-hidden', 'true');
    });
    dots.forEach((d, i) => {
      const active = i === current;
      d.classList.toggle('w-8', active);
      d.classList.toggle('bg-white', active);
      d.classList.toggle('w-2.5', !active);
      d.classList.toggle('bg-white/50', !active);
      d.setAttribute('aria-current', active ? 'true' : 'false');
    });
  }

  const next = () => show(current + 1);
  const prev = () => show(current - 1);
  const start = () => { if (!reduceMotion) { stop(); timer = setInterval(next, 6000); } };
  const stop = () => { if (timer) clearInterval(timer); timer = null; };

  document.getElementById('hero-next')?.addEventListener('click', () => { next(); start(); });
  document.getElementById('hero-prev')?.addEventListener('click', () => { prev(); start(); });
  dots.forEach((d) => d.addEventListener('click', () => { show(Number(d.dataset.go)); start(); }));

  // Pause while the pointer is over the slider or a control has focus
  hero.addEventListener('mouseenter', stop);
  hero.addEventListener('mouseleave', start);
  hero.addEventListener('focusin', stop);
  hero.addEventListener('focusout', start);

  // Swipe support on touch screens
  let startX = null;
  hero.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
  hero.addEventListener('touchend', (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) { (dx < 0 ? next : prev)(); start(); }
    startX = null;
  });

  show(0);
  start();

  // Video list scroll buttons
  const track = document.getElementById('video-track');
  document.querySelectorAll('.video-nav').forEach((btn) => {
    btn.addEventListener('click', () => {
      const dir = Number(btn.dataset.scroll);
      track?.scrollBy({ left: dir * Math.min(track.clientWidth * 0.8, 600), behavior: 'smooth' });
    });
  });
});
