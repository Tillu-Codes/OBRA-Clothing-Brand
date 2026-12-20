# OBRA — Considered clothing

A responsive fashion storefront built with React, Vite, TypeScript, Framer Motion and Three.js. The project includes six local GLB product models, cropped product photography, an editorial lookbook and the source needed to build the static site.

## Run locally

1. Install Node.js 20 or newer and pnpm 10.18.0.
2. Install the locked dependencies with `pnpm install --frozen-lockfile`.
3. Start the development server with `pnpm dev:static` and open the address printed by Vite.
4. Check types with `pnpm check` or create a static production build with `pnpm build:static`.

The production files are written to `dist/public/`. The website itself uses local image and model assets from `client/public/assets/`; it does not require a database, API key, or managed storage account. Google Fonts are requested at runtime, with local system-font fallbacks.

## Storefront interactions

Product cards open a 3D product view. Move the pointer or touch the 3D stage to turn a model. The bag drawer supports adding, viewing and removing items. The email form displays a local confirmation state. Checkout and email delivery are visual prototypes and are not connected to commerce or a mailing-list service.

## Project files

- `client/src/pages/HomeStorefront.tsx` — page sections and interactions.
- `client/src/content/catalog.ts` — products and image paths.
- `client/src/components/three/ProductScene.tsx` — Three.js GLB viewer.
- `client/src/obra.css` — brand styles and responsive layouts.
- `client/public/assets/images/` — local product, craft and lookbook images.
- `client/public/assets/models/` — six GLB product models.
- `package.json` and `pnpm-lock.yaml` — dependencies and build scripts.
