'use strict';

const mobileQuery = window.matchMedia('(max-width: 767px)');
const menuButton = document.querySelector('.menu-toggle');
const sectionNav = document.querySelector('#section-nav');

function setNavOpen(open) {
  sectionNav.classList.toggle('is-collapsed', !open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute(
    'aria-label',
    open ? 'Ocultar navegación' : 'Mostrar navegación',
  );
}

menuButton.addEventListener('click', () => {
  setNavOpen(menuButton.getAttribute('aria-expanded') !== 'true');
});
mobileQuery.addEventListener('change', () => setNavOpen(true));

const dropdowns = [...document.querySelectorAll('.dropdown')].map((root) => ({
  root,
  button: root.querySelector('button'),
  panel: root.querySelector('.dropdown-panel'),
}));

function closeDropdown(dropdown) {
  dropdown.button.setAttribute('aria-expanded', 'false');
  dropdown.panel.hidden = true;
}

dropdowns.forEach((dropdown) => {
  dropdown.button.addEventListener('click', () => {
    const open = dropdown.button.getAttribute('aria-expanded') !== 'true';
    dropdowns.forEach(closeDropdown);
    dropdown.button.setAttribute('aria-expanded', String(open));
    dropdown.panel.hidden = !open;
  });
  dropdown.panel
    .querySelectorAll('a')
    .forEach((link) =>
      link.addEventListener('click', () => closeDropdown(dropdown)),
    );
});

document.addEventListener('click', (event) => {
  dropdowns.forEach((dropdown) => {
    if (!dropdown.root.contains(event.target)) closeDropdown(dropdown);
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  dropdowns.forEach((dropdown) => {
    if (dropdown.button.getAttribute('aria-expanded') === 'true') {
      closeDropdown(dropdown);
      dropdown.button.focus();
    }
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

/* ---------- Botón flotante de contacto ---------- */
const contactFab = document.querySelector('.contact-fab');
const contactToggle = contactFab.querySelector('.contact-fab-toggle');
const contactMenu = contactFab.querySelector('.contact-fab-menu');

function setContactOpen(open) {
  contactFab.classList.toggle('is-open', open);
  contactMenu.inert = !open;
  contactToggle.setAttribute('aria-expanded', String(open));
  contactToggle.setAttribute(
    'aria-label',
    open ? 'Cerrar opciones de contacto' : 'Abrir opciones de contacto',
  );
}

contactToggle.addEventListener('click', () => {
  const open = !contactFab.classList.contains('is-open');
  setContactOpen(open);
  if (open) contactMenu.querySelector('a, button')?.focus();
});

contactMenu.addEventListener('click', (event) => {
  const option = event.target.closest('.contact-fab-option');
  if (!option) return;
  // Las opciones con data-action (p. ej. el futuro chatbot) avisan con un
  // evento: document.addEventListener('contact:chatbot', abrirChatbot)
  if (option.dataset.action) {
    document.dispatchEvent(new CustomEvent(`contact:${option.dataset.action}`));
  }
  setContactOpen(false);
});

document.addEventListener('click', (event) => {
  if (!contactFab.contains(event.target)) setContactOpen(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && contactFab.classList.contains('is-open')) {
    setContactOpen(false);
    contactToggle.focus();
  }
});

/* ---------- Navegación entre secciones ---------- */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const sections = [...document.querySelectorAll('main section[id]')];
const dock = document.querySelector('.section-dock');
const dockNav = dock.querySelector('.dock-nav');
const dockIndicator = dock.querySelector('.dock-indicator');
const navLinks = [
  ...document.querySelectorAll('.section-links a, .dock-links a'),
];

// Las secciones con título reciben la marca amarilla al llegar.
sections.forEach((section) => {
  section.querySelector('h2')?.classList.add('section-title-mark');
  section.tabIndex = -1;
});

// Barra compacta: aparece cuando el encabezado sale de la pantalla.
function setDockVisible(visible) {
  dock.classList.toggle('is-visible', visible);
  dock.toggleAttribute('inert', !visible);
  dock.setAttribute('aria-hidden', String(!visible));
}
new IntersectionObserver(([entry]) => {
  setDockVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0);
}).observe(document.querySelector('.site-header'));

// Barra de progreso de lectura.
let progressFrame = 0;
function updateProgress() {
  progressFrame = 0;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  dock.style.setProperty('--progress', max > 0 ? window.scrollY / max : 0);
}
window.addEventListener(
  'scroll',
  () => {
    if (!progressFrame) progressFrame = requestAnimationFrame(updateProgress);
  },
  { passive: true },
);
updateProgress();

// Sección activa: resalta el enlace en ambos menús y mueve el indicador.
function moveIndicator() {
  const active = dock.querySelector('.dock-links a[aria-current="true"]');
  dockIndicator.style.setProperty('--indicator-opacity', active ? 1 : 0);
  if (!active) return;
  dockIndicator.style.setProperty('--indicator-x', `${active.offsetLeft}px`);
  dockIndicator.style.setProperty(
    '--indicator-width',
    `${active.offsetWidth}px`,
  );
  const target =
    active.offsetLeft - (dockNav.clientWidth - active.offsetWidth) / 2;
  dockNav.scrollTo({
    left: target,
    behavior: reduceMotion.matches ? 'auto' : 'smooth',
  });
}

function setActive(id) {
  navLinks.forEach((link) => {
    const current = link.getAttribute('href') === `#${id}`;
    if (current) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
  moveIndicator();
}

const visibleSections = new Set();
const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) visibleSections.add(entry.target);
      else visibleSections.delete(entry.target);
    });
    const current = sections.find((section) => visibleSections.has(section));
    if (current) setActive(current.id);
  },
  { rootMargin: '-35% 0px -60% 0px' },
);
sections.forEach((section) => spy.observe(section));
window.addEventListener('resize', moveIndicator);

// Al hacer clic en un enlace interno: desplazamiento suave, foco accesible
// y una marca visual cuando la sección termina de llegar.
function markArrival(section) {
  section.classList.remove('is-arrived');
  void section.offsetWidth;
  section.classList.add('is-arrived');
  section.focus({ preventScroll: true });
}

document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.defaultPrevented) return;
  const hash = link.getAttribute('href');
  const target = hash.length > 1 && document.querySelector(hash);
  if (!target) return;
  event.preventDefault();

  const section = target.closest('section') ?? target;
  target.scrollIntoView({
    behavior: reduceMotion.matches ? 'auto' : 'smooth',
    block: 'start',
  });
  history.pushState(null, '', hash);

  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    window.removeEventListener('scrollend', finish);
    markArrival(section);
  };
  window.addEventListener('scrollend', finish, { once: true });
  setTimeout(finish, 1200);
});

// Aparición progresiva del contenido al entrar en pantalla.
if (!reduceMotion.matches && 'IntersectionObserver' in window) {
  const groups = [
    '.about-story, .about-points li',
    '.services-head, .service',
    '.brand-media, .brand-copy',
    '.plans .section-head, .plan',
    '.promo-block > h3, .promo-block > p, .promo-card, .brochure-card',
    '.process h2, .steps li',
    '.blog .section-head, .blog-featured, .blog-list li',
    '.contact-inner > *',
  ];
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  groups.forEach((selector) => {
    const items = [...document.querySelectorAll(selector)];
    const siblings = new Map();
    items.forEach((item) => {
      const order = siblings.get(item.parentElement) ?? 0;
      siblings.set(item.parentElement, order + 1);
      item.style.setProperty('--reveal-delay', `${Math.min(order, 4) * 90}ms`);
      item.classList.add('reveal');
      revealObserver.observe(item);
    });
  });
}
