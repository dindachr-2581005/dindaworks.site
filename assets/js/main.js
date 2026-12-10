// main.js — shared behaviour for every page (mobile menu, search, back-to-top button, reveal animation).
document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile menu
  const menuBtn = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const setMenu = (open) => {
    if (!menuBtn || !mobileMenu) return;
    mobileMenu.classList.toggle('hidden', !open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    const icon = menuBtn.querySelector('i');
    if (icon) icon.className = `fa-solid ${open ? 'fa-xmark' : 'fa-bars'} text-xl`;
  };
  menuBtn?.addEventListener('click', () => setMenu(mobileMenu.classList.contains('hidden')));
  mobileMenu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  window.addEventListener('resize', () => { if (window.innerWidth >= 1024) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  // 2. Search bar (opens a Google search limited to biofarma.co.id in a new tab)
  const searchBtn = document.getElementById('search-toggle');
  const searchBar = document.getElementById('search-bar');
  const searchForm = document.getElementById('search-form');
  searchBtn?.addEventListener('click', () => {
    const open = searchBar.classList.toggle('hidden') === false;
    searchBtn.setAttribute('aria-expanded', String(open));
    if (open) document.getElementById('search-input')?.focus();
  });
  searchForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = document.getElementById('search-input').value.trim();
    if (!q) return;
    const url = `https://www.google.com/search?q=${encodeURIComponent(`site:biofarma.co.id ${q}`)}`;
    window.open(url, '_blank', 'noopener');
  });

  // 3. Current year in the footer
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  // 4. Back-to-top button
  const toTop = document.getElementById('back-to-top');
  const onScroll = () => {
    const show = window.scrollY > 500;
    toTop?.classList.toggle('opacity-0', !show);
    toTop?.classList.toggle('pointer-events-none', !show);
    toTop?.classList.toggle('translate-y-3', !show);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // 5. Fade-in animation when elements enter the viewport
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('is-visible'));
  }
});
