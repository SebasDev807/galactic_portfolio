# Portafolio de Sebas

Portafolio personal de Juan Sebastián Astudillo Ordoñez, desarrollador web y estudiante de ingeniería informática con rumbo a la astrocomputación. Es un sitio estático ambientado en el espacio, de la portada a un pie de página en la superficie de la Luna.

## Secciones

- **Inicio:** presentación con un astronauta entre planetas.
- **Sobre mí:** perfil y trayectoria.
- **Habilidades:** tecnologías como un sistema planetario, con TypeScript en el centro.
- **Proyectos:** tarjetas con demo, repositorio y descargas.
- **Contacto:** canales de contacto y formulario.

> **Pendiente:** el formulario aún no envía mensajes; falta conectar un servicio de correo.

## Tecnologías

- [Astro](https://astro.build) para la estructura y el renderizado estático
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS 4](https://tailwindcss.com), con los tokens de diseño en `src/styles/tokens.css`
- [Astro Icon](https://www.astroicon.dev) con los iconos de Simple Icons
- [React](https://react.dev), configurado para componentes interactivos; todavía no se usa ninguno

## Puesta en marcha

Requiere Node.js 22.23.4 o posterior y [pnpm](https://pnpm.io).

```sh
pnpm install
pnpm dev
```

El sitio queda disponible en `http://localhost:4321`.

| Comando | Acción |
| :-- | :-- |
| `pnpm dev` | Inicia el servidor de desarrollo |
| `pnpm astro check` | Comprueba los tipos |
| `pnpm build` | Genera el sitio en `dist/` |
| `pnpm preview` | Muestra en local el sitio generado |

## Estructura

```text
src/
├── assets/          Imágenes, agrupadas por tema
├── components/
│   ├── sections/    Secciones de la página y sus piezas
│   └── ui/          Componentes reutilizables
├── content/         Proyectos en Markdown (blog y testimonios, aún vacíos)
├── data/            Navegación, contacto, habilidades y datos del sitio
├── layouts/         Layout común, con el menú y el pie de página
├── pages/           Rutas
├── styles/          Estilos globales, tokens y utilidades
└── content.config.ts
public/
├── downloads/       Ejecutables que se ofrecen en Proyectos
└── fonts/           Inter y Plus Jakarta Sans
```

Las convenciones de código y diseño están en [CLAUDE.md](CLAUDE.md).

## Editar el contenido

| Qué | Dónde |
| :-- | :-- |
| Proyectos | `src/content/projects/` |
| Canales de contacto | `src/data/contact.ts` |
| Enlaces del menú | `src/data/navigation.ts` |
| Tecnologías | `src/data/skills.ts` |
| Título y descripción del sitio | `src/data/site.ts` |

### Añadir un proyecto

Guarda la captura en `src/assets/projects/` y crea un archivo en `src/content/projects/`:

```md
---
title: Mi proyecto
description: Qué hace y para quién.
publishDate: 2026-12-26
tags: [TypeScript, Astro]
cover: ../../assets/projects/mi-proyecto.webp
coverAlt: Descripción de la captura
url: https://ejemplo.com
repository: https://github.com/usuario/mi-proyecto
downloads:
  - file: /downloads/mi-proyecto.exe
    platform: Windows
    size: 20 MB
---
```

`url`, `repository` y `downloads` son opcionales: solo aparecen los botones de los que se indiquen. `platform` admite `Windows` y `Linux`. Los proyectos se ordenan del más reciente al más antiguo.

## Solución de problemas

Si tras cambiar `src/content.config.ts` faltan datos o aparece el error `ImageMissingAlt`, la caché de contenido está desactualizada. Detén el servidor y ejecuta:

```sh
pnpm astro dev --force
```

## Créditos

Las fuentes Inter y Plus Jakarta Sans se distribuyen con la licencia SIL Open Font License, incluida en sus carpetas.
