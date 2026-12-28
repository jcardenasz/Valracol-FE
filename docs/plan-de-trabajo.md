# Plan de trabajo

Estado: vigente · Revisado: 2026-12-28

Cada tarea dice qué, por qué y «termina cuando» (criterios de aceptación que se pueden comprobar), en
unas 15 líneas. Lo que pasó va al historial, no aquí. Al terminar, la tarea queda en una línea:
`- [x] T1. Título (2026-12-28)`.

## Decisiones pendientes

Lo que espera una decisión de una persona, una línea cada una.

- Fotos reales y datos marcados [por confirmar] en el diseño.
- Número de WhatsApp de Valracol.
- Clave de Web3Forms para el formulario por correo.

## Tareas

### [ ] T1. Versión de prueba en valracol.com

- Qué: el inicio y la página de familia (válvula de compuerta) del diseño aprobado (canvas «Valracol rediseño»),
  en Astro, publicados en Cloudflare Pages en valracol.com y ocultos de buscadores.
- Por qué: revisar el diseño real, en celular y escritorio, antes de tener fotos y datos finales.
- Termina cuando:
  - `npm ci` y `npm run build` terminan sin errores; `npm audit --omit=dev` sin vulnerabilidades altas ni críticas.
  - El inicio tiene menú (Productos, Servicios, Nosotros, Contacto) en franja azul con pestaña roja al pasar el cursor,
    hoja de pedido, qué suministramos, catálogo con pestañas, generadores, nosotros, cotizar y pie, con Hanken Grotesk.
  - La hoja de pedido agrega y quita ítems de cualquier línea y arma el mensaje de WhatsApp con la lista.
  - Botón de modo claro y oscuro; sin elección, sigue al sistema.
  - A 390 px de ancho no hay desplazamiento horizontal, el menú se recoge en «Menú» y el catálogo se ve en tarjetas.
  - `lang="es"`, título, descripción y `<meta name="robots" content="noindex">`.
  - https://valracol.com abre la versión nueva.
