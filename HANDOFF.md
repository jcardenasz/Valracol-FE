# Relevo

Estado: vigente · Revisado: 2026-12-28

Se reescribe al cerrar cada sesión, hasta 60 líneas. Los relevos anteriores están en git:
`git log -p -- HANDOFF.md`.

## Estado

Rediseño en Astro fusionado en `main` y publicado como prueba (`noindex`) en valracol.com. Sigue T3.

## Qué está desplegado

`main` en Cloudflare Pages, proyecto `valracol`, conectado a GitHub: https://valracol.com y www, más
https://valracol.pages.dev. Es una prueba: `noindex` en las páginas y `X-Robots-Tag` en `public/_headers`.
Volver atrás: en Cloudflare, Deployments → la versión anterior → Rollback.

## Lo primero

1. T3. Definir con el usuario las páginas, la ficha de producto y la fuente del catálogo; luego el plan.

## Ramas

- `main`: el sitio nuevo (PR #2 fusionado).
- `rediseno`: ya fusionada; se puede borrar.
- `cierre-2026-12-28`: este relevo y el plan al día, pendiente de fusionar.

## Avisos

- Cloudflare construye `main` solo: `npm run build`, salida `dist`. Confirmar que el proyecto tenga
  `NODE_VERSION=24` (Astro 7 pide Node 22.23 o más).
- WhatsApp sin número (`https://wa.me/`), con `shortcut:` en `src/lib/whatsapp.js`.
- El formulario termina en WhatsApp hasta tener clave de Web3Forms.
- `npm audit` limpio gracias a `overrides` en `package.json`; revisarlos al actualizar Astro.
- Este repo empuja con la cuenta de gh activa (`credential.helper` local); la identidad de commits es
  `jcardenasz <jcardenasz@unal.edu.co>`, configurada solo en este repo.
