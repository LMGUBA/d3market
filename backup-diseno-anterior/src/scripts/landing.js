'use strict';
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
function closeMenu() {
  navigation.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Abrir menú');
}
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  navigation.classList.toggle('is-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
});
navigation
  .querySelectorAll('a')
  .forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (event) => {
  if (
    event.key === 'Escape' &&
    menuButton.getAttribute('aria-expanded') === 'true'
  ) {
    closeMenu();
    menuButton.focus();
  }
});
document.addEventListener('click', (event) => {
  if (!event.target.closest('.navbar')) closeMenu();
});
window.matchMedia('(min-width: 851px)').addEventListener('change', closeMenu);

const services = {
  web: {
    title: 'Una web a la altura de tu negocio.',
    description:
      'Presenta tus servicios con una página web empresarial o lleva tus productos a una tienda virtual. Diseñamos tu presencia digital según lo que tu empresa necesita.',
    tags: ['Web empresarial', 'Tienda virtual', 'Aula virtual'],
    image: '/assets/web-showcase.png',
    alt: 'Ejemplo de diseño web adaptable publicado por D3 Market Soluciones',
    label: 'Pensada para cada pantalla',
    interest: 'Páginas web',
  },
  social: {
    title: 'Tu marca también tiene una conversación.',
    description:
      'Da a conocer tu negocio con contenido para redes sociales. Conversemos sobre el plan y las piezas que necesitas para comunicar tus servicios a tu comunidad.',
    tags: [
      'Contenido para redes',
      'Planes personalizados',
      'Diseño de publicaciones',
    ],
    image: '/assets/social-showcase.png',
    alt: 'Mockup original de D3 Market Soluciones con páginas de negocios en redes sociales',
    label: 'Contenido con identidad propia',
    interest: 'Redes sociales',
  },
  design: {
    title: 'Haz que tu empresa se vea como es.',
    description:
      'Presenta tu negocio con brochures, catálogos y materiales gráficos. Damos forma a las piezas que cuentan quién eres y qué ofreces.',
    tags: ['Brochures', 'Catálogos', 'Material corporativo'],
    image: '/assets/brochure-showcase.jpg',
    alt: 'Pieza de D3 Market Soluciones con brochures y hojas membretadas empresariales',
    label: 'Tu marca, en cada detalle',
    interest: 'Diseño gráfico',
  },
  video: {
    title: 'Dale movimiento a lo que quieres contar.',
    description:
      'Videos corporativos y contenido audiovisual para presentar tu empresa, tus servicios y tus ideas. Definamos juntos qué historia necesita contar tu marca.',
    tags: [
      'Video corporativo',
      'Creación de contenido',
      'Contenido para redes',
    ],
    image: '/assets/audiovisual-showcase.png',
    alt: 'Fotografía corporativa de dos personas con gráficos digitales, publicada por D3 Market Soluciones',
    label: 'Historias para tu negocio',
    interest: 'Contenido audiovisual',
  },
};
const tabs = [...document.querySelectorAll('.service-tab')];
const servicePanel = document.querySelector('#service-panel');
function activateService(tab) {
  const service = services[tab.dataset.service];
  tabs.forEach((item) => {
    const selected = item === tab;
    item.classList.toggle('active', selected);
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
  });
  servicePanel.setAttribute('aria-labelledby', tab.id);
  document.querySelector('#service-title').textContent = service.title;
  document.querySelector('#service-description').textContent =
    service.description;
  const image = document.querySelector('#service-image');
  image.src = service.image;
  image.alt = service.alt;
  document.querySelector('#service-art-label').textContent = service.label;
  document.querySelector('#service-tags').replaceChildren(
    ...service.tags.map((text) => {
      const tag = document.createElement('li');
      tag.textContent = text;
      return tag;
    }),
  );
  const link = document.querySelector('#service-link');
  link.dataset.interest = service.interest;
  link.setAttribute(
    'aria-label',
    `Consultar por ${service.interest.toLowerCase()}`,
  );
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activateService(tab));
  tab.addEventListener('keydown', (event) => {
    let next;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight')
      next = (index + 1) % tabs.length;
    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft')
      next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next !== undefined) {
      event.preventDefault();
      activateService(tabs[next]);
      tabs[next].focus();
    }
  });
});
const interest = document.querySelector('#interest');
document.querySelectorAll('[data-interest]').forEach((link) => {
  link.addEventListener('click', () => {
    interest.value = link.dataset.interest;
    document.querySelector('#form-status').replaceChildren();
  });
});
const form = document.querySelector('#project-form');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const name = form.elements.name.value.trim();
  if (!name) {
    form.elements.name.setCustomValidity('Escribe tu nombre para continuar.');
    form.elements.name.reportValidity();
    return;
  }
  const company = form.elements.company.value.trim();
  const details = form.elements.message.value.trim();
  const text = `Hola D3 Market Soluciones, soy ${name}${company ? ` de ${company}` : ''}.\nMe interesa: ${interest.value}.${details ? `\nMi proyecto: ${details}` : ''}\n¿Podemos conversar sobre una cotización?`;
  const url = `https://wa.me/51940013168?text=${encodeURIComponent(text)}`;
  const status = document.querySelector('#form-status');
  const fallback = document.createElement('a');
  fallback.href = url;
  fallback.target = '_blank';
  fallback.rel = 'noopener noreferrer';
  fallback.textContent = 'Abrir mi consulta en WhatsApp';
  status.replaceChildren(
    document.createTextNode('Tu consulta está lista. '),
    fallback,
  );
  window.open(url, '_blank', 'noopener,noreferrer');
});
form.elements.name.addEventListener('input', () =>
  form.elements.name.setCustomValidity(''),
);
document.querySelector('#year').textContent = new Date().getFullYear();
