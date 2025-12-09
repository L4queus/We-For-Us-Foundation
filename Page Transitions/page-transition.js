document.addEventListener('DOMContentLoaded', ()=> {
  requestAnimationFrame(()=> document.body.classList.remove('preload'));

  const duration = parseInt(getComputedStyle(document.documentElement)
                     .getPropertyValue('--pt-duration')) || 400;
  const links = document.querySelectorAll('a[href]');

  links.forEach(a => {
    const href = a.getAttribute('href');
    if (!href || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) return;
    if (a.target === '_blank') return;

    a.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

      const sameDoc = (href.indexOf('#') === 0) || (a.href.split('#')[0] === location.href.split('#')[0]);
      if (sameDoc) return;

      try {
        const url = new URL(a.href, location.href);
        if (url.origin !== location.origin) return;
      } catch (err) {}

      e.preventDefault();
      document.body.classList.add('preload');
      setTimeout(()=> { location.href = a.href; }, duration);
    });
  });
});