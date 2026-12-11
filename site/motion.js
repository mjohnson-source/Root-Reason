// Root & Reason | The Experience: depth and motion.
// Progressive enhancement only. Without this file, without GSAP, or under reduced motion, every section reads complete and still.
(() => {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const saveData = navigator.connection && navigator.connection.saveData;
  const nav = document.querySelector('[data-nav]');

  // 1. Nav: glass once the page moves, steps aside while reading down, returns on the way up. A gold hairline shows progress.
  let lastY = scrollY;
  const onScroll = (y = scrollY) => {
    if (!nav) return;
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    nav.style.setProperty('--progress', (y / max).toFixed(4));
    nav.classList.toggle('is-scrolled', y > 24);
    const goingDown = y > lastY + 2, goingUp = y < lastY - 2;
    if (goingDown && y > innerHeight * 0.9 && !nav.contains(document.activeElement)) nav.classList.add('is-hidden');
    else if (goingUp || y < innerHeight * 0.5) nav.classList.remove('is-hidden');
    lastY = y;
  };
  onScroll();
  nav?.addEventListener('focusin', () => nav.classList.remove('is-hidden'));

  // 2. The hero's light: a slow loop of drifting light, only for visitors who allow motion and aren't saving data.
  const video = document.querySelector('[data-hero-video]');
  if (video) {
    if (reduce || saveData) { video.remove(); }
    else {
      video.preload = 'auto';
      const io = new IntersectionObserver(([e]) => { e.isIntersecting ? video.play().catch(() => {}) : video.pause(); }, { threshold: 0.05 });
      io.observe(video);
    }
  }

  // 2b. The gathering page: the plate draws itself once, then breathes in a loop. Reduced motion keeps the finished still.
  const film = document.querySelector('.gathering-head__film');
  if (film && !reduce && !saveData) {
    const draw = film.querySelector('[data-gathering-draw]');
    const loop = film.querySelector('[data-gathering-loop]');
    // If the browser refuses to play, drop back to the finished still.
    const fallBack = () => film.classList.remove('is-playing', 'is-drawing', 'is-looping');
    const startLoop = () => { loop.play().then(() => { film.classList.add('is-looping'); film.classList.remove('is-drawing'); }).catch(fallBack); };
    film.classList.add('is-playing');
    draw.preload = 'auto'; loop.preload = 'auto';
    draw.addEventListener('ended', startLoop, { once: true });
    draw.addEventListener('error', startLoop, { once: true });
    draw.play().then(() => film.classList.add('is-drawing')).catch(startLoop);
    new IntersectionObserver(([e]) => { if (!film.classList.contains('is-looping')) return; e.isIntersecting ? loop.play().catch(() => {}) : loop.pause(); }).observe(film);
  }

  const { gsap, ScrollTrigger, SplitText, Lenis } = window;
  if (reduce || !gsap || !ScrollTrigger) {
    addEventListener('scroll', () => onScroll(), { passive: true });
    return;
  }
  gsap.registerPlugin(ScrollTrigger);
  if (SplitText) gsap.registerPlugin(SplitText);
  root.classList.add('motion-ready');

  // 3. Smooth scrolling, driven by GSAP's ticker so scroll and animation share one clock.
  let lenis = null;
  if (Lenis) {
    lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    window.__lenis = lenis;
    lenis.on('scroll', (e) => { ScrollTrigger.update(); onScroll(e.scroll); });
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]:not([data-plan])').forEach((a) => {
      a.addEventListener('click', (e) => {
        const target = document.querySelector(a.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        lenis.scrollTo(target, { offset: 0, duration: 1.4 });
        history.replaceState(null, '', a.getAttribute('href'));
      });
    });
  } else {
    addEventListener('scroll', () => onScroll(), { passive: true });
  }

  const ease = 'expo.out';

  // 4. Headings rise line by line from behind a mask.
  const splitHeading = (el) => {
    if (!SplitText) return [el];
    const split = SplitText.create(el, { type: 'lines', linesClass: 'split-line', mask: 'lines', autoSplit: true,
      onSplit: (self) => gsap.set(self.lines, { yPercent: 0 }) });
    return split.lines;
  };

  // Hero entrance: the headline first, then the lead, the aside and the actions. The emblem draws itself in CSS alongside.
  const heroTitle = document.querySelector('.hero h1[data-split]');
  const heroTl = gsap.timeline({ delay: 0.25 });
  if (heroTitle) {
    const lines = splitHeading(heroTitle);
    heroTl.from(lines, { yPercent: 115, duration: 1.4, ease, stagger: 0.12 });
  }
  heroTl.fromTo('.hero [data-rise]', { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 1.2, ease, stagger: 0.12 }, '-=0.9');
  heroTl.from('.hero__horizon', { scaleX: 0, duration: 2.2, ease: 'power3.inOut' }, 0.2);
  heroTl.from('.hero__sky', { autoAlpha: 0, scale: 0.92, transformOrigin: '65.4% 50%', duration: 3.2, ease: 'power2.out' }, 0.5);
  heroTl.from('.hero__glow', { autoAlpha: 0, duration: 3, ease: 'power2.out' }, 0.8);

  // Hero depth on scroll: each plane moves at its own pace; the invitation lifts away.
  const hero = document.querySelector('.hero');
  if (hero) {
    const st = { trigger: hero, start: 'top top', end: 'bottom top', scrub: true };
    gsap.to('.hero__sky', { yPercent: 8, ease: 'none', scrollTrigger: st });
    gsap.to('.hero__light', { yPercent: 18, ease: 'none', scrollTrigger: st });
    gsap.to('.hero__text', { y: -90, autoAlpha: 0.15, ease: 'none', scrollTrigger: { ...st, end: 'bottom 20%' } });
    gsap.to('.hero__emblem', { y: -40, scale: 0.94, ease: 'none', scrollTrigger: st });
  }

  // Hero depth on the pointer: the emblem tilts toward the cursor; the sky and roots drift the other way.
  const tilt = document.querySelector('[data-tilt]');
  if (finePointer && hero && tilt) {
    gsap.set(tilt, { transformPerspective: 1200 });
    const rx = gsap.quickTo(tilt, 'rotationX', { duration: 1.2, ease: 'power3.out' });
    const ry = gsap.quickTo(tilt, 'rotationY', { duration: 1.2, ease: 'power3.out' });
    const layers = [['.hero__sky', 0.35], ['.hero__light', 0.12]].map(([sel, d]) => document.querySelector(sel)).map((el, i) => el && ({
      d: [0.35, 0.12][i],
      x: gsap.quickTo(el, 'x', { duration: 1.8, ease: 'power3.out' }),
    })).filter(Boolean);
    const glow = document.querySelector('.hero__glow');
    const gx = glow && gsap.quickTo(glow, 'x', { duration: 2, ease: 'power3.out' });
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
      rx(-ny * 8); ry(nx * 10);
      layers.forEach((l) => l.x(-nx * 120 * l.d));
      gx && gx(nx * 40);
    });
    hero.addEventListener('pointerleave', () => { rx(0); ry(0); layers.forEach((l) => l.x(0)); gx && gx(0); });
  }

  // 5. Section headings, rising blocks and staggered lists.
  document.querySelectorAll('main section:not(.hero) [data-split]').forEach((el) => {
    const lines = splitHeading(el);
    gsap.from(lines, { yPercent: 115, duration: 1.3, ease, stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 86%', once: true } });
  });
  document.querySelectorAll('main section:not(.hero) [data-rise]').forEach((el) => {
    gsap.fromTo(el, { autoAlpha: 0, y: 48 }, { autoAlpha: 1, y: 0, duration: 1.3, ease, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });
  document.querySelectorAll('[data-stagger]').forEach((el) => {
    gsap.fromTo(el.children, { autoAlpha: 0, y: 36 }, { autoAlpha: 1, y: 0, duration: 1.1, ease, stagger: 0.12, scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
  });
  document.querySelectorAll('.way, .steps li, .questions tbody tr').forEach((el, i) => {
    gsap.from(el, { autoAlpha: 0, y: 40, duration: 1.1, ease, delay: (i % 3) * 0.08, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });
  document.querySelectorAll('.way__num').forEach((el) => {
    gsap.from(el, { yPercent: 60, autoAlpha: 0, duration: 1.4, ease, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });

  // 6. Cover art and photographs move within their frames as the page passes them.
  document.querySelectorAll('main section:not(.hero) [data-depth]').forEach((el) => {
    const d = parseFloat(el.dataset.depth) || 0;
    gsap.fromTo(el, { yPercent: -d * 100 }, { yPercent: d * 100, ease: 'none', scrollTrigger: { trigger: el.closest('.medallion, .sample__head') || el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  document.querySelectorAll('.medallion').forEach((el) => {
    gsap.from(el, { autoAlpha: 0, y: 60, scale: 0.96, duration: 1.6, ease, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });
  document.querySelectorAll('.arch img').forEach((img) => {
    gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: img.closest('.arch'), start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  // 7. How it works: a gold line travels across the three steps.
  const steps = document.querySelector('[data-steps]');
  if (steps) {
    ScrollTrigger.create({ trigger: steps, start: 'top 80%', end: 'bottom 55%', scrub: true,
      onUpdate: (self) => steps.style.setProperty('--steps', self.progress.toFixed(3)) });
  }

  const timeline = document.querySelector('[data-timeline]');
  if (timeline) {
    ScrollTrigger.create({ trigger: timeline, start: 'top 85%', end: 'bottom 60%', scrub: true,
      onUpdate: (self) => timeline.style.setProperty('--line', self.progress.toFixed(3)) });
    gsap.from(timeline.children, { autoAlpha: 0, y: 30, duration: 1.1, ease, stagger: 0.1, scrollTrigger: { trigger: timeline, start: 'top 85%', once: true } });
  }

  // 7b. The sample, step by step: phones rise in turn, and each thread draws from the app to the board.
  const journey = document.querySelector('[data-journey]');
  if (journey) {
    gsap.from(journey.querySelectorAll('.phone'), { autoAlpha: 0, y: 70, rotate: (i) => [-3, 0, 3][i] || 0, duration: 1.4, ease, stagger: 0.18, scrollTrigger: { trigger: journey, start: 'top 80%', once: true } });
  }
  document.querySelectorAll('[data-threads] .thread').forEach((li) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: li, start: 'top 82%', once: true } });
    tl.from(li.querySelector('.thread__from'), { autoAlpha: 0, x: -30, duration: 0.9, ease })
      .from(li.querySelector('.thread__line'), { scale: 0, duration: 0.8, ease: 'power2.inOut' }, '-=0.3')
      .from(li.querySelector('.thread__to'), { autoAlpha: 0, scale: 0.92, duration: 0.9, ease }, '-=0.2');
  });

  // Fonts change line breaks; measure again once they're in.
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
})();
