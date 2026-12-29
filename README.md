# iHamboxTeam — Portafolio

Portafolio personal de **iHamboxTeam** (Minecraft & Roblox modder / 3D artist).

- **Stack:** Next.js (App Router) + Bootstrap 5 + TypeScript
- **3D:** `model-viewer` para visualizar modelos `.glb` desde `public/models/`
- **SEO:** metadata + Open Graph/Twitter + `robots.ts` + `sitemap.ts` + `manifest.ts`
- **Deploy:** listo para Vercel

## Desarrollo

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run start
```

## Estructura

```text
.
├── public/
│   ├── favicon.svg
│   └── models/
│       ├── model_1.glb
│       └── model_2.glb
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── manifest.ts
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── layout/
│   │   └── sections/
│   ├── data/
│   ├── hooks/
│   ├── lib/
│   └── types/
├── next.config.ts
├── package.json
└── vercel.json
```

## Deploy en Vercel

1. Importa el repositorio `iham-port` en Vercel.
2. Framework detectado: **Next.js** (sin configuración extra).
3. Deploy.

> Si cambias el dominio, actualiza `siteUrl` en `src/app/layout.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts` y `src/data/profile.ts`.
