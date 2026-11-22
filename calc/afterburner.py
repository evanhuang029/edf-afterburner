#!/usr/bin/env python3
"""
EDF afterburner — design calculations.

Reproduces every number quoted in the README and docs. Pure stdlib, no arguments.

    python3 calc/afterburner.py

Status: in progress. None of this has been validated against hardware.
Inputs marked INPUT are measured or chosen; everything else is derived.
"""
import math

# ----------------------------------------------------------------- inputs
MAX_THRUST_G   = 1460.0    # INPUT  approximate, from a retailer listing
FAN_DIA_MM     = 64.5      # INPUT  blade diameter, supplier drawing
HUB_DIA_MM     = 34.0      # INPUT  estimate; measure yours
AIR_RHO        = 1.2       # INPUT  kg/m3 at sea level, 20 C
TARGET_V_MS    = 35.0      # INPUT  wanted speed at the flameholder
CAN_BORE_MM    = 98.6      # INPUT  4 in exhaust tube, 1.5 wall
DIFFUSER_HALF  = 8.0       # INPUT  degrees, upper limit before separation
DIFFUSER_IN_MM = 76.2      # INPUT  3 in tube OD
AFR_PROPANE    = 15.7      # INPUT  stoichiometric, by mass
LHV_PROPANE    = 46.0      # INPUT  MJ/kg
PLANNED_G_S    = 2.5       # INPUT  starting fuel flow
REG_PSI        = 5.0       # INPUT  regulator setting, gauge
ORIFICE_CD     = 0.65      # INPUT  typical for small drilled holes
HOLE_DIA_MM    = 1.0       # INPUT
NOZZLE_BORE_MM = 85.9      # INPUT  4 to 3.5 in reducer exit
PHI_LEAN_LIMIT = 0.52      # INPUT  propane LFL 2.1% vs stoich 4.03% by volume
CP_GAS         = 1.15      # INPUT  kJ/kg.K, hot combustion gas

PSI_TO_PA = 6894.76


def area(d_mm):
    return math.pi / 4 * (d_mm / 1000) ** 2


