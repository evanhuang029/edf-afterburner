// EDF carrier and thermal break spigot
// Flycolor 64 mm EDF -> 3 in silicone coupler -> stainless diffuser
// All dimensions in mm. Print socket-end down, no supports.
//
// How it holds the fan:
//   - the bellmouth butts against the carrier front face, which takes all the thrust
//   - the two mounting lugs ride in through-slots, which take the motor torque
//   - two M3 set screws stop it backing out during handling
//   - the wire boss rides in a third, wider slot

/* [Fan, measure yours before printing] */
fan_od      = 70.7;   // housing body OD
fit_clear   = 0.5;    // slip-fit clearance added to the bore
lug_w       = 13.0;   // slot width for the mounting lugs
wire_w      = 16.0;   // slot width for the wire boss
slot_z1     = 44.0;   // how far back the slots run

/* [Carrier] */
socket_len  = 48.0;
socket_wall = 5.5;
lead_in     = 1.5;
wall        = 3.5;
spigot_od   = 76.2;  // matches a 3 in silicone coupler
spigot_start= 60.0;
total_len   = 106.0;
bead_od     = 78.6;
bead_z0     = 96.0;
bead_z1     = 102.0;

/* [Flange] */
flange_od   = 110.0;
flange_t    = 6.0;
flange_z0   = 54.0;
chamfer_z0  = 40.0;
bolt_bc     = 96.0;
bolt_d      = 5.2;
n_bolt      = 4;

/* [Set screws] */
set_d       = 3.4;
set_z       = 30.0;

$fn = 160;

socket_id = fan_od + fit_clear;
socket_od = socket_id + 2 * socket_wall;
spigot_id = spigot_od - 2 * wall;

module body() {
  rotate_extrude() polygon([
    [socket_od/2, 0], [socket_od/2, chamfer_z0],
    [flange_od/2, flange_z0], [flange_od/2, flange_z0 + flange_t],
    [spigot_od/2, spigot_start], [spigot_od/2, bead_z0],
    [bead_od/2, bead_z0 + 2], [bead_od/2, bead_z1 - 2],
    [spigot_od/2, bead_z1], [spigot_od/2, total_len],
    [spigot_id/2, total_len], [spigot_id/2, spigot_start - 8],
    [socket_id/2, socket_len],
    [socket_id/2, lead_in], [socket_id/2 + lead_in, 0]
  ]);
}

module thru_slot(w) {
  r_in = socket_id/2 - 6;
  r_out = socket_od/2 + 6;
  translate([(r_in + r_out)/2, 0, (slot_z1 - 2)/2])
    cube([r_out - r_in, w, slot_z1 + 2], center = true);
}

difference() {
  body();
  rotate([0, 0, 0])   thru_slot(lug_w);
  rotate([0, 0, 180]) thru_slot(lug_w);
  rotate([0, 0, 90])  thru_slot(wire_w);
  for (a = [45, 225]) rotate([0, 0, a])
    translate([socket_id/2 - 4, 0, set_z]) rotate([0, 90, 0])
      cylinder(d = set_d, h = socket_wall + 8);
  for (i = [0 : n_bolt - 1]) rotate([0, 0, 45 + i * 360/n_bolt])
    translate([bolt_bc/2, 0, flange_z0 - 1]) cylinder(d = bolt_d, h = flange_t + 4);
}
