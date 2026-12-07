# Calibration Identifiability and Source-Separability–Driven Sensor Placement: concept defense deck

Slide deck for the concept proposal defense of BSCS 3B, Group 5 (CC 208), Concept 3: testing whether
Metro Iloilo's low-cost PM2.5 sensors can be calibrated, and naming the one new station that lets the
network tell pollution sources apart. Built as a web app so the maps and diagrams animate step by step.

Companion repo: **airshed-pm25-demo**, the placement sandbox shown on slide 10.

## Run it

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:5178
npm run build      # type-check and build to dist/
npm run preview    # serve the production build
```

## Presenting

| Key | Action |
| --- | --- |
| Space, Right arrow | Next step |
| Left arrow | Back |
| G | Slide navigator, including hidden Q&A slides A1 to A5 |
| F | Fullscreen |

A ready-made PDF backup is in [docs/deck-backup.pdf](docs/deck-backup.pdf).
To make a new one, open `/?static=1&print=all` in Chrome, print to PDF with margins set to None and
background graphics on. Animations turn off in that view and when the system asks for reduced motion.

## Project layout

```
src/
  App.tsx                  stage scaling, navigation, slide transitions, print view
  tokens.ts                slide list, click-step counts, motion easing
  styles.css               design tokens and animation keyframes (--accent, --accent-2, --alert)
  slides/                  one file per slide, plus AppendixSlides.tsx for Q&A
  components/              SlideFrame, MotionPrimitives, AirshedMap (cover), GeoBase (boundary layer)
  geo/iloiloGeo.ts         generated map geometry, do not edit by hand
data/phmaps/               source boundary GeoJSON
scripts/build_geo.py       rebuilds src/geo/iloiloGeo.ts from data/phmaps
public/media/              screenshots of the demo used on slide 10
docs/deck-backup.pdf       static PDF of the whole deck
```

## Maps

The cover and slide 07 draw real PSGC boundaries. To rebuild the geometry (Python 3, no packages needed):

```bash
python3 -I scripts/build_geo.py
```

It converts `data/phmaps/*.json` to `src/geo/iloiloGeo.ts`, in kilometres about Plaza Libertad
(equirectangular). The "+1 station" is the San Isidro (La Paz) barangay centroid, where the coal plant
and the port fall in different 8-sector wind wedges; the script prints the other candidates.

Positions to verify before the defense: the bulk port (nearest Lapuz waterfront point) and the EMB La Paz
station (placed about 0.8 km from the plant, per the proposal) are approximate.

## Data and licences

- Boundaries: NAMRIA and PSA via OCHA COD-AB, licensed CC BY-IGO, packaged by
  [faeldon/philippines-json-maps](https://github.com/faeldon/philippines-json-maps) (MIT).
- Coal plant, University of San Agustin and Leganes positions: OpenStreetMap contributors (ODbL), via Nominatim.
- Fonts: IBM Plex Sans, Space Grotesk and JetBrains Mono via Fontsource (SIL Open Font License).
- Every figure on the slides is cited; the full list is on slide 11.

Stack: Vite 6, React 18, TypeScript, framer-motion.
