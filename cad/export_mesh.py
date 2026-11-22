import numpy as np, trimesh, base64, json, importlib.util
spec = importlib.util.spec_from_file_location("m", "model.py")
src = open('model.py').read().split("m = build(P)")[0]
ns = {}
exec(src, ns)
P, build = ns['P'], ns['build']

m = build(P)
m.merge_vertices()
# axis: STL +Z -> three.js +X ; scale mm -> units (1 unit = 10 mm)
R = trimesh.transformations.rotation_matrix(np.pi/2, [0,1,0])
m.apply_transform(R)
m.apply_scale(0.1)
# after rotating about Y, +Z maps to +X; make the part run 0..len along +X
m.apply_translation([-m.bounds[0][0], 0, 0])
v = m.vertices.astype(np.float64)
f = m.faces.astype(np.uint32)
lo, hi = v.min(axis=0), v.max(axis=0)
rng = (hi - lo); rng[rng == 0] = 1.0
q = np.round((v - lo) / rng * 65535.0).astype(np.uint16)
assert f.max() < 65536, f.max()
out = dict(
    lo=[round(x, 5) for x in lo.tolist()],
    rng=[round(x, 5) for x in rng.tolist()],
    nv=int(len(v)), nf=int(len(f)),
    pos=base64.b64encode(q.tobytes()).decode(),
    idx=base64.b64encode(f.astype(np.uint16).tobytes()).decode(),
)
js = "window.CADMESH = window.CADMESH || {};\nwindow.CADMESH.carrier = " + json.dumps(out, separators=(',', ':')) + ";\n"
open('carrier_mesh.js','w').write(js)
print('verts', len(v), 'faces', len(f), 'js bytes', len(js))
print('bounds units', np.round(m.bounds, 3).tolist())
