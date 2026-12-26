(() => {
  const hero = document.querySelector('.home-hero');
  if (!hero) return;
  const slides = [...hero.querySelectorAll('[data-slide]')];
  const photos = [...hero.querySelectorAll('[data-media]')];
  const dots = [...hero.querySelectorAll('[data-go]')];
  const controls = hero.querySelector('.carousel-controls');
  const pause = hero.querySelector('#slide-pause');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0, timer, paused = reduced.matches, hovering = false, focused = false;
  function schedule() {
    clearTimeout(timer);
    if (!paused && !hovering && !focused && !document.hidden) {
      timer = setTimeout(() => { show(index + 1); schedule(); }, 9000);
    }
  }
  function show(next) {
    index = (next + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== index; });
    photos.forEach((photo, i) => { photo.hidden = i !== index; });
    dots.forEach((dot, i) => {
      if (i === index) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    hero.querySelector('#current-slide').textContent = String(index + 1).padStart(2, '0');
  }
  function move(next) { show(next); schedule(); }
  function updatePause() {
    pause.textContent = paused ? '▶' : 'Ⅱ';
    pause.setAttribute('aria-label', paused ? 'Play automatic slideshow' : 'Pause automatic slideshow');
    schedule();
  }
  controls.hidden = false;
  dots.forEach(dot => dot.addEventListener('click', () => move(Number(dot.dataset.go))));
  hero.querySelector('#slide-prev').addEventListener('click', () => move(index - 1));
  hero.querySelector('#slide-next').addEventListener('click', () => move(index + 1));
  pause.addEventListener('click', () => { paused = !paused; updatePause(); });
  hero.addEventListener('mouseenter', () => { hovering = true; schedule(); });
  hero.addEventListener('mouseleave', () => { hovering = false; schedule(); });
  hero.addEventListener('focusin', () => { focused = true; schedule(); });
  hero.addEventListener('focusout', event => { if (!hero.contains(event.relatedTarget)) { focused = false; schedule(); } });
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', () => { paused = reduced.matches; updatePause(); });
  updatePause();
  const tablist = document.querySelector('.programme-tabs');
  const tabs = [...tablist.querySelectorAll('[role=tab]')];
  const panels = [...document.querySelectorAll('.programme-panel')];
  function selectTab(i, focus) {
    tabs.forEach((tab, n) => {
      tab.setAttribute('aria-selected', String(i === n));
      tab.tabIndex = i === n ? 0 : -1;
      panels[n].hidden = i !== n;
    });
    if (focus) tabs[i].focus();
  }
  tablist.hidden = false;
  selectTab(0, false);
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => selectTab(i, false));
    tab.addEventListener('keydown', event => {
      const next = {ArrowRight:(i+1)%tabs.length, ArrowLeft:(i+tabs.length-1)%tabs.length, Home:0, End:tabs.length-1}[event.key];
      if (next !== undefined) { event.preventDefault(); selectTab(next, true); }
    });
  });
  if ('IntersectionObserver' in window && !reduced.matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    }), {threshold:0.08});
    document.querySelectorAll('[data-reveal]').forEach(el => {
      el.classList.add('reveal-ready');
      observer.observe(el);
    });
  }
})();
