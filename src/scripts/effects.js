'use strict';

// Efectos de entrada y desplazamiento. Solo se activan si el visitante no pidió
// reducir el movimiento (la clase `fx` la pone un script en <head>).
const motionOK = document.documentElement.classList.contains('fx');
const finePointer = window.matchMedia(
  '(hover: hover) and (pointer: fine)',
).matches;

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

/* ---------- Títulos que aparecen palabra por palabra ---------- */
function splitWords(heading) {
  heading.setAttribute(
    'aria-label',
    heading.textContent.replace(/\s+/g, ' ').trim(),
  );
  let index = 0;
  [...heading.childNodes].forEach((node) => {
    if (node.nodeType !== Node.TEXT_NODE) return;
    const fragment = document.createDocumentFragment();
    node.textContent.split(/(\s+)/).forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) {
        fragment.append(' ');
        return;
      }
      const word = document.createElement('span');
      word.className = 'split-word';
      word.setAttribute('aria-hidden', 'true');
      const inner = document.createElement('span');
      inner.textContent = part;
      inner.style.setProperty('--w', index++);
      word.append(inner);
      fragment.append(word);
    });
    node.replaceWith(fragment);
  });
}

/* ---------- Precios que cuentan hacia arriba ---------- */
function prepareCounter(element) {
  const match = element.dataset.count.match(/^(\D*)([\d,]+)(.*)$/);
  if (!match) return null;
  const [, prefix, digits, suffix] = match;
  const target = Number(digits.replace(/,/g, ''));
  const format = (value) =>
    `${prefix}${Math.round(value).toLocaleString('en-US')}${suffix}`;
  element.textContent = format(0);
  return () => {
    const start = performance.now();
    const duration = 1400;
    const tick = (now) => {
      const progress = clamp((now - start) / duration, 0, 1);
      element.textContent = format(target * (1 - (1 - progress) ** 3));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
}

if (motionOK) {
  const onceVisible = (elements, callback, options) => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        callback(entry.target);
        observer.unobserve(entry.target);
      });
    }, options);
    elements.forEach((element) => observer.observe(element));
  };

  const headings = [...document.querySelectorAll('main section:not(.hero) h2')];
  headings.forEach(splitWords);
  onceVisible(headings, (heading) => heading.classList.add('words-in'), {
    rootMargin: '0px 0px -12% 0px',
  });

  const counters = new Map();
  document.querySelectorAll('[data-count]').forEach((element) => {
    const start = prepareCounter(element);
    if (start) counters.set(element, start);
  });
  onceVisible([...counters.keys()], (element) => counters.get(element)(), {
    threshold: 0.6,
  });

  /* ---------- Parallax y progreso ligados al desplazamiento ---------- */
  const hero = document.querySelector('.hero');
  const steps = document.querySelector('.steps');
  const parallax = [...document.querySelectorAll('.brand-media img')];
  parallax.forEach((element) => (element.dataset.parallax = '0.12'));

  let frame = 0;
  function update() {
    frame = 0;
    const viewport = window.innerHeight;
    const scroll = window.scrollY;

    if (scroll < hero.offsetHeight + 200) {
      hero.style.setProperty('--hero-scroll', scroll.toFixed(1));
    }

    parallax.forEach((element) => {
      const box = element.parentElement.getBoundingClientRect();
      if (box.bottom < -100 || box.top > viewport + 100) return;
      const offset = box.top + box.height / 2 - viewport / 2;
      const speed = Number(element.dataset.parallax);
      element.style.setProperty('--py', `${(-offset * speed).toFixed(1)}px`);
    });

    if (steps) {
      const box = steps.getBoundingClientRect();
      const progress = clamp(
        (viewport * 0.85 - box.top) / (box.height + viewport * 0.25),
        0,
        1,
      );
      steps.style.setProperty('--steps-progress', progress.toFixed(3));
    }
  }
  const requestUpdate = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
  update();

  /* ---------- Interacción con el cursor (solo mouse o trackpad) ---------- */
  if (finePointer) {
    const heroMedia = hero.querySelector('.hero-media');
    hero.addEventListener('pointermove', (event) => {
      const box = hero.getBoundingClientRect();
      const x = ((event.clientX - box.left) / box.width) * 2 - 1;
      const y = ((event.clientY - box.top) / box.height) * 2 - 1;
      heroMedia.style.setProperty('--mx', x.toFixed(3));
      heroMedia.style.setProperty('--my', y.toFixed(3));
    });
    hero.addEventListener('pointerleave', () => {
      heroMedia.style.setProperty('--mx', 0);
      heroMedia.style.setProperty('--my', 0);
    });

    document
      .querySelectorAll('.plan, .promo-card, .brochure-card, .blog-featured')
      .forEach((card) => {
        card.classList.add('tilt');
        card.addEventListener('pointermove', (event) => {
          const box = card.getBoundingClientRect();
          const x = (event.clientX - box.left) / box.width;
          const y = (event.clientY - box.top) / box.height;
          card.style.setProperty('--rx', `${((0.5 - y) * 6).toFixed(2)}deg`);
          card.style.setProperty('--ry', `${((x - 0.5) * 8).toFixed(2)}deg`);
          card.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`);
          card.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`);
        });
        card.addEventListener('pointerleave', () => {
          card.style.setProperty('--rx', '0deg');
          card.style.setProperty('--ry', '0deg');
        });
      });
  }
}
