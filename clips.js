// The clips drop out of the laptop when it comes into view
(() => {
  const cut = document.querySelector('.cut');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  cut.classList.add('wait');
  new IntersectionObserver(([entry], watch) => {
    if (!entry.isIntersecting) return;
    cut.classList.remove('wait');
    watch.disconnect();
  }, { threshold: .35 }).observe(cut);
})();