def main():
    out = []
    def row(label, value, unit, note=""):
        out.append((label, value, unit, note))

    # --- fan ----------------------------------------------------------
    thrust_n = MAX_THRUST_G / 1000 * 9.81
    flow_area = math.pi / 4 * ((FAN_DIA_MM / 1000) ** 2 - (HUB_DIA_MM / 1000) ** 2)
    v_exit = math.sqrt(2 * thrust_n / (AIR_RHO * flow_area))
    mdot = AIR_RHO * flow_area * v_exit
    head_kpa = 0.5 * AIR_RHO * v_exit ** 2 / 1000

    row("Thrust", thrust_n, "N")
    row("Fan annulus area", flow_area * 1e6, "mm2")
    row("Fan exit speed", v_exit, "m/s")
    row("Air mass flow", mdot, "kg/s")
    row("Fan pressure head", head_kpa, "kPa")
    row("Pressure rise", head_kpa / 101.3 * 100, "%", "of sea-level pressure")

    # --- diffuser -----------------------------------------------------
    ratio = v_exit / TARGET_V_MS
    exit_id = math.sqrt(4 * flow_area * ratio / math.pi) * 1000
    v_can = mdot / (AIR_RHO * area(CAN_BORE_MM))
    length = (CAN_BORE_MM - DIFFUSER_IN_MM) / 2 / math.tan(math.radians(DIFFUSER_HALF))
    as_built_half = math.degrees(math.atan((101.6 - 76.2) / 2 / 150))

    row("Area ratio for target speed", ratio, "x")
    row("Diffuser exit ID needed", exit_id, "mm", f"for {TARGET_V_MS:.0f} m/s")
    row("Speed in the chosen can", v_can, "m/s", f"{CAN_BORE_MM:.1f} mm bore")
    row("Min diffuser length", length, "mm", f"at {DIFFUSER_HALF:.0f} deg half-angle")
    row("As-built half-angle", as_built_half, "deg", "3-4 in cone over 150 mm")

    # --- combustion ---------------------------------------------------
    stoich = mdot / AFR_PROPANE * 1000
    heat_stoich = stoich * LHV_PROPANE
    phi = PLANNED_G_S / stoich
    heat_planned = PLANNED_G_S * LHV_PROPANE
    dt_planned = heat_planned / (mdot * CP_GAS)
    lean_g_s = stoich * PHI_LEAN_LIMIT
    dt_lean = lean_g_s * LHV_PROPANE / (mdot * CP_GAS)

    row("Stoichiometric fuel flow", stoich, "g/s")
    row("Heat at stoichiometric", heat_stoich, "kW")
    row("Planned fuel flow", PLANNED_G_S, "g/s")
    row("Equivalence ratio, planned", phi, "", "1.0 is stoichiometric")
    row("Heat at planned flow", heat_planned, "kW")
    row("Temp rise at planned flow", dt_planned, "K", f"exit about {20 + dt_planned:.0f} C")
    row("Fuel at the lean limit", lean_g_s, "g/s", f"phi = {PHI_LEAN_LIMIT}")
    row("Temp rise at the lean limit", dt_lean, "K", f"exit about {20 + dt_lean:.0f} C")

    # --- fuel ring ----------------------------------------------------
    p_abs = REG_PSI * PSI_TO_PA + 101325
    rho_gas = p_abs * 0.0441 / (8.314 * 293)
    hole_area = PLANNED_G_S / 1000 / (ORIFICE_CD * math.sqrt(2 * rho_gas * REG_PSI * PSI_TO_PA)) * 1e6
    n_holes = math.ceil(hole_area / (math.pi / 4 * HOLE_DIA_MM ** 2))

    row("Propane density at orifice", rho_gas, "kg/m3", f"{REG_PSI:.0f} psi, 20 C, ideal gas")
    row("Total hole area needed", hole_area, "mm2")
    row("Holes needed", n_holes, f"x {HOLE_DIA_MM:.1f} mm")

    # --- nozzle -------------------------------------------------------
    a_can, a_noz = area(CAN_BORE_MM), area(NOZZLE_BORE_MM)
    v_cold_exit = v_can * a_can / a_noz
    rho_ratio = (273 + 20 + dt_planned) / 293
    v_hot_can = v_can * rho_ratio
    v_hot_exit = v_hot_can * a_can / a_noz

    row("Nozzle exit area", a_noz * 1e6, "mm2")
    row("Nozzle area ratio", a_noz / a_can, "", "of the can bore")
    row("Cold exit speed", v_cold_exit, "m/s", "fan only")
    row("Hot exit speed, ideal", v_hot_exit, "m/s", "at the planned flow")
    row("Ideal momentum gain", v_hot_exit / v_cold_exit, "x",
        "real gain is lower: hot gas backs up the fan")

    # --- flameholder --------------------------------------------------
    bore_area = a_can * 1e6
    for name, w, geom in (("V-gutter ring", 25 * math.sin(math.radians(30)), "ring"),
                          ("Cruciform", 30 * math.sin(math.radians(30)), "cross")):
        blocked = math.pi * 75 * w if geom == "ring" else 2 * 96 * w - w * w
        row(f"{name} blockage", blocked / bore_area * 100, "%", f"{blocked:.0f} mm2 of {bore_area:.0f}")

    width = max(len(r[0]) for r in out)
    print(f"\nEDF afterburner — calculated design point\n{'=' * (width + 34)}")
    for label, value, unit, note in out:
        v = f"{value:>9.3g}" if isinstance(value, float) else f"{value:>9}"
        print(f"{label:<{width}}  {v} {unit:<7} {note}")

    print(f"\n{'!' * 72}")
    print("OPEN QUESTION: the planned mixture is too lean to burn.")
    print(f"  Planned phi is {phi:.2f}; propane will not ignite below about {PHI_LEAN_LIMIT}.")
    print(f"  A uniform mixture needs {lean_g_s:.1f} g/s, not {PLANNED_G_S:.1f} g/s.")
    print("  The design relies on the fuel ring and flameholder sharing a 75 mm diameter,")
    print("  so the mixture at the gutter is locally richer than the duct average.")
    print(f"  If it lights at {lean_g_s:.1f} g/s, expect gas near {20 + dt_lean:.0f} C,")
    print("  which is close to the service limit for 1.5 mm 304 stainless.")
    print('!' * 72)


if __name__ == "__main__":
    main()
