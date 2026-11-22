# EDF afterburner — static test rig

> **Status: in progress — design and CAD only. Nothing has been built, bought, or burned yet.**
> Every number here is calculated or read off a supplier drawing. None of it has been
> validated against hardware. See [STATUS.md](STATUS.md) for what is and isn't done.

A propane afterburner bolted behind a 64 mm electric ducted fan, built as a bench rig to
measure thrust gain and watch the flame. Not an aircraft part. It is roughly 2.6 kg against
about 1.5 kg of fan thrust, so it cannot fly and is not meant to.

**Safety:** this burns propane at hundreds of kilowatts in a steel tube that glows red.
Read [docs/safety.md](docs/safety.md) before doing anything physical.

---

## How it works

The fan supplies all the air. It is a very weak compressor — about 6% pressure rise — so
everything downstream has to work against almost no head.

```
air ──▶ fan carrier ──▶ coupler ──▶ diffuser ──▶ burner can ──────────▶ nozzle ──▶ hot jet
         64 mm EDF      thermal     76 → 102      fuel ring, flameholder,  102 → 89
         3D printed     break       over 150      glow plug
                                                    ▲
                                       propane ─────┘  tank → regulator → solenoid → needle valve
```

1. **Intake and fan.** The EDF pushes air out at about 100 m/s.
2. **Diffuse.** The duct widens to 100 mm so the air slows to about 30 m/s. A flame cannot
   hold at 100 m/s — this section exists only to make flame holding possible.
3. **Mix.** Twelve 1 mm holes in a copper ring spray propane downstream, with about 120 mm
   to mix before the flameholder.
4. **Burn.** A V-gutter blocks about a third of the duct. The recirculating wake behind it
   traps hot combustion products, which continuously re-ignite fresh mixture. That is what
   anchors the flame. See [docs/flameholder.md](docs/flameholder.md).
5. **Expand and exit.** Burning drops the gas density, so it speeds up through the nozzle.
   That extra exit velocity is the thrust gain.

## Key numbers

| Quantity | Value | Source |
|---|---|---|
| Fan | Flycolor 64 mm, 3500 KV, 11 blade, 4S, 50 A ESC | supplier listing |
| Airflow | 0.25–0.30 kg/s at about 100 m/s | calculated |
| Fan pressure head | about 6 kPa | calculated |
| Speed at the flameholder | about 30 m/s | calculated |
| Burner can | 98.6 mm bore × 280 mm, 304 stainless | 4 in exhaust tube |
| Stoichiometric propane | about 18 g/s (830 kW) | calculated |
| Planned starting fuel flow | 2.5 g/s — **see the open question below** | calculated |
| Nozzle exit | 85.9 mm bore, 5796 mm² | 4→3.5 in reducer |
| Overall length | 656 mm | CAD |
| Estimated dry mass | about 2.6 kg | calculated |
| Realistic thrust gain | 1.3–1.8× after tuning | estimate |

Run [`calc/afterburner.py`](calc/afterburner.py) to reproduce all of these.

### Open question that affects everything

Propane will not ignite below roughly φ = 0.5. The planned 2.5 g/s gives **φ = 0.14 averaged
across the duct — about three times too lean to light anywhere.** The design relies on the
fuel ring injecting at the same 75 mm diameter the flameholder sits on, so the mixture
arriving at the gutter is locally much richer than the average.

If it will not light, the fix is moving the fuel ring closer to the flameholder so there is
less distance to mix away that local richness. Expect to open the needle valve well past
2.5 g/s — possibly to 6–9 g/s — before it catches, and note that running rich enough to
light reliably means a much hotter can than the 380 °C the sheet assumes, closer to 1000 °C,
which is near the limit for thin 304. **Unresolved.**

## No CNC required

Every duct part is a stock automotive exhaust component in 304 stainless, cut with an angle
grinder and joined with band clamps. The sizes line up within a couple of percent.

| Design calls for | Stock part | Actual |
|---|---|---|
| Burner can, 100 mm bore | 4 in OD stainless tube | 101.6 OD, 98.6 bore |
| Diffuser | 3 in to 4 in transition cone | 4.84° half-angle over 150 mm |
| Nozzle | 4 in to 3.5 in reducer | 102 → 89 mm |
| Fan mount | *3D printed* — see [`cad/`](cad/) | — |

The only part shaped by hand is the flameholder, folded from 0.5 mm sheet in a vise.
Duct parts come to roughly $125–210. Full list in [docs/build-guide.md](docs/build-guide.md).

> Prices and stock are **unverified estimates**, not checked listings.

## Repository map

| Path | What's in it |
|---|---|
| [`docs/`](docs/) | Design plan, build guide, dimensions, flameholder theory, safety |
| [`cad/`](cad/) | Printed fan carrier: parametric OpenSCAD source, STL, test gauge |
| [`calc/`](calc/) | Runnable script reproducing every number above |
| [`web/`](web/) | Source for the interactive design page |

## Links

| Link | Access |
|---|---|
| [Interactive design page](https://claude.ai/artifact/KnhqWUpw4JX9Yk9QDS5yEE) | Public |
| [Design plan](https://claude.ai/artifact/E6my4ooihcjzME7rrXEbWU) | Owner only |
| [Build guide](https://claude.ai/artifact/KNKy91mBW349JMogTnSX1J) | Owner only |
| [Calculation sheet](https://claude.ai/artifact/KnrdcUfuDNwvYqMDYYauXN) | Owner only |
| [Flycolor 64 mm EDF (supplier listing)](https://www.amazon.com/dp/B09L672WXB) | Public |

The interactive page carries a clickable side view with an animated light-off sequence,
3D models of every part including the real carrier CAD mesh, and a dimensioned drawing
with a detail view per part. The three doc links are private to the repo owner; the same
content is mirrored as markdown in [`docs/`](docs/).

## Getting started

```bash
# reproduce the numbers
python3 calc/afterburner.py

# rebuild the carrier STL from the parametric model
pip install trimesh manifold3d numpy
python3 cad/model.py

# rebuild the interactive page into a single HTML file
cd web && python3 build.py && open index.html
```

To edit the carrier for a different fan, change the parameters at the top of
[`cad/edf_carrier.scad`](cad/edf_carrier.scad) in OpenSCAD and export a new STL.

## First physical steps, in order

1. Caliper the EDF housing OD and confirm it is Ø70.7.
2. Print `cad/fit_gauge.stl` (14 mm ring, about 10 minutes) and check the fan slides in.
3. Print `cad/edf_carrier.stl`.
4. Build the thrust stand. **Do this before the engine** — without a baseline you cannot
   tell whether a part helped or choked the fan.
5. Run the fan alone on 4S and record thrust and current.

Full sequence in [docs/build-guide.md](docs/build-guide.md).

## License

Not yet chosen. Treat as all rights reserved until a LICENSE file is added.
