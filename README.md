# OpenLab

A frontend-only starting point for independent interactive laboratories. The landing page, search, category filters, theme selection and navigation work now. Each laboratory is a clearly marked placeholder.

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

The original fast-start vault was not found in the accessible workspace. The 15 lab names in this starter are a provisional selection from the referenced conversation; reconcile `src/labs.ts`, routes and folders with the vault when available. No lab functionality, backend, accounts or database is included. Theme preference is stored locally in the browser.

For deployment under a subpath or on static hosting, configure Vite's `base` and server fallback to `index.html` as appropriate for React Router.
