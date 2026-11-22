# Dimensions

> Status: in progress. Every figure is from CAD or a supplier drawing. **Nothing has been
> measured on a built part.** All sizes in millimetres.

Datum: **x = 0 at the fan carrier front face**, positive downstream. The fan's guide ring
sits proud, in front of the datum.

## Assembly

| Station | Section |
|---|---|
| 0 → 106 | Fan carrier, 3D printed |
| 106 → 126 | Coupler gap, 20 |
| 126 → 276 | Diffuser, 76.2 → 101.6 OD |
| 276 → 556 | Burner can, 101.6 OD, 98.6 bore |
| 556 → 656 | Nozzle, 101.6 → 88.9 OD |

| Internal feature | Station |
|---|---|
| Fuel ring | 316 |
| Flameholder | 436 |
| Glow plug | 451 |
| Thermocouple | 541 |

Overall 656 long, 110 max across the carrier flange, about 2.6 kg dry.

## EDF

From the supplier drawing. **Ø70.7 not yet confirmed with calipers.**

| Feature | Value |
|---|---|
| Blade diameter | 64.5 |
| Guide ring OD | 80.5, detachable |
| Housing body OD | 70.7 |
| Across the lugs | 81.5, so each lug stands 5.4 off the body |
| Lug position | about 25 from the fan front face |
| Lug holes | Ø3.1, orientation unknown |
| Wire boss | at 90° to the lugs, near the rear of the body |
| Motor can | Ø28.0 |
| Duct body | 50.0 long |
| Overall | 93.0 long |
| Motor | 3500 KV, 4S, 50 A ESC |

## Fan carrier (printed)

| Feature | Value |
|---|---|
| Socket bore | 71.2, a 0.5 slip fit on 70.7 |
| Socket depth | 48, with a 1.5 lead-in chamfer |
| Socket OD | 82.2, 5.5 wall |
| Thrust stop | bellmouth butts the front face |
| Lug slots | 2 × 13 wide, through the wall, z 0–44, at 0° and 180° |
| Wire boss slot | 16 wide, through the wall, z 0–44, at 90° |
| Set screws | 2 × Ø3.4 at 45° and 225°, z = 30 |
| Flange | Ø110 × 6 thick at z = 54 |
| Flange bolts | 4 × Ø5.2 on a 96 bolt circle |
| Chamfer | z 40 → 54, 45°, prints without support |
| Spigot | Ø76.2 OD, Ø69.2 bore, z 60–106 |
| Coupler bead | Ø78.6 at z 96–102 |
| Volume | about 161 cm³ |

## Thermal break

| Feature | Value |
|---|---|
| Gap, plastic to steel | 20, x 106 → 126 |
| Coupler | 3 in (76.2) ID × 76 long silicone |
| Coupler spans | x 78 → 154 |
| Engagement each side | 28 |
| Hose clamps | 2, at x 92 and x 140 |
| Conduction path | silicone only, no metal bridges the gap |
| Limits | PETG about 80 °C, ASA about 100 °C, coupler about 180 °C |

## Diffuser

| Feature | Value |
|---|---|
| Length | 150, x 126 → 276 |
| Inlet | 76.2 OD, 73.2 bore |
| Outlet | 101.6 OD, 98.6 bore |
| Wall | 1.5 |
| Half-angle | 4.84°, included 9.7° |
| Area ratio | 1.81 |

Flat pattern if rolled from sheet: sector 31.1° between radii 440 and 590.

## Burner can

| Feature | Value |
|---|---|
| Length | 280, x 276 → 556 |
| Tube | 101.6 OD × 1.5 wall, 98.6 bore |
| Bore area | 7636 mm² |
| Circumference | 319.2 |
| Fuel feed hole | Ø12.7 at x 316 (40 from inlet), at 180° |
| Flameholder holes | 3 × Ø4.1 at x 436 (160), at 60°, 180°, 300° |
| Bracket bolt holes | 2 × Ø4.5 at x 431 and 459, at 0° |
| Glow plug hole | Ø10 at x 451 (175), at 0° |
| Thermocouple hole | Ø5 at x 541 (265), at 90° |
| Keep clear | no holes within 20 of either end |

120° arc pitch on this tube is 106.4 mm.

## Fuel ring

| Feature | Value |
|---|---|
| Ring mean diameter | 75 |
| Ring plane | x 316 |
| Tube | 6.35 OD (1/4 in), about 4.8 bore |
| Circumference | 235.6 |
| Holes | 12 × Ø1.0, facing downstream |
| Hole pitch | 18 along the tube |
| Hole span | 198 of the 235.6 |
| Stem | 90 straight |
| Tube to cut | 350 total |
| Radial position | 37.5 from the axis |

## Flameholder

| Feature | Value |
|---|---|
| Ring mean diameter | 75 |
| Plane | x 436 |
| Strip | 25 × 255 × 0.5 |
| V included angle | 60° |
| Projected radial width | 12.5 |
| Blocked area | 2945 mm², 38.6% of the bore |
| Tabs | 3 × 15 × 40 × 0.5, bent 90° at 15 |
| Orientation | vertex upstream, opening downstream |
| Overlap joint | 15, 2 stainless rivets |

Cruciform alternative: two 30 × 96 strips, 15.0 projected, 2655 mm², 34.8%.

## Igniter

| Feature | Value |
|---|---|
| Boss | 40 × 20 × 6 bar |
| Thread | 1/4-32 UNF, tap drill 5.5 |
| Counterbore | Ø10 × 4 deep, can side |
| Bolt holes | 2 × Ø4.5, 28 apart |
| Clearance hole in can | Ø10 at x 451 |
| Tip reach, option A | about 4 inside the bore |
| Electrode, option B | Ø2 rod, tip 12 in from the wall |
| Spark gap, option B | 3 to a riveted ground tab |

## Nozzle

| Feature | Value |
|---|---|
| Length | 100, x 556 → 656 |
| Inlet | 101.6 OD, 98.6 bore |
| Exit | 88.9 OD, 85.9 bore |
| Exit area | 5796 mm² |
| Area ratio | 0.76 of the can bore |
| Half-angle | 3.63° |

## Fuel train

| Feature | Value |
|---|---|
| Tube and fittings | 1/4 in (6.35) compression, brass |
| Bulkhead hole in can | Ø12.7 at x 316 |
| Regulator | start at 5 psi |
| Tank | 20 lb, about 310 dia × 450 tall |
| Hose run | loose loop, at right angles to the thrust axis |
