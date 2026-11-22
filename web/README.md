# Interactive design page

> Status: in progress, published and public:
> https://claude.ai/artifact/KnhqWUpw4JX9Yk9QDS5yEE

A single self-contained HTML page. No build step at runtime, no external dependencies
except three.js from a CDN.

## What it does

- **Clickable side view** with a canvas flow animation over it: air, propane injection,
  ignition, exhaust. Stage buttons highlight each region.
- **Light-off sequence.** The "Afterburner lit" toggle plays the real sequence — fuel
  released, mixture front travels downstream, ignites when it reaches the flameholder.
  Timing is driven by particle positions, not a timer, so it scales with the speed slider.
- **3D viewer**, one model per part, with cutaway and flow particles. The fan carrier is
  the real CAD mesh exported from `cad/`.
- **Dimensioned drawing** to scale, plus a detail drawing per part.

## Files

| File | Role |
|---|---|
| `template.html` | Shell: markup, CSS, script slots |
| `parts.js` | three.js geometry for every part, plus 3D flow particles |
| `carrier_mesh.js` | Quantised CAD mesh of the carrier, generated from `cad/` |
| `dims.js` | Dimension data and the to-scale assembly drawing |
| `detail.js` | Per-part detail drawings |
| `app.js` | Part selection, 3D viewer, info panel |
| `flow.js` | 2D flow animation and the light-off state machine |
| `build.py` | Inlines everything into `index.html` |
| `index.html` | Generated — do not edit by hand |

## Building

```bash
python3 build.py     # template.html + the js files -> index.html
```

Edit the sources, never `index.html`.

## Regenerating the carrier mesh

After changing the CAD:

```bash
cd ../cad && python3 model.py && python3 export_mesh.py
cp carrier_mesh.js ../web/ && cd ../web && python3 build.py
```

## Conventions

- 3D scene: **1 unit = 10 mm**, X along the duct axis, origin at the carrier front face.
- Drawings: viewBox 980 wide, all dimensions in mm, datum at the carrier front face.
- Shared state lives on `window.AB` (`lit`, `fuel`, `phase`, `rate`, `playing`) so the 2D
  and 3D views follow one light-off sequence.
