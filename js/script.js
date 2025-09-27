// Мобільне меню + модалка — базові інтеракції без бібліотек
const burger = document.querySelector('.burger');
const nav = document.getElementById('nav');
if (burger && nav) {
  burger.addEventListener('click', () => {
    const expanded = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('is-open');
    if (nav.classList.contains('is-open')) {
      nav.style.display = 'block';
    } else if (window.matchMedia('(min-width:768px)').matches) {
      nav.style.display = 'block';
    } else {
      nav.style.display = 'none';
    }
  });

  // Початковий стан: приховати на мобільному
  if (window.matchMedia('(max-width:767px)').matches) {
    nav.style.display = 'none';
  }
}

const modal = document.getElementById('modal');
document.addEventListener('click', (e) => {
  const openBtn = e.target.closest('[data-open-modal]');
  const closeBtn = e.target.closest('[data-close]');
  if (openBtn) {
    modal?.setAttribute('aria-hidden', 'false');
  }
  if (closeBtn || e.target.matches('.modal__backdrop')) {
    modal?.setAttribute('aria-hidden', 'true');
  }
});
