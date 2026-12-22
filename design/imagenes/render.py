"""Imágenes de la portada. Uso:
blender -b --factory-startup -P render.py -- <movil|torre> <texturas> <salida.png> [muestras] [escala %]
"""
import bpy, bmesh, math, random, sys
from mathutils import Vector, Euler

arg = sys.argv[sys.argv.index("--") + 1:]
que, tex, salida = arg[:3]
muestras = int(arg[3]) if len(arg) > 3 else 64
escala = int(arg[4]) if len(arg) > 4 else 50

bpy.ops.wm.read_factory_settings(use_empty=True)
esc = bpy.context.scene
esc.render.engine = "CYCLES"
pref = bpy.context.preferences.addons["cycles"].preferences
for tipo in ("OPTIX", "CUDA"):
    try:
        pref.compute_device_type = tipo
        pref.get_devices()
        for d in pref.devices:
            d.use = d.type == tipo
        esc.cycles.device = "GPU"
        break
    except TypeError:
        pass
esc.cycles.samples = muestras
esc.cycles.use_denoising = True
esc.render.film_transparent = True
esc.render.resolution_percentage = escala
esc.render.image_settings.file_format = "PNG"
esc.render.image_settings.color_mode = "RGBA"
esc.view_settings.view_transform = "Standard"
esc.render.filepath = salida
esc.world = bpy.data.worlds.new("m")
esc.world.use_nodes = True
fondo = next(n for n in esc.world.node_tree.nodes if n.type == "BACKGROUND")


def lin(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c] + [1]


def material(nombre, color, rug=.6, metal=0, imagen=None, emite=False):
    m = bpy.data.materials.new(nombre)
    m.use_nodes = True
    n = next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    n.inputs["Base Color"].default_value = lin(color)
    n.inputs["Roughness"].default_value = rug
    n.inputs["Metallic"].default_value = metal
    if imagen:
        t = m.node_tree.nodes.new("ShaderNodeTexImage")
        t.image = bpy.data.images.load(f"{tex}/{imagen}")
        m.node_tree.links.new(t.outputs[0], n.inputs["Emission Color" if emite else "Base Color"])
        if emite:
            n.inputs["Emission Strength"].default_value = 1
    return m


def objeto(nombre, malla, *mats):
    o = bpy.data.objects.new(nombre, malla)
    esc.collection.objects.link(o)
    for m in mats:
        if m.name not in malla.materials:
            malla.materials.append(m)
    return o


def luz(pos, mira, w, h, fuerza, color="#ffffff"):
    d = bpy.data.lights.new("l", "AREA")
    d.shape, d.size, d.size_y, d.energy = "RECTANGLE", w, h, fuerza
    d.color = lin(color)[:3]
    o = objeto("l", d)
    o.location = pos
    o.rotation_euler = (Vector(mira) - Vector(pos)).to_track_quat("-Z", "Y").to_euler()


def camara(pos, mira, foco, ancho, alto):
    c = bpy.data.cameras.new("c")
    c.lens = foco
    o = objeto("c", c)
    o.location = pos
    o.rotation_euler = (Vector(mira) - Vector(pos)).to_track_quat("-Z", "Y").to_euler()
    esc.camera = o
    esc.render.resolution_x, esc.render.resolution_y = ancho, alto


def contorno(w, h, r, n=16):
    pts = []
    for cx, cy, a0 in ((w/2-r, h/2-r, 0), (-w/2+r, h/2-r, 90), (-w/2+r, -h/2+r, 180), (w/2-r, -h/2+r, 270)):
        for i in range(n + 1):
            a = math.radians(a0 + 90 * i / n)
            pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    return pts


def losa(w, h, r, z0, z1, uv=False):
    bm = bmesh.new()
    f = bm.faces.new([bm.verts.new((x, y, z0)) for x, y in contorno(w, h, r)])
    if z1 != z0:
        g = bmesh.ops.extrude_face_region(bm, geom=[f])["geom"]
        bmesh.ops.translate(bm, vec=(0, 0, z1 - z0), verts=[v for v in g if isinstance(v, bmesh.types.BMVert)])
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if uv:
        capa = bm.loops.layers.uv.new()
        for cara in bm.faces:
            for l in cara.loops:
                l[capa].uv = (l.vert.co.x / w + .5, l.vert.co.y / h + .5)
    me = bpy.data.meshes.new("losa")
    bm.to_mesh(me)
    bm.free()
    return me


if que == "movil":
    # Unidades: 1 = 1 cm. Todo cuelga de un vacío para inclinarlo de una vez.
    eje = objeto("eje", None) if False else bpy.data.objects.new("eje", None)
    esc.collection.objects.link(eje)
    cuerpo = objeto("cuerpo", losa(7.3, 14.95, 1.15, -.4, .4), material("metal", "#8b979d", .28, 1))
    b = cuerpo.modifiers.new("b", "BEVEL")
    b.width, b.segments, b.limit_method = .13, 5, "ANGLE"
    cristal = objeto("cristal", losa(7.08, 14.73, 1.05, .4, .412), material("negro", "#05080a", .12))
    panta = objeto("pantalla", losa(6.78, 14.04, .86, .4135, .4135, True), material("pantalla", "#000000", .25, imagen="pantalla.png", emite=True))
    botones = [objeto("b", losa(.12, l, .05, -.13, .13), cuerpo.data.materials[0]) for l in (1.7, .9, .9)]
    for o, (x, y) in zip(botones, ((3.68, 2.4), (-3.68, 3.2), (-3.68, 2))):
        o.location = (x, y, 0)
    for o in [cuerpo, cristal, panta, *botones]:
        o.parent = eje
    eje.rotation_euler = Euler((math.radians(-16), math.radians(-27), math.radians(-13)))
    fondo.inputs[0].default_value = lin("#1238a8")
    fondo.inputs[1].default_value = .5
    luz((-16, 6, -1), (0, 0, 0), 5, 18, 2600)
    luz((12, 10, -3), (0, 0, 0), 3, 18, 3200, "#9db2ff")
    camara((0, 0, 40), (0, 0, 0), 78, 1500, 1900)
