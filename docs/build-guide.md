# Build guide

> Status: in progress. Nothing here has been built. Prices are **ballpark estimates, not
> checked listings**.

No CNC needed. Every duct part is a stock automotive exhaust component in 304 stainless,
cut to length with an angle grinder and joined with clamps. The only part you shape
yourself is the flameholder, from thin sheet with hand tools. The fan carrier is 3D
printed — see [`../cad/`](../cad/).

## Why exhaust parts

Car exhaust systems are round stainless ducts that run red hot, which is exactly what this
is. The industry already makes every shape in the design, in the right material, in sizes
that match within a few percent.

| Design calls for | Stock part | Actual size | Fit |
|---|---|---|---|
| Burner can, 100 mm bore | 4 in OD stainless tube | 101.6 OD, about 98.6 bore | Within 1.5% |
| Diffuser, up to 100 mm | 3 in to 4 in transition cone | 76 → 102 mm, about 150 long | 4.8° half-angle, inside the 8° limit |
| Nozzle, about 86 mm exit | 4 in to 3.5 in reducer | 102 → 89 mm | Slightly less restriction, the safe way to start |

Ask for 304 stainless. Shops also sell 409 and aluminized steel, which survive the heat but
surface-rust or lose their coating.

### Cone angle matters

Too steep and the air peels away from the wall instead of slowing down, losing the whole
point of the part.

| Cone | Length | Half-angle | Verdict |
|---|---|---|---|
| 3→4 in | 150 mm | 4.8° | Ideal |
| 3→4 in | 100 mm | 7.2° | Fine |
| 3→4 in | 75 mm | 9.6° | Too steep, keep looking |
| 2.5→4 in | 150 mm | 7.2° | Fine |
| 2.5→4 in | 100 mm | 10.8° | Too steep |

## Tools

No welding and no machine tools.

| Tool | What it does here | Rough cost | Substitute |
|---|---|---|---|
| Angle grinder, 1 mm cutoff wheels | Cuts stainless tube and sheet | $40 | Hacksaw and patience |
| Drill plus a step bit | Every hole in the can | $25 | None, get one |
| Cutting oil | Stops stainless work-hardening | $8 | None |
| Aviation snips | Cuts 0.5 mm stainless sheet | $15 | The grinder, messier |
| Bench vise | Folding the flameholder | $40 | Two steel bars and a clamp |
| Rivet gun, stainless rivets | Flameholder and brackets | $20 | Stainless nuts and bolts |
| Files, deburring tool | Every cut edge | $15 | None |
| Calipers | Checking sizes | $20 | Steel ruler, less precisely |
| 1/4 in spring tube bender | Bends the copper ring | $12 | Pack the tube with sand |
| 3D printer | Fan carrier | — | Have it printed |

Stainless work-hardens if a drill bit rubs instead of cutting. Run the drill at 300–500
rpm, press firmly, keep oil on the bit, and practise on scrap first.

## Shopping list

Duct parts come to roughly $125–210. One CNC-machined diffuser cone alone would cost more.

| Part | Ask for | Size | Est. cost |
|---|---|---|---|
| Burner can | 4 in OD 304 stainless straight tube | 300 mm | $25–45 |
| Diffuser | 3 in to 4 in 304 stainless transition cone | 1 | $20–35 |
| Nozzle | 4 in to 3.5 in 304 stainless reducer | 1 | $20–35 |
| Thermal break | 3 in silicone coupler, two hose clamps | 1 set | $12–18 |
| Joints | 4 in stainless exhaust band clamps | 2 | $25–40 |
| Flameholder | 0.5 mm 304 stainless sheet | 150 × 300 mm | $12–18 |
| Fuel ring | 1/4 in soft copper tube | 1 m | $10–15 |
| Fuel fittings | 1/4 in brass compression: bulkhead, cap, unions | 1 set | $15–25 |
| Needle valve | 1/4 in brass metering valve | 1 | $15–25 |
| Solenoid | Normally-closed 12 V, rated for LPG | 1 | $25–45 |
| Regulator | Adjustable 0–20 psi propane, with hose | 1 | $25–40 |
| Igniter | RC glow plug and driver, or 12 V spark module | 1 | $20–30 |
| Instruments | K-type thermocouple with meter, hanging scale | 1 each | $30–45 |
| Fasteners | Stainless rivets, M3 and M4 stainless | assorted | $15 |
| Filament | ASA or PETG for the carrier | about 200 g | $5–10 |

Where to look: performance exhaust shops for the stainless, a hardware store for copper and
brass, a propane or welding supplier for the regulator and solenoid, an RC hobby shop for
the glow plug. A local muffler shop may sell offcuts cheaply.

## Build order

Build in stages and measure thrust at each one. Most afterburner projects fail because the
duct chokes the fan, and you can only catch that by comparing against a baseline.

