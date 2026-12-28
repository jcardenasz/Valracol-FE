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
- T3: páginas del sitio, campos de la ficha de producto y fuente de los datos del catálogo.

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

### [ ] T2. Ajustes de la prueba: pie, hover, portada con foto y Nosotros

- Qué: correcciones que pidió el usuario al ver la prueba publicada.
- Por qué: el pie se ve pobre, varios botones no reaccionan al cursor y la portada no tiene imagen.
- Termina cuando:
  - El pie está rediseñado: logo y lema, columnas de productos, enlaces y contacto, y franja final con
    «© 2026 Valracol S.A.S. BIC».
  - El botón WhatsApp del menú se vuelve verde (#1F7A45, texto blanco) al pasar el cursor, y el botón
    flotante responde (se eleva y aclara).
  - Todo botón y enlace con forma de botón cambia al pasar el cursor y al tener foco.
  - La portada («Suministro industrial…») lleva una foto de fondo con capa azul y texto legible (4.5:1).
  - Ya no aparece «conoce el campo»: la sección Nosotros tiene otro título y sin esa frase.
  - El ícono del botón de tema cambia entre luna y sol según el modo.
  - Build, pruebas y `npm audit --omit=dev` sin altas ni críticas; sin desborde horizontal a 390 px.

### [ ] T3. Sitio de varias páginas y página de detalle por producto

- Qué: pasar del inicio con secciones a páginas propias (Productos, Servicios, Nosotros, Contacto) y una
  página de detalle por producto, generada desde un archivo de datos del catálogo.
- Por qué: lo pidió el usuario; además cada página puede posicionarse sola en buscadores.
- Termina cuando: se definan con el usuario las páginas, los campos de la ficha de producto y de dónde
  salen los datos (pendiente; ver «Decisiones pendientes»).
