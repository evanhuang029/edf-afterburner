# Design plan

> Status: in progress. Design only — nothing built or tested.

## How it works

The EDF already does the intake and the compression, so the afterburner is only a duct
burner bolted behind it. A 64 mm fan moves about 0.25–0.3 kg/s of air at roughly 100 m/s
with only about 6% pressure rise, so the "compressor" is very weak. Nothing has burned the
air yet, so all of its oxygen is available.

Hardware: Flycolor 64 mm, 3500 KV, 11-blade EDF on 4S with the 50 A ESC option. Max thrust
of about 1460 g is approximate, from a retailer listing.

## Layout and sizing

Air runs straight through five sections: fan carrier, thermal break, diffuser, burner can,
nozzle. The diffuser slows the air to 30–35 m/s so a flame can hold.

| Section | Size | Material | Why |
|---|---|---|---|
| Fan carrier | Ø71.2 socket, 106 long | 3D printed ASA/PETG | Holds the fan; air here is ambient |
| Thermal break | 20 mm gap, 76 mm coupler | Silicone | No metal path to the hot steel |
| Diffuser | 76.2 → 101.6 OD, 150 long | 304 stainless, 1.5 wall | Drops about 100 m/s to about 30 m/s |
| Burner can | 98.6 bore, 280 long | 304 stainless, 1.5 wall | Flame lives here |
| Nozzle | 101.6 → 88.9 OD, 100 long | 304 stainless | Hot gas is less dense; start generous |

Realistic thrust gain is about 1.3–1.8× after a lot of tuning. Expect the can to glow red.

## Fuel system

Use gaseous propane, and plan for short burns of about 5–10 s starting at 2–3 g/s. Full
stoichiometric flow is about 18 g/s, which is around 830 kW of heat; a tank cannot supply
that as vapour, because it frosts and the pressure collapses. Use an upright 20 lb tank in
a bucket of warm (not hot) water rather than a 1 lb cylinder.

Line, in order:

1. Propane tank, upright, valve at the tank
2. Adjustable low-pressure regulator, start near 5 psi
3. Normally-closed 12 V solenoid valve rated for propane/LPG
4. Needle valve for metering
5. Gas-rated hose to the fuel ring

The fuel ring is a loop of 1/4 in copper tube inside the can with small holes facing
downstream. About 12 holes of 1 mm gives roughly 2.5 g/s at 5 psi. Drill small first, since
enlarging is easy and shrinking is not. Leak-test every joint with soapy water before the
first burn.

> **See the lean-mixture open question in [../STATUS.md](../STATUS.md).** 2.5 g/s is
> φ = 0.14, about three times too lean to light as a uniform mixture.

## Flameholder and igniter

The flame anchors in the calm wake behind a bluff body, so the order inside the can is fuel
ring, flameholder, igniter.

- **Fuel ring:** 1–2 duct diameters (80–160 mm) upstream of the flameholder so fuel and air
  mix. Currently at 120 mm.
- **Flameholder:** a V-gutter ring blocking about 30–40% of the area. 38.6% as drawn.
- **Igniter:** 10–20 mm behind the flameholder, poking into the wake. Two options, neither
  chosen — see [../STATUS.md](../STATUS.md).

Full theory in [flameholder.md](flameholder.md).

## Safety and interlock

Keep the interlock hardwired and simple: solenoid power runs through a momentary dead-man
switch you hold down, plus a separate e-stop, so letting go closes the valve. No
microcontroller in the fuel path.

Failure modes to design around:

- **Fan stall from backpressure.** The fan has only about 6 kPa of head, and flameholder
  drag plus heated gas can eat it. Watch current and thrust for drops.
- **Heat creeping forward.** The EDF housing is glass-filled nylon and the carrier is
  printed plastic. The 20 mm silicone gap is the only thing between them and the steel.
- **Flameout and late ignition.** Fuel only flows with the fan running; a gas pocket that
  lights late makes a loud whump.
- **Fire.** Run outdoors on bare dirt or concrete, with an extinguisher, eye and ear
  protection, and stand to the side, not behind the nozzle.

Full rules in [safety.md](safety.md).

## Light-off and tuning

Thrust and flame pull against each other. Thrust gain peaks when the fuel burns fully
inside the can, lean to about stoichiometric, with a mostly blue flame. The orange plume
comes from running richer so leftover fuel burns behind the nozzle, and it adds almost no
thrust. Find peak thrust first, then push past it until the flame looks right.

### Build order

1. Build the can and nozzle with no fuel and run the fan through it. A big thrust drop or
   amp spike means you are already choking it.
2. Add the diffuser and measure again.
3. Add the fuel ring, flameholder and igniter.

### Light-off sequence

1. Spin the fan to about half throttle.
2. Switch the igniter on.
3. Open the needle valve slightly, then hold the dead-man switch.
4. No light within about 2 s: release, let the fan clear the gas for 10 s, retry.
5. Once lit, ramp fuel slowly while watching the thrust scale.

## Instrumentation

Measure thrust with a hanging scale on a drawer-slide carriage, and nozzle gas temperature
with a K-type thermocouple, so you can see how close you are to stalling the fan.

Keep a sheet with the thrust and current reading at every stage. If a number moves the
wrong way, the part you just added is the cause.
