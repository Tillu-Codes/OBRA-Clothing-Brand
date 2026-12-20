# OBRA storefront plan

## Product and implementation

Rebuild the missing OBRA clothing storefront from the surviving project assets, then provide a ZIP of the runnable project. Keep the existing Vite/React static setup. Use React for the page and state, Three.js with React Three Fiber for real GLB product previews, and local image/model files under `client/public/assets/`. Do not depend on the managed `/manus-storage/` URLs, so the archive runs independently after install.

The page includes a compact navigation bar, interactive 3D hero, featured product grid, lookbook strip, craft story, email sign-up, bag drawer, product quick view, and footer. Product add-to-bag and sign-up interactions are client-side demonstrations; no payment or mailing-list backend is configured.

## Project structure

- `client/src/pages/Home.tsx`: storefront assembly and client-side interactions.
- `client/src/content/catalog.ts`: product and editorial image data.
- `client/src/components/three/ProductScene.tsx`: GLB loading and pointer-responsive 3D model scene.
- `client/src/index.css`: brand system and responsive page styles.
- `client/public/assets/images/`: cropped product and lookbook photography from the retained image sheets.
- `client/public/assets/models/`: the six retained GLB product models.
- `client/public/manus-routes.json`: website route manifest.

## Design direction

- **Design movement:** restrained contemporary fashion editorial with tactile material photography.
- **Core principles:** generous negative space, useful product detail, precise typography, quiet motion.
- **Color philosophy:** warm paper and limestone neutrals balance ink black and the rust-red coat; colors should feel like natural dye and studio materials.
- **Layout paradigm:** asymmetrical editorial composition with a full-bleed image-led 3D hero, then a precise product rail and staggered story panels.
- **Signature elements:** seam-slit OBRA wordmark, fine rules and tiny garment-spec labels, a soft clay-toned 3D stage.
- **Interaction philosophy:** purposeful gestures—rotate the garment by pointer or touch, inspect a product, add it to the bag, and see a calm confirmation.
- **Animation:** short opacity/translate reveals; gentle 3D inertia; no looping text marquees or excessive movement; honor reduced motion.
- **Typography system:** Archivo for navigation and specs, paired with a high-contrast editorial serif for statements.
- **Brand essence:** considered wardrobe pieces shaped by material and craft; precise, tactile, assured.
- **Brand voice:** concise product language; examples: “Made to keep its shape.” and “A softer kind of structure.”
- **Wordmark and color:** heavy custom-spaced OBRA lettering with a small seam cut across the O; signature color is kiln rust.

## Required outcomes

- “Create a 3d interactive premium website for a Clothing brand which grabs the attention of people”
- “The website must definitely be mobile responsive and responsive design”
- Project rules: “Be perfect”; “The UI must look 3d inreactive”; “The design must be mobile responsive”; “Make no mistakes”; “Must not look like AI made”.
- Latest delivery request: “give me a downloadable zip file containing all the project files”.
