import numpy as np, trimesh, math, json

P = dict(
    fan_od=70.7, fit_clear=0.5, socket_len=48.0, wall=3.5, socket_wall=5.5, lead_in=1.5,
    spigot_od=76.2, total_len=106.0, spigot_start=60.0,
    flange_od=110.0, flange_t=6.0, flange_z0=54.0, chamfer_z0=40.0,
    bolt_bc=96.0, bolt_d=5.2, n_bolt=4,
    lug_w=13.0, wire_w=16.0, slot_z1=44.0,
    set_d=3.4, set_z=30.0,
    bead_od=78.6, bead_z0=96.0, bead_z1=102.0,
)
P['socket_id'] = P['fan_od'] + P['fit_clear']
P['socket_od'] = P['socket_id'] + 2 * P['socket_wall']
P['spigot_id'] = P['spigot_od'] - 2 * P['wall']

def profile(p):
    ro, ri = p['socket_od']/2, p['socket_id']/2
    so, si = p['spigot_od']/2, p['spigot_id']/2
    fo, bo = p['flange_od']/2, p['bead_od']/2
    return [
        (ro, 0), (ro, p['chamfer_z0']), (fo, p['flange_z0']), (fo, p['flange_z0']+p['flange_t']),
        (so, p['spigot_start']), (so, p['bead_z0']), (bo, p['bead_z0']+2), (bo, p['bead_z1']-2),
        (so, p['bead_z1']), (so, p['total_len']),
        (si, p['total_len']), (si, p['spigot_start']-8), (ri, p['socket_len']),
        (ri, p['lead_in']), (ri+p['lead_in'], 0),
    ]

def rot(a):
    return trimesh.transformations.rotation_matrix(a, [0, 0, 1], [0, 0, 0])

def slot(p, width, z0, z1, ang):
    """Through-slot in the socket wall: the lug or wire boss slides along it."""
    r_in = p['socket_id']/2 - 6.0
    r_out = p['socket_od']/2 + 6.0
    m = trimesh.creation.box(extents=[r_out - r_in, width, z1 - z0])
    m.apply_translation([(r_out + r_in)/2, 0, (z0 + z1)/2])
    m.apply_transform(rot(ang))
    return m

def radial_hole(p, dia, z, ang, r_from, r_to):
    m = trimesh.creation.cylinder(radius=dia/2, height=r_to - r_from, sections=32)
    m.apply_transform(trimesh.transformations.rotation_matrix(math.pi/2, [0, 1, 0]))
    m.apply_translation([(r_from + r_to)/2, 0, z])
    m.apply_transform(rot(ang))
    return m

def build(p):
    pts = np.array(profile(p), dtype=float)
    pts = np.vstack([pts, pts[:1]])
    body = trimesh.creation.revolve(pts, sections=192)
    cuts = []
    # lug slots at 0 and 180: the mounting lugs stand 5.4 mm off the body, so these go right through
    for a in (0.0, math.pi):
        cuts.append(slot(p, p['lug_w'], -2.0, p['slot_z1'], a))
    # wire boss slot at 90
    cuts.append(slot(p, p['wire_w'], -2.0, p['slot_z1'], math.pi/2))
    # M3 set screws at 45 and 225, bearing on the housing body
    for a in (math.pi/4, math.pi*5/4):
        cuts.append(radial_hole(p, p['set_d'], p['set_z'], a, p['socket_id']/2 - 4, p['socket_od']/2 + 4))
    # flange bolt holes
    for i in range(p['n_bolt']):
        a = math.pi/4 + i*2*math.pi/p['n_bolt']
        h = trimesh.creation.cylinder(radius=p['bolt_d']/2, height=40, sections=32)
        h.apply_translation([math.cos(a)*p['bolt_bc']/2, math.sin(a)*p['bolt_bc']/2, p['flange_z0']+p['flange_t']/2])
        cuts.append(h)
    return trimesh.boolean.difference([body] + cuts, engine='manifold')

m = build(P)
m.export('edf_carrier.stl')
print('carrier  watertight', m.is_watertight, 'cm3', round(m.volume/1000, 1), 'tris', len(m.faces))

# 14 mm test-fit gauge: bore plus all three slots
g = dict(P)
gp = np.array([(P['socket_od']/2, 0), (P['socket_od']/2, 14), (P['socket_id']/2, 14),
               (P['socket_id']/2, P['lead_in']), (P['socket_id']/2 + P['lead_in'], 0),
               (P['socket_od']/2, 0)], dtype=float)
ring = trimesh.creation.revolve(gp, sections=192)
rc = [slot(P, P['lug_w'], -2, 16, 0.0), slot(P, P['lug_w'], -2, 16, math.pi), slot(P, P['wire_w'], -2, 16, math.pi/2)]
ring = trimesh.boolean.difference([ring] + rc, engine='manifold')
ring.export('fit_gauge.stl')
print('gauge    watertight', ring.is_watertight, 'cm3', round(ring.volume/1000, 1))
json.dump(P, open('params.json', 'w'), indent=1)
