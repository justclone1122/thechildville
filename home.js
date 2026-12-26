(() => {
  const hero = document.querySelector('.home-hero');
  if (!hero) return;
  const gallery = hero.querySelector('.school-gallery');
  const photos = [...gallery.querySelectorAll('[data-photo]')];
  const dots = [...gallery.querySelectorAll('[data-go]')];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const toggle = gallery.querySelector('#motion-toggle');
  let index = 0, timer, paused = reduced.matches, hover = false, focus = false;
  function schedule() {
    clearTimeout(timer);
    if (!paused && !hover && !focus && !document.hidden)
      timer = setTimeout(() => { show(index + 1); schedule(); }, 10000);
  }
  function show(n) {
    index = (n + photos.length) % photos.length;
    photos.forEach((photo,i) => { photo.hidden = i !== index; });
    dots.forEach((dot,i) => {
      if (i === index) dot.setAttribute('aria-current','true');
      else dot.removeAttribute('aria-current');
    });
    gallery.querySelector('#current-slide').textContent = String(index+1).padStart(2,'0');
  }
  function move(n) { show(n); schedule(); }
  function updateMotion() {
    document.documentElement.classList.toggle('motion-paused', paused);
    toggle.textContent = paused ? '▶' : 'Ⅱ';
    toggle.setAttribute('aria-label', paused ? 'Play animations' : 'Pause animations');
    schedule();
  }
  gallery.querySelector('.carousel-controls').hidden = false;
  dots.forEach(dot => dot.addEventListener('click', () => move(Number(dot.dataset.go))));
  gallery.querySelector('#slide-prev').addEventListener('click', () => move(index-1));
  gallery.querySelector('#slide-next').addEventListener('click', () => move(index+1));
  toggle.addEventListener('click', () => { paused = !paused; updateMotion(); });
  gallery.addEventListener('mouseenter', () => { hover = true; schedule(); });
  gallery.addEventListener('mouseleave', () => { hover = false; schedule(); });
  gallery.addEventListener('focusin', () => { focus = true; schedule(); });
  gallery.addEventListener('focusout', e => { if (!gallery.contains(e.relatedTarget)) { focus = false; schedule(); } });
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', () => { paused = reduced.matches; updateMotion(); });
  updateMotion();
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
