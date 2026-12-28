# 0002. Astro estático en vez de Next.js

Estado: vigente · Fecha: 2026-12-28 · Quién: el agente propuso, el usuario aceptó

## Qué se decidió

El sitio se reescribe en Astro, generado como páginas estáticas, con CSS propio y variables para el modo claro y oscuro.
La interactividad (hoja de pedido, pestañas, menú, tema) es JavaScript pequeño en la página, sin framework.

## Por qué

Es un sitio informativo: Astro entrega HTML sin JavaScript por defecto, carga más rápido y se aloja gratis como estático.
El Next.js anterior tenía 14 vulnerabilidades, dependencias sin uso y un import que falla en Linux.

## Alternativa descartada

Mantener Next.js: más peso y mantenimiento para un sitio sin funciones de servidor.

## Cuándo revisarla

Si el sitio necesita un catálogo administrable o cuentas de clientes.
