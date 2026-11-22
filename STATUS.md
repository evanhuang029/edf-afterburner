# Status

**Overall: in progress — design and CAD complete, nothing physical exists.**

Last updated 2026-11-22.

No parts have been bought, printed, cut, assembled, or run. Every figure in this repo is
either calculated or read off a supplier drawing. Nothing has been validated against
hardware.

## By subsystem

| Subsystem | Design | CAD / drawing | Parts bought | Built | Tested |
|---|:--:|:--:|:--:|:--:|:--:|
| Fan carrier (printed) | done | done | n/a | not started | not started |
| Thermal break | done | done | not started | not started | not started |
| Diffuser | done | done | not started | not started | not started |
| Burner can | done | done | not started | not started | not started |
| Fuel ring | done | done | not started | not started | not started |
| Flameholder | done | done | not started | not started | not started |
| Igniter | **two options, unresolved** | done | not started | not started | not started |
| Nozzle | done | done | not started | not started | not started |
| Fuel train | done | schematic only | not started | not started | not started |
| Kill circuit | done | schematic only | not started | not started | not started |
| Thrust stand | done | done | not started | not started | not started |

## Open questions

These are real unknowns, not todo items. Each one can change the design.

### 1. Mixture is too lean to light — unresolved

Propane will not ignite below roughly φ = 0.5. The planned 2.5 g/s gives φ = 0.14 averaged
across the duct. The design depends on the fuel ring and the flameholder sharing a 75 mm
diameter so the mixture at the gutter is locally richer than the average, but how much
richer has not been quantified.

- **If it lights:** fine, tune from there.
- **If it does not:** move the fuel ring closer to the flameholder, cutting the 120 mm
  mixing length.
- **Consequence either way:** running rich enough to light reliably implies gas near
  1000 °C rather than the 380 °C the calc sheet assumes at 2.5 g/s. That is near the
  service limit for 1.5 mm 304 stainless. The can may need to be thicker, shorter, or
  actively cooled.

### 2. Igniter — two options, neither chosen

A glow plug's element protrudes only a few mm past its seat, so it cannot reach the
flameholder wake 12 mm in from the wall.

- **Option A:** glow plug on a counterbored boss. Lights at the wall and relies on the
  flame propagating to the gutter. Simpler electrically, may not catch reliably.
- **Option B:** spark electrode on a 2 mm stainless rod through a ceramic insulator, tip
  out in the wake, 3 mm gap to a ground tab, driven by a 12 V spark module. Reaches the
  right place, more wiring.

Both are drawn. Pick one after the first light-off attempt.

### 3. EDF housing OD not measured

Ø70.7 comes from the supplier's drawing, not from calipers. The carrier's socket bore is
Ø71.2, a 0.5 mm slip fit. If the real body differs, change `fit_clear` in
[`cad/edf_carrier.scad`](cad/edf_carrier.scad) and re-export.

The supplier drawing is also ambiguous about two dimensions, 81.5 and 74.0. A photo of the
part settled it: the lugs stand about 5.4 mm off the body, so 81.5 is across the lugs.
Both lug slots now go through the wall, which makes the exact standoff irrelevant.

### 4. Lug hole orientation unknown

Cannot be read from the photo. The carrier deliberately does not thread into the lug holes
— thrust goes into the bellmouth-against-front-face joint, torque into the lug slots, and
two M3 set screws stop it backing out. So this does not block anything.

### 5. Prices and stock unverified

The shopping list in [docs/build-guide.md](docs/build-guide.md) gives ballpark figures, not
checked listings. Only the EDF itself has a confirmed price.

## Next actions

1. Caliper the EDF housing OD and confirm Ø70.7.
2. Print `cad/fit_gauge.stl` and check the fan slides in, with the lugs and wire boss
   clearing their slots.
3. Print `cad/edf_carrier.stl`.
4. Build the thrust stand.
5. Baseline run: fan alone on 4S, record thrust and current at full throttle.
6. Price the exhaust parts against real listings.

Steps 1–5 need no propane and carry no fire risk. Do all of them before buying any gas
hardware.

## Decisions already made

| Decision | Why |
|---|---|
| Static rig, not flying | 2.6 kg of rig against 1.5 kg of thrust |
| Stock exhaust parts, no CNC | Sizes match within 2%, correct material, about $150 |
| Printed fan carrier, not a steel tube | Deletes a part; plastic is fine in ambient inlet air |
| Silicone coupler as the thermal break | No metal path from hot steel to the plastic |
| Bellmouth takes thrust, lugs take torque | Works regardless of lug hole orientation |
| Propane, gaseous | Simplest fuel system that can be shut off instantly |
| Short 5–10 s burns | A tank cannot sustain the vapour draw |
| Hardwired dead-man switch | No microcontroller in the fuel path |
