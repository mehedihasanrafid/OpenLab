# OpenLab

**An interactive learning platform for exploring science, engineering, mathematics, and computing.**

[View the live preview](https://openlab.kmhrafid.workers.dev/)

OpenLab brings small, interactive laboratories together in one browser-based application. It is designed for curious learners to explore ideas through visualizations, examples, and hands-on controls. The project is under active development; the available labs are early versions and several planned modules remain placeholders.

> **Preview note:** Open labs from the homepage. Opening or refreshing a lab URL directly can currently return an error; a Cloudflare routing fix is prepared but not yet deployed. Some homepage status labels are also being updated.

## Explore the labs

| Laboratory | Current features |
| --- | --- |
| Periodic Table | Explore, search, compare, and view element information and trends. |
| Universal Converter | Convert common measurements, temperatures, and digital storage units. |
| Electronics Toolbox | Explore Ohm’s law, voltage dividers, and resistor networks. |
| Solar System | Explore an illustrative orbit view and 2D map with selectable planet facts. |
| Algorithm Studio | Explore interactive visualizations for sorting, searching, graphs, and other topics. |
| Graph Theory | Build a small graph and step through breadth-first and depth-first search. |
| Digital Logic | Toggle logic-gate inputs and explore truth tables. |
| Number Systems | Convert integers between bases and see place values and conversion steps. |
| AI Academy | Browse planned learning tracks and try an introductory vector lesson. |

Physics, Mathematics, Molecular Explorer, PC Hardware, Networking, and Design Studio are planned. The Solar System visual is an illustrative SVG perspective; its sizes, distances, and timing are not a scale model.

## Technology

- React and TypeScript
- Vite and React Router
- Tailwind CSS, CSS Modules, and module-specific CSS
- Lucide icons and lightweight SVG visualizations
- Cloudflare Workers for the current static preview

The application runs in the browser without a custom backend, user accounts, or a database. Theme preferences are stored locally where supported.

## Getting started

You need Node.js and npm. Vite 7 requires Node.js 20.19+ or 22.12+.

```bash
git clone https://github.com/mehedihasanrafid/OpenLab.git
cd OpenLab
npm install
npm run dev
```

Open the local address shown in the terminal. To check and build the project:

```bash
npm run typecheck
npm run build
npm run preview
```

Module-specific checks are located alongside some modules; see their documentation for instructions. Run resource-intensive checks one at a time on lower-memory computers.

## Project structure

```text
src/
├── components/       Shared components
├── modules/          Independent laboratory pages
├── pages/            OpenLab homepage
├── App.tsx           Application routes
└── labs.ts           Homepage catalog
OpenLab-Complete-Vault/  Project notes and module specifications
```

Each lab can develop its own interface and domain logic while retaining a link back to OpenLab. The vault contains planning material and prior archives; its specifications are not a claim that all planned features are implemented.

## Status and next steps

The immediate priorities are to verify the existing labs, update their homepage status labels, fix direct-link routing in the live deployment, and expand the learning content. Scientific models and calculations should be checked against their sources before being relied on.
