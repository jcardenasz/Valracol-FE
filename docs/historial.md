# Historial

Estado: vigente

Una entrada por día de cierre, al final del archivo, hasta 10 viñetas. Cada viñeta dice qué pasó y
dónde está el detalle: commit, decisión o runbook. Las entradas viejas no se reescriben.

## 2026-12-28 — Rediseño y prueba publicada

- **Proceso.** Estructura base de documentos y ciclo AI-DLC (decisión 0001).
- **Decisión.** Astro estático (0002); Cloudflare Pages, sin correo propio y cotización por WhatsApp (0003).
- **Código.** Next.js reemplazado por Astro: inicio y página de compuerta del diseño aprobado, modo claro y oscuro, versión de celular; mensaje de WhatsApp con pruebas (`test/whatsapp.test.js`).
- **Código.** T2: pie en columnas, hover y foco en todos los botones, portada con foto de Pexels (`public/img/portada.jpg`, origen en su commit) y Nosotros sin «conoce el campo».
- **Despliegue.** Prueba con `noindex` en valracol.com y www (Cloudflare Pages, proyecto `valracol`), conectado a GitHub: cada push a `main` publica.
- **Git.** PR #2 (`rediseno` → `main`) fusionado; commits con la identidad personal jcardenasz.
