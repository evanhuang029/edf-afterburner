t = open('template.html').read()
for k, f in [('/*CADMESH*/', 'carrier_mesh.js'), ('/*PARTS*/', 'parts.js'), ('/*DIMS*/', 'dims.js'),
             ('/*DETAIL*/', 'detail.js'), ('/*APP*/', 'app.js'), ('/*FLOW*/', 'flow.js'), ('/*ALTS*/', 'alts.js')]:
    assert k in t, k
    t = t.replace(k, open(f).read())
open('index.html', 'w').write(t)
print('built', len(t), 'bytes')
