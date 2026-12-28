# Relevo

Estado: vigente · Revisado: 2026-12-28

Se reescribe al cerrar cada sesión, hasta 60 líneas. Los relevos anteriores están en git:
`git log -p -- HANDOFF.md`.

## Estado

Sitio en Astro construido en `rediseno` (inicio y compuerta); falta revisarlo en navegador y desplegarlo (T1).

## Qué está desplegado

Rama `rediseno` (prueba, `noindex`) en Cloudflare Pages, proyecto `valracol`: https://valracol.pages.dev, subida directa
con `npx wrangler pages deploy <carpeta> --project-name valracol --branch main`. Falta conectar valracol.com en Custom domains.
Para retirarla: quitar el dominio o borrar el proyecto en Cloudflare.

## Lo primero

1. T1. Versión de prueba en valracol.com.

## Ramas

- `rediseno`: la versión nueva en Astro (T1), sin publicar ni fusionar.

## Avisos

El diseño aprobado está en el canvas del proyecto; `main` conserva el sitio anterior.
