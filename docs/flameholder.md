# How the flameholder works

> Theory, not a build step. For the part itself see
> [build-guide.md](build-guide.md#part-5--flameholder).

## The problem

A flame propagates upstream through fresh mixture at its flame speed. For propane-air that
is about 0.4 m/s laminar, maybe a few m/s once turbulence is helping.

The mixture arrives at 30 m/s.

Left alone the flame is simply blown out the back. There is nowhere in a straight duct
where the gas is slow enough for a flame to stay put. This is why the diffuser exists at
all — but even 30 m/s is nearly two orders of magnitude faster than the flame can travel.

## The fix: make a pocket where the gas isn't moving

When air hits a blunt object it cannot wrap around the back. It separates at the sharp
edges and leaves a wake. Inside that wake the gas circulates **backwards**, toward the
obstacle.

Same as the slow eddy behind a rock in a fast stream, where foam and leaves collect and
spin instead of washing away.

## Why that holds a flame

The pocket fills with hot burnt gas. Because it is recirculating, that hot gas is
continuously carried back upstream to meet fresh mixture arriving at the edge of the wake,
and lights it. Some of what burns is swept back into the pocket again.

The wake becomes a **self-sustaining pilot light** that cannot blow away, because the gas
in it is not going anywhere.

The flame itself anchors in the shear layer — the turbulent boundary between the fast
mixture and the slow pocket — then spreads outward into the main flow in a widening V as
it travels downstream.

## Why the design looks the way it does

| Choice | Reason |
|---|---|
| Vertex upstream, open side downstream | Sharp trailing edges fix where the flow separates, so the wake sits in a predictable place |
| 30–40% blockage | Blockage sets wake size, and wake size sets residence time |
| Diffuser upstream | Dropping 100 → 30 m/s triples residence time, which is what makes a hand-folded gutter viable |
| Glow plug 10–20 mm behind | That is inside the pocket. Light the pilot once; recirculation keeps it going |

Blowout is a race between residence time in the wake and chemical reaction time. Too small
a wake and the mixture sweeps through before it finishes reacting. Too much blockage and
the drag costs more pressure than the fan's 6 kPa can supply, so the airflow collapses
instead. The 30–40% window is between those two failures.

## The catch

The wake only works if the mixture reaching it can actually burn.

Propane will not ignite below roughly φ = 0.5. The planned 2.5 g/s gives φ = 0.14 averaged
across the duct — about three times too lean to light anywhere.

It can still work, because the fuel ring sprays at the same 75 mm diameter the gutter sits
on, so gas arriving at the gutter is richer than the average. But:

- Expect to open the needle valve well past 2.5 g/s before it catches, possibly to
  6–9 g/s.
- If it will not light at all, move the fuel ring closer to the flameholder so there is
  less distance to mix away that local richness.
- Running rich enough to light reliably means a much hotter can than the 380 °C assumed at
  2.5 g/s — closer to 1000 °C, near the limit for thin 304.

Tracked as open question 1 in [../STATUS.md](../STATUS.md).

## Interactive version

The [design page](https://claude.ai/artifact/KnhqWUpw4JX9Yk9QDS5yEE) animates the flow
through the gutter, including the recirculating wake and the light-off sequence.
