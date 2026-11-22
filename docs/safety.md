# Safety

> Status: in progress — nothing has been run. These rules apply from the first time
> anything is cut, and absolutely before any propane is present.

This rig burns propane at hundreds of kilowatts inside a steel tube that glows red. It is
not a toy. If you are unsure about any step, stop.

## Shop safety, while building

- Do every bit of cutting and grinding **before** any propane comes near the workspace.
  Never in the same session, never in the same room.
- Grinding stainless throws hot metal several feet. Face shield over safety glasses, plus
  gloves, hearing protection, no loose sleeves.
- Grinding dust from stainless contains chromium and nickel. Work outdoors or with real
  ventilation, and wear a dust mask.
- Freshly cut 0.5 mm stainless is razor sharp. File every edge as soon as you cut it.
- Clamp the tube before drilling. A step bit that grabs will spin the work.
- If you use a ceramic fibre gasket, dampen it before cutting and wear a mask. Never
  dry-cut or sand it.
- If students help, keep them on measuring, marking and assembly. Cutting, grinding and
  every burn should be adults only.

## Running the rig

- **Outdoors only**, on bare dirt or concrete, several metres clear behind the nozzle.
- Fire extinguisher within reach, before the tank is connected.
- Eye and ear protection.
- **Stand to the side, never behind the nozzle or in line with the fan disc.**
- Short burns only, about 5–10 s. The tank frosts and loses pressure on longer runs.
- Tank upright, in a bucket of warm — not hot — water, well away from the exhaust.
- Weight or clamp the stand down. Lit, this makes around 25 N.
- Put a phone on a tripod to record the scale. Do not stand over the engine reading it.
- Check your field's rules before burning anything near dry grass.

## Kill circuit

Hardwired and simple. No microcontroller in the fuel path.

- Solenoid power runs through a momentary dead-man switch you hold down.
- A separate e-stop is wired in series.
- Letting go closes the valve.
- Test dry, before any gas, that releasing the switch shuts the valve.
- Make the dead-man lead long enough to hold from a safe distance.

## Light-off

1. Fan to about half throttle.
2. Igniter on.
3. Crack the needle valve, then hold the dead-man switch.
4. **No light within about 2 s: release, let the fan clear the gas for 10 s, retry.**
   A gas pocket that lights late makes a loud whump.
5. Once lit, ramp fuel slowly while watching the thrust scale.

## Leaks

Soapy-water test every joint at 5 psi before the first burn, and again after any change to
the fuel line. No soft solder anywhere in the fuel path — it melts around 200 °C. Use
compression fittings or silver braze.

## After shutdown

The can and nozzle glow red and stay hot long after the flame is out. Give them ten
minutes before touching, even with gloves. Check after every burn:

- The printed carrier, the silicone coupler and the diffuser — all should be no more than
  hand-warm. If any is hot, add a stainless radiant shield round the diffuser.
- The flameholder, for cracks at the rivets.
- The copper fuel ring, for discolouration or softening.
- Fasteners inside the can, for looseness.

## Things that will bite you

| Risk | Why it happens | What to do |
|---|---|---|
| Fan stall | Only 6 kPa of head; blockage eats it | Watch thrust and current at every build stage |
| Late ignition whump | Unburnt gas accumulating | 2 s rule, then purge for 10 s |
| Melted plastic | Heat creeping up the duct | Keep the 20 mm silicone gap; check by hand after each burn |
| Screw into the fan blades | Over-long fastener in the carrier | Spin the fan by hand before applying power |
| Bad thrust data | Hose or wires crossing to the carriage | Loose loops at right angles to the thrust axis |
