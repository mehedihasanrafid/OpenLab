# OpenLab

A frontend-only collection of interactive science, engineering, mathematics, and computing laboratories. OpenLab is a work in progress: several labs offer early interactive features, while others are still planned.

**Live preview:** [Open OpenLab](https://openlab.kmhrafid.workers.dev/)

For now, open labs from the homepage. Direct links to individual labs may not work until the hosting configuration is deployed.

## Run

```sh
npm install
npm run dev
```

Open the address shown by Vite. To check and build (run one after the other on an 8 GB machine):

```sh
npm run typecheck
npm run build
npm run preview
```

## Developing a lab

Each `src/modules/<lab>/index.tsx` is an independent page. Replace that page with the lab implementation and retain a link to `/` so visitors can return to OpenLab. The explicit routes are in `src/App.tsx`; card information is in `src/labs.ts`. Use local styles for module-specific design. The shared placeholder is in `src/components/Placeholder.tsx`.

The `OpenLab-Complete-Vault` folder contains project notes and module specifications. OpenLab has no backend, accounts, or database. Theme preference is stored locally in the browser.

For deployment under a subpath or on static hosting, configure Vite's `base` and server fallback to `index.html` as appropriate for React Router.
