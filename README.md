# D3 Market Soluciones · Astro

Landing page de una sola página en Astro, adaptada de https://d3marketsoluciones.com. El diseño sigue los archivos de Pencil «D3 Market · Landing renovada» (escritorio, 1440 px) y «D3 Market · Móvil» (390 px); la versión tablet (768–1099 px) es una adaptación intermedia entre ambos.

## Desarrollo

```sh
npm install
npm run dev
```

Abre http://127.0.0.1:5173/. Los cambios en `src/` y `public/` se reflejan automáticamente en el navegador. Las dependencias ya están instaladas en este proyecto. Requiere Node.js 22.12 o superior.

## Archivos para editar

- `src/pages/index.astro`: orden de las secciones.
- `src/components/`: Hero, About, Services, Brand, Plans, Process, Blog, Contact, encabezado y pie de página.
- `src/data/site.js`: teléfono, correo, enlaces de navegación, directorio de servicios y ayudante de enlaces de WhatsApp.
- `src/layouts/SiteLayout.astro`: estructura global, metadatos y navegación.
- `src/styles/global.css`: estilos, colores y adaptación a móviles.
- `src/scripts/landing.js`: menú móvil, menús desplegables, barra fija de secciones (sección activa y progreso), desplazamiento suave con marca de llegada y aparición progresiva del contenido.
- `src/scripts/effects.js`: efectos de entrada y desplazamiento (títulos palabra por palabra, contador de precios, parallax, línea de progreso del proceso, inclinación 3D de tarjetas). Se desactivan si el visitante tiene activado «reducir movimiento».
- `src/components/ContactMenu.astro`: botón flotante de contacto (correo, asistente virtual, llamada y WhatsApp). Las opciones se editan en `contactChannels` de `src/data/site.js`.
- `src/components/ChatBot.astro` y `src/scripts/chatbot.js`: asistente virtual conectado al webhook de n8n (`chatbotWebhook` en `src/data/site.js`). Envía `{ action: 'sendMessage', sessionId, chatInput }` y muestra el campo `output` de la respuesta. Si el webhook falla, ofrece continuar por WhatsApp.
- `src/components/SectionDock.astro`: barra compacta que aparece al bajar; sus enlaces se editan en `dockLinks` de `src/data/site.js`.
- `public/assets/`: imágenes, icono y tipografía local.
- `astro.config.mjs`: configuración del servidor y compilación estática.

Los precios y promociones se editan en `src/components/Plans.astro`. Los botones de consulta abren WhatsApp con un mensaje preparado; el visitante decide cuándo enviarlo. Los precios vienen del sitio original y su disponibilidad debe confirmarse.

El diseño anterior quedó respaldado en `backup-diseno-anterior/`.

## Compilar

```sh
npm run build
npm run preview
```

Astro genera el sitio estático en `dist/`. Esa carpeta es salida de compilación: edita los archivos en `src/`.

```sh
npm run check
```

Comprueba la sintaxis del script y compila el sitio.
