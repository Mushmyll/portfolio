(() => {
  'use strict';

  /* ---------------------------------------------------------
     1. Reveal-анимации при скролле
     --------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------------------------------------------------------
     2. Навигация: подсветка активного пункта при скролле
     --------------------------------------------------------- */
  const nav = document.getElementById('site-nav');
  const navItems = nav ? Array.from(nav.querySelectorAll('.site-nav__item')) : [];
  const navTargets = navItems
    .map((item) => document.getElementById(item.dataset.target))
    .filter(Boolean);

  if ('IntersectionObserver' in window && navTargets.length) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navItems.forEach((item) => item.classList.toggle('is-active', item.dataset.target === id));
        }
      });
    }, { threshold: 0, rootMargin: '-45% 0px -45% 0px' });

    navTargets.forEach((section) => navObserver.observe(section));
  }

  navItems.forEach((item) => {
    item.addEventListener('click', (e) => {
      const targetEl = document.getElementById(item.dataset.target);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ---------------------------------------------------------
     3. Видео в карточках (Поток, Культ, Офисмаг): играют, пока видны на экране
     --------------------------------------------------------- */
  const caseVideos = document.querySelectorAll('.case-card__video');
  if (caseVideos.length) {
    if ('IntersectionObserver' in window) {
      const videoObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.play().catch(() => {});
          } else {
            entry.target.pause();
          }
        });
      }, { threshold: 0.25 });
      caseVideos.forEach((video) => videoObserver.observe(video));
    } else {
      caseVideos.forEach((video) => video.play().catch(() => {}));
    }
  }

  /* ---------------------------------------------------------
     4. Кнопка «наверх»
     --------------------------------------------------------- */
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();