else:
    # Unidades: 1 = 10 cm. Una torre de papeles que nadie ha tenido tiempo de mirar.
    random.seed(11)
    blanco = [material(f"p{i}", c, .75) for i, c in enumerate(("#f6f8f9", "#e6ebee", "#dbe3f3", "#f1f3f4"))]
    carpeta = [material("c0", "#1c2b33", .5), material("c1", "#566770", .5)]
    azul = [material("a0", "#1238a8", .5), material("a1", "#7f9bff", .5)]

    def hoja(w, h, g, caida=0, onda=0, uv=False):
        bm = bmesh.new()
        capa = bm.loops.layers.uv.new()
        nx, ny = 12, 16
        def z(x, y):
            borde = max(0, x / w + .5 - .55)
            return -caida * borde ** 2 + onda * math.sin(x * 2.2 + y * 1.3)
        v = [[bm.verts.new(((i/nx-.5)*w, (j/ny-.5)*h, z((i/nx-.5)*w, (j/ny-.5)*h))) for i in range(nx+1)] for j in range(ny+1)]
        for j in range(ny):
            for i in range(nx):
                f = bm.faces.new((v[j][i], v[j][i+1], v[j+1][i+1], v[j+1][i]))
                f.smooth = True
                for l, (a, c) in zip(f.loops, ((i, j), (i+1, j), (i+1, j+1), (i, j+1))):
                    l[capa].uv = (a / nx, c / ny)
        me = bpy.data.meshes.new("hoja")
        bm.to_mesh(me)
        bm.free()
        return me

    def poner(malla, mat, x, y, z, giro, grosor, inc=(0, 0)):
        o = objeto("h", malla, mat)
        o.location, o.rotation_euler = (x, y, z), (inc[0], inc[1], giro)
        s = o.modifiers.new("s", "SOLIDIFY")
        s.thickness = grosor
        return o

    normales = [[(m := hoja(2.1, 2.97, .01, onda=o)), m.materials.append(mat)][0] for mat in blanco for o in (0, .006, -.006)]
    caidas = [[(m := hoja(2.1, 2.97, .01, caida=c)), m.materials.append(mat)][0] for mat in blanco for c in (.5, .9, 1.4)]
    tapas = [[(m := hoja(2.26, 3.12, .02)), m.materials.append(mat)][0] for mat in carpeta]
    banderas = [[(m := hoja(.42, .13, .004, caida=.05)), m.materials.append(mat)][0] for mat in azul]
    z, n, giro_base = .01, 0, 0
    while z < 8.2:
        if n % 34 == 0:
            giro_base = random.uniform(-.2, .2)
            dx, dy = random.uniform(-.16, .16), random.uniform(-.1, .1)
        lx = .26 * math.sin(z * .8) + dx
        ly = .12 * math.sin(z * .6 + 1) + dy
        if n % 34 in (0, 33) and n % 3:
            m = tapas[(n // 34) % 2]
            poner(m, m.materials[0], lx, ly, z, giro_base, .022)
            z += .034
        elif random.random() < .055:
            m = random.choice(caidas)
            poner(m, m.materials[0], lx + random.choice((-1, 1)) * .1, ly, z, giro_base + random.choice((0, math.pi)) + random.uniform(-.5, .5), .008)
            z += .016
        else:
            m = random.choice(normales)
            poner(m, m.materials[0], lx + random.gauss(0, .035), ly + random.gauss(0, .035), z, giro_base + random.gauss(0, .035), .011)
            z += .0165
        if random.random() < .07:
            m = random.choice(banderas)
            lado = random.choice((-1, 1, 1))
            poner(m, m.materials[0], lx + lado * 1.16, ly + random.uniform(-1.3, .6), z - .006, 0 if lado > 0 else math.pi, .004)
        n += 1
    arriba = hoja(2.1, 2.97, .01, caida=.5, onda=.012)
    papel = material("albaran", "#ffffff", .75, imagen="papel.png")
    arriba.materials.append(papel)
    poner(arriba, papel, .1, -.05, z + .02, .2, .008)

    bpy.ops.mesh.primitive_plane_add(size=80)
    suelo = bpy.context.object
    suelo.is_shadow_catcher = True
    fondo.inputs[0].default_value = lin("#e9edef")
    fondo.inputs[1].default_value = .55
    luz((-9, -7, 15), (0, 0, 4), 5, 5, 1500)
    luz((10, -6, 6), (0, 0, 4), 4, 9, 260, "#c9d4fb")
    camara((4.6, -15.5, 13.2), (0, 0, 4.35), 58, 1500, 2000)

bpy.ops.render.render(write_still=True)