1. Measure your EDF: housing OD at the shoulder, lug positions, overall length.
2. Print the fit gauge, check it, then print the carrier.
3. Build the thrust stand and run the fan alone on 4S. Record thrust and current. **This is
   your baseline.**
4. Cut the burner can and drill all its holes now, while the bare tube is easy to clamp.
5. Clamp the diffuser and can on, no flameholder and no nozzle, and run the fan again.
   Thrust should drop only a few percent.
6. Fit the flameholder and run again. A 10–20% drop is normal. If thrust collapses or
   current spikes, cut the blockage down before going further.
7. Fit the fuel ring and leak-test every joint with soapy water at 5 psi. No ignition yet.
8. Mount the igniter and wire the kill circuit. Test dry that letting go closes the valve.
9. First light with no nozzle fitted, outdoors.
10. Add the nozzle last, once everything above behaves.

---

## Part 1 — Fan carrier

3D printed, replaces what would otherwise be a steel tube. See [`../cad/`](../cad/) for the
model and print settings.

How it holds the fan:

- The bellmouth butts against the carrier front face. That takes all the thrust, in pure
  compression.
- The two mounting lugs ride in through-slots, which take the motor torque.
- Two M3 set screws stop it backing out during handling.
- The wire boss rides in a third, wider slot at 90°.

Nothing threads into the lug holes, so their orientation does not matter.

## Part 2 — Diffuser

Buy a 3 in to 4 in 304 stainless transition cone, 150 mm if you can get it.

1. Deburr both ends inside and out.
2. Find which end is male. Most reducers have one end sized to slip inside the next pipe.
3. Dry-fit the small end into the silicone coupler and the large end into the burner can.
4. Clamp with a 4 in band clamp.

### If you cannot buy a cone

The flat pattern of a cone is a sector of a large annulus:

```
α = arctan((r₂ − r₁) / L)
Rᵢ = rᵢ / sin α
θ = 360° · sin α
```

For a 76 → 102 mm cone 150 mm long: half-angle 4.95°, inner radius 440 mm, outer radius
590 mm, sector 31.1°. You would be scribing arcs almost 600 mm in radius onto a sheet
nearly 1.2 m wide. A bought cone costs about $25.

## Part 3 — Burner can

A 300 mm offcut of 4 in OD stainless tube, cut to 280 mm and drilled.

| Station from inlet | For | Hole | Count |
|---|---|---|---|
| 40 mm | Fuel ring feed-through | To suit fitting, often Ø12.7 | 1 |
| 160 mm | Flameholder strut rivets | Ø4.1 | 3, at 60°, 180°, 300° |
| 161 and 189 mm | Glow plug bracket bolts | Ø4.5 | 2, at 0° |
| 175 mm | Glow plug clearance | Ø10 | 1, at 0° |
| 265 mm | Thermocouple | Ø5 | 1, at 90° |

Rivets are phased at 60/180/300 so none fouls the glow plug boss at 0°.

1. Wrap a sheet of paper around the tube so its edges meet, and cut along the edge. That
   gives a square cut at 280 mm.
2. Deburr both ends, then roll the tube on a flat table. It should not rock.
3. Make a marking strip: wrap paper round the tube and mark the overlap. For a 4 in tube
   that is about 319 mm, so 120° spacing is 106.4 mm along the strip.
4. Lay angle iron along the tube as a straightedge and scribe one reference line.
5. Mark the stations, then step the circumferential positions round with the paper strip.
6. Centre-punch every hole. A bit will walk on a curved surface.
7. Pilot at 3 mm, then open up with the step bit. Slow, firm, oiled.
8. Deburr each hole from inside.

Keep every hole at least 20 mm from either end, where the band clamps grip. Mount the can
on steel standoffs, never straight onto wood, and use slotted holes or hose clamps where it
meets the stand — hot steel grows.

## Part 4 — Fuel ring

A loop of 1/4 in soft copper, drilled flat and then bent. Drill first, always.

Ring is 75 mm mean diameter, circumference 236 mm. Twelve 1 mm holes at 18 mm spacing cover
200 mm of that and flow about 2.5 g/s at 5 psi. Cut 350 mm of tube.

1. Mark a straight line along one side of the tube. Everything references that line.
2. Mark twelve points on it at 18 mm spacing, starting 20 mm from one end.
3. Clamp the tube in a wood channel and centre-punch each mark lightly.
4. Drill the twelve holes at 1 mm, through one wall only. Peck to clear chips.
5. Hold it to the light: twelve clean round holes, nothing through the far wall.
6. Deburr by spinning a 2 mm bit by hand, a quarter turn.
7. Slide a spring bender over the tube and form it round a 75 mm cylinder. Bend a little at
   a time.
8. Keep the hole line out of the bending plane, so it ends on the face of the ring pointing
   along the duct, not on its inner or outer edge.
9. Leave the last 90 mm straight for the stem.
10. Cap the free end with a brass compression cap.
11. Fit a bulkhead union into the Ø12.7 hole at the can's 40 mm station.

