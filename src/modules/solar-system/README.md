# Solar System Explorer

Open `/labs/solar-system`. The existing route imports a small React entry point which loads the explorer on first use. The module uses the project's existing dependencies.

The orbit view projects three-dimensional positions through a perspective camera, sorts the bodies by depth and draws them as shaded images in SVG. The 2D map looks straight down on the same orbits. Both views work without WebGL. The camera can orbit, tilt and zoom, while the body portraits keep a fixed orientation.

Orbit radii, image sizes, initial phases and orbital periods in `model.ts` are authored display parameters. The clock measures animation seconds. The eight orbits are circular and coplanar. Use this model to explore Solar System order and viewpoints. It does not predict alignments or represent a particular date.

Facts in `model.ts` paraphrase the individual [NASA Science](https://science.nasa.gov/) Facts pages for the Sun and eight planets, reviewed November 27, 2026. Each inspector links to its body's source. When changing a fact, check its value, units and wording against that page. The nine local WebP illustrations are original procedural artwork with stylized shading and surface markings.

Run `node src/modules/solar-system/model.test.mjs` from the project root with Node 24 to check the orbital positions, projection, clock and catalog. The renderer limits updates to 24 per second while playing and suspends playback updates in hidden tabs. Frame rate and memory use depend on the browser and device.

