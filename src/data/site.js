export const phone = '51940013168';
export const phoneLabel = '+51 940 013 168';
export const email = 'ventas@d3marketsoluciones.com';
export const contactChannels = [
  {
    id: 'correo',
    label: 'Correo',
    detail: email,
    icon: 'mail',
    href: `mailto:${email}?subject=${encodeURIComponent('Consulta desde la web')}`,
  },
  {
    id: 'chatbot',
    label: 'Asistente virtual',
    detail: 'Chatea con nosotros',
    icon: 'bot',
    action: 'chatbot',
  },
  {
    id: 'llamada',
    label: 'Llamar',
    detail: phoneLabel,
    icon: 'phone',
    href: `tel:+${phone}`,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    detail: 'Respuesta rápida',
    icon: 'whatsapp',
    external: true,
    href: `https://wa.me/${phone}?text=${encodeURIComponent('Hola D3 Market, quiero consultar sobre un proyecto para mi negocio.')}`,
  },
];

// Webhook de n8n del asistente virtual. Recibe { action, sessionId, chatInput }
// y responde { output }.
export const chatbotWebhook =
  'https://primary-production-95470.up.railway.app/webhook/54ea2f1f-00f8-49bf-bb5a-32711e5a474a';

export const blogUrl = 'https://d3marketsoluciones.com/blog/';

export function whatsapp(topic) {
  const text = topic
    ? `Hola D3 Market, quiero información sobre: ${topic}.`
    : 'Hola D3 Market, quiero consultar sobre un proyecto para mi negocio.';
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

export const sectionLinks = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#contacto', label: 'Contacto' },
  { href: '#blog', label: 'Blog' },
];

// Barra fija de secciones: sigue el orden en que aparecen en la página.
export const dockLinks = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#planes', label: 'Planes' },
  { href: '#proceso', label: 'Proceso' },
  { href: '#blog', label: 'Blog' },
  { href: '#contacto', label: 'Contacto' },
];

export const promoLinks = [
  { href: '#planes', label: 'Planes web' },
  { href: '#promociones-web', label: 'Promociones de páginas web' },
  { href: '#promociones-brochure', label: 'Promociones de brochures' },
];

export const directory = [
  {
    title: 'Páginas web',
    items: [
      'Web estándar',
      'Web empresarial',
      'Web corporativa',
      'Tienda virtual',
      'Aula virtual',
    ],
  },
  {
    title: 'Redes sociales',
    items: [
      'Plan inicial',
      'Plan estándar',
      'Plan empresarial',
      'Plan personalizado',
    ],
  },
  {
    title: 'Diseño y audiovisual',
    items: [
      'Brochures y catálogos',
      'Videos corporativos',
      'Creación de contenido',
      'Contenido para redes',
    ],
  },
];
