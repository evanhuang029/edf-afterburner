# CAD — printed fan carrier

> Status: in progress. Modelled and rendered; **never printed or test-fitted.**

A single printed part that holds the Flycolor 64 mm EDF and presents a 3 in spigot to the
silicone coupler. It replaces what would otherwise be a short length of steel tube.

| File | What it is |
|---|---|
| `edf_carrier.scad` | Parametric source. Edit this, export from OpenSCAD. |
| `edf_carrier.stl` | Ready to slice. Generated from `model.py`. |
| `fit_gauge.stl` | 14 mm test ring — **print this first.** |
| `model.py` | Builds both STLs with trimesh + manifold3d |
| `params.json` | The parameter set both outputs were built from |
| `export_mesh.py` | Quantises the mesh into `web/carrier_mesh.js` for the 3D viewer |

## How it holds the fan

- The bellmouth butts against the carrier front face. That takes **all the thrust**, in
  pure compression against a flat annulus.
- The two mounting lugs ride in through-slots, which take the **motor torque**.
- Two M3 set screws at 45° and 225° stop it backing out during handling.
- The wire boss rides in a third, wider slot at 90°.

Nothing threads into the lug holes, so their orientation does not matter — which is useful,
because it could not be determined from the supplier drawing or photos.

## Key dimensions

| Feature | Value |
|---|---|
| Socket bore | Ø71.2 (0.5 slip fit on the Ø70.7 housing) |
| Socket depth | 48, with a 1.5 lead-in chamfer |
| Lug slots | 2 × 13 wide, through the wall, z 0–44, at 0° and 180° |
| Wire boss slot | 16 wide, through the wall, z 0–44, at 90° |
| Set screws | 2 × Ø3.4 at 45° and 225°, z = 30 |
| Flange | Ø110 × 6 thick at z = 54 |
| Flange bolts | 4 × Ø5.2 on a 96 bolt circle |
| Spigot | Ø76.2 OD (3 in coupler), bore Ø69.2 |
| Coupler bead | Ø78.6 at z 96–102 |
| Overall | 106 long, 110 across the flange |
| Volume | about 161 cm³ |

## Printing

Socket-end down, **no supports**. The flange underside is a 45° chamfer so it bridges
cleanly.

- 4 perimeters, 30% infill
- 0.2–0.25 mm layers
- **ASA preferred**, PETG acceptable

PETG softens around 80 °C, ASA around 100 °C. The part sits in ambient inlet air with a
20 mm silicone gap to the hot steel, so either should be fine — but feel it after every
burn.

## Print the gauge first

`fit_gauge.stl` is a 14 mm slice of the socket carrying all three slots. About ten minutes
to print. It checks the bore fit **and** that the lugs and wire boss line up with their
slots, before you commit to a six-hour print.

If it is tight or sloppy, change `fit_clear` in `edf_carrier.scad` and re-export.

## Rebuilding

```bash
pip install trimesh manifold3d numpy
python3 model.py          # writes edf_carrier.stl and fit_gauge.stl
python3 export_mesh.py    # writes carrier_mesh.js for the web viewer
```

Both STLs come out watertight. `model.py` prints the check.

## Source of the fan dimensions

Read off the supplier's drawing: blade Ø64.5, housing body Ø70.7, guide ring Ø80.5
(detachable), motor can Ø28.0, overall 93.0 long with a 50.0 duct body, lug holes Ø3.1.

A photo of the actual part settled an ambiguity in that drawing: the lugs stand about
5.4 mm off the body, so the 81.5 dimension is across the lugs. Hence through-slots rather
than recesses.

**Ø70.7 has still not been confirmed with calipers.**