Check by blowing through it under water with a bike pump — you want twelve even streams.
No soft solder anywhere: it melts around 200 °C.

## Part 5 — Flameholder

The only part you really shape yourself. Pick one of two designs; both block 30–40% of the
duct, the window where the flame holds without choking the fan.

Fold a strip of width s to about 60° included and it projects a radial width
w = s·sin(θ/2). Blockage is that projected area over the 7636 mm² bore.

| Design | Strip | Projected w | Blocked | Blockage |
|---|---|---|---|---|
| V-gutter ring, 75 mm mean dia | 25 mm | 12.5 mm | 2945 mm² | 38.6% |
| Cruciform, two 96 mm bars | 30 mm | 15.0 mm | 2655 mm² | 34.8% |

### Option A: V-gutter ring

1. Cut a strip 25 × 255 mm with snips, file every edge.
2. Scribe a centre line down its length.
3. Clamp in the vise with the line level at the jaw tops, lay a steel bar in the fold, bend
   to roughly 60° included.
4. Roll the folded V round a 75 mm form, point of the V facing upstream, open side
   downstream.
5. Overlap the ends 15 mm, two stainless rivets.
6. Cut three tabs 15 × 40 mm, bend 90° at the 15 mm mark, rivet to the ring at 120°.
7. Slide into the can to the 160 mm station and rivet from outside.

### Option B: cruciform

Easier, slightly less blockage, good enough for a first build. Two strips 30 × 96 mm, each
folded to 60°, interlocked or riveted at the crossing, with a 15 mm tab at each of the four
ends. Drill four holes at 90° instead of three at 120° — 79.8 mm apart on the paper strip.

Stainless rivets only. Aluminium fails at red heat. Expect discolouration; check for cracks
after each burn.

## Part 6 — Igniter

Two options, neither chosen. See [../STATUS.md](../STATUS.md).

### Option A: glow plug on a tapped boss

1. Cut a 20 × 40 mm piece of 6 mm steel or stainless flat bar.
2. Drill the centre 5.5 mm — the tap drill for 1/4-32 UNF — and tap it slowly with oil.
3. On the face that touches the can, counterbore Ø10 × 4 deep so the plug seats as close to
   the bore as possible.
4. Drill two 4.5 mm holes 14 mm either side of centre.
5. Use the bar as a drill jig, then bolt it on over the Ø10 clearance hole.
6. Power from its own 1.5–2 V supply.

The tip will reach only a few mm inside the wall. That still lights the mixture at the
wall, and the flame spreads to the gutter — if it catches.

### Option B: spark electrode

1. A 2 mm stainless rod (TIG filler is ideal).
2. A ceramic insulator: a kiln bead, or an alumina thermocouple sheath.
3. Open the Ø10 hole to suit the insulator and fit it snugly.
4. Pass the rod through, bend the inner end so the tip sits about 12 mm in from the wall,
   in the wake.
5. Rivet a small stainless ground tab 3 mm from the tip.
6. Drive with a 12 V barbecue or furnace spark module — a continuous train, not one click.

Igniter on before fuel, off once the flame is steady. Never leave a glow plug powered with
no airflow.

## Part 7 — Nozzle

Bought, and the last thing you fit. Run the first burns with the can open.

| Exit | Bore | Area | Effect |
|---|---|---|---|
| No nozzle | 98.6 mm | 7636 mm² | Baseline, safest |
| 4→3.5 in | 86 mm | 5809 mm² | 24% smaller, try second |
| 4→3 in | 73 mm | 4208 mm² | 45% smaller, very likely too tight |

A smaller exit raises exit speed, and thrust is mass flow times exit speed. But it also
raises backpressure, which cuts the mass flow the fan can push. Keep narrowing only while
thrust climbs; the moment it falls or current spikes, go back one size.

## Test stand

Build this before the engine.

| Item | Size |
|---|---|
| Plywood base | 18 mm, 300 × 600 mm |
| Plywood carriage | 18 mm, 250 × 300 mm |
| Drawer slides | Pair, 450 mm, ball bearing, full extension |
| Hanging scale | 5 kg if possible, else a 50 kg luggage scale |
| Eye bolts | 2 × M6 |
| Steel angle and hose clamps | Slotted holes, so hot steel can grow |
| K-type thermocouple and meter | Probe to suit the Ø5 hole |

1. Screw the slides to the base and the carriage on top. It should roll freely with almost
   no side play.
2. Bolt a steel upright to the front with an eye bolt; fit the second to the carriage.
3. Hook the scale between them, slack taken up so it reads zero at rest.
4. Mount the rig with steel brackets and hose clamps. Never bolt the hot can rigidly.
5. Route the fuel hose and every wire so they cross from base to carriage in a loose loop,
   at right angles to the thrust axis.
6. Calibrate: run a string over a pulley at the table edge and hang known weights.

Anything crossing from the fixed base to the moving carriage adds force and corrupts the
reading. That is the single biggest source of bad data on a home thrust stand.
