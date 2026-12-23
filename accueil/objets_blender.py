# Les cinq objets 3D de l'accueil (message, e-mail, facture, agenda, colis), même matière que les billes.
# /Applications/Blender.app/Contents/MacOS/Blender -b -P objets_blender.py -- <dossier de sortie> [taille] [échantillons] [noms…]
import bpy, sys, math, os
from mathutils import Vector
a = sys.argv[sys.argv.index('--') + 1:]
SORTIE, TAILLE, ECH, NOMS = a[0], int(a[1]) if len(a) > 1 else 560, int(a[2]) if len(a) > 2 else 96, a[3:]
os.makedirs(SORTIE, exist_ok=True)

def lin(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c] + [1]

def matiere(nom, h, rug=.32, vernis=.35):
    m = bpy.data.materials.new(nom); m.use_nodes = True
    p = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    p.inputs['Base Color'].default_value = lin(h); p.inputs['Roughness'].default_value = rug
    for k, v in (('Coat Weight', vernis), ('Coat Roughness', .12), ('Subsurface Weight', .0)):
        if k in p.inputs: p.inputs[k].default_value = v
    return m

def vide():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.samples = ECH; s.cycles.use_denoising = True
    try:
        pr = bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type = 'METAL'; pr.get_devices()
        for d in pr.devices: d.use = True
        s.cycles.device = 'GPU'
    except Exception as e: print('CPU', e)
    s.render.film_transparent = True; s.render.resolution_x = s.render.resolution_y = TAILLE
    s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA'
    s.view_settings.view_transform = 'Standard'
    w = bpy.data.worlds.new('m'); s.world = w; w.use_nodes = True
    f = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); f.inputs[0].default_value = lin('#DCE5FA'); f.inputs[1].default_value = .62
    def lampe(pos, force, taille, coul):
        l = bpy.data.lights.new('l', 'AREA'); l.energy = force; l.size = taille; l.color = lin(coul)[:3]
        o = bpy.data.objects.new('l', l); o.location = pos; s.collection.objects.link(o)
        o.rotation_euler = (Vector((0, 0, .8)) - Vector(pos)).to_track_quat('-Z', 'Y').to_euler()
    lampe((-3.4, -4.2, 5.4), 330, 2.6, '#FFFFFF'); lampe((4.6, -2.4, 2.2), 70, 4, '#C6D4FF'); lampe((1.2, 4.5, 3.4), 110, 3, '#FFE9C2')
    c = bpy.data.cameras.new('c'); c.lens = 118; o = bpy.data.objects.new('c', c); s.collection.objects.link(o); s.camera = o
    o.location = (0, -10.4, 3.1); o.rotation_euler = (Vector((0, 0, 1.0)) - o.location).to_track_quat('-Z', 'Y').to_euler()
    return s

def lisse(o, biseau=0, seg=6):
    if biseau:
        b = o.modifiers.new('b', 'BEVEL'); b.width = biseau; b.segments = seg; b.limit_method = 'ANGLE'; b.angle_limit = math.radians(40)
    for p in o.data.polygons: p.use_smooth = True
    n = o.modifiers.new('n', 'WEIGHTED_NORMAL'); n.keep_sharp = True
    return o

def profil(pts, ep, m, biseau=.06, pos=(0, 0, 0), rot=(0, 0, 0), parent=None):
    """Forme dessinée de face (x, z), épaisseur ep selon y."""
    n = len(pts); v = [(x, -ep / 2, z) for x, z in pts] + [(x, ep / 2, z) for x, z in pts]
    f = [list(range(n)), list(range(2 * n - 1, n - 1, -1))] + [[i, i + n, (i + 1) % n + n, (i + 1) % n] for i in range(n)]
    me = bpy.data.meshes.new('p'); me.from_pydata(v, [], f); me.update()
    o = bpy.data.objects.new('p', me); bpy.context.scene.collection.objects.link(o)
    bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT'); o.select_set(False)
    o.data.materials.append(m); o.location = pos; o.rotation_euler = rot; o.parent = parent
    return lisse(o, biseau)

def arrondi(l, h, r, x0=0, z0=0, n=14):
    p = []
    for cx, cz, d in ((l / 2 - r, h / 2 - r, 0), (-l / 2 + r, h / 2 - r, 90), (-l / 2 + r, -h / 2 + r, 180), (l / 2 - r, -h / 2 + r, 270)):
        for i in range(n + 1):
            t = math.radians(d + 90 * i / n); p.append((x0 + cx + r * math.cos(t), z0 + cz + r * math.sin(t)))
    return p

def boule(r, m, pos, parent=None, ech=(1, 1, 1)):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, segments=48, ring_count=28, location=pos); o = bpy.context.object
    o.data.materials.append(m); o.parent = parent; o.scale = ech
    for p in o.data.polygons: p.use_smooth = True
    return o

def groupe(rz=0, rx=0):
    g = bpy.data.objects.new('g', None); bpy.context.scene.collection.objects.link(g); g.rotation_euler = (math.radians(rx), 0, math.radians(rz)); return g

def bulle():
    g = groupe(20); bleu, blanc = matiere('bleu', '#3550B8'), matiere('blanc', '#F6F8FF')
    l, h, r = 2.3, 1.5, .52; c = arrondi(l, h, r, 0, 1.07)
    # La pointe remplace l'arrondi du bas à gauche.
    q = [p for p in c if not (p[0] < -l / 2 + r and p[1] < 1.07 - h / 2 + r)]
    i = next(k for k, p in enumerate(q) if p[1] < 1.07 - h / 2 + r + .001 and p[0] > 0)
    q[i:i] = [(-l / 2, 1.07 - h / 2 + r), (-l / 2 + .02, .62), (-l / 2 - .06, .3), (-l / 2 - .14, .1), (-l / 2 - .1, .03), (-l / 2 + .12, .06), (-l / 2 + .42, .2), (-l / 2 + .7, .315)]
    profil(q, .62, bleu, .13, parent=g)
    for x in (-.55, 0, .55): boule(.2, blanc, (x, -.3, 1.08), g)

def enveloppe():
    g = groupe(-20); blanc, pale, bleu = matiere('blanc', '#F6F8FF'), matiere('pale', '#C3D1F4'), matiere('bleu', '#3550B8')
    profil(arrondi(2.4, 1.6, .16, 0, .82), .34, blanc, .07, parent=g)
    profil([(-1.12, 1.55), (1.12, 1.55), (.14, .72), (.05, .67), (-.05, .67), (-.14, .72)], .1, pale, .04, pos=(0, -.2, 0), parent=g)
    boule(.2, bleu, (0, -.27, .76), g, (1, .55, 1))

def facture():
    g = groupe(17); blanc, bleu, pale = matiere('blanc', '#F9FAFF'), matiere('bleu', '#3550B8'), matiere('pale', '#B9C8EF')
    L, H, n = 1.5, 2.15, 60
    courbe = lambda z: .16 * math.sin((z / H) * math.pi * 1.55 + .3) - .05 + (.38 * max(0, z / H - .78) ** 1.4 * 3)
    dents = 7; v, f = [], []; m = dents * 4
    for i in range(n + 1):
        for j in range(m + 1):
            x = -L / 2 + L * j / m; t = i / n; bas = .1 * (1 - abs(((j / m * dents) % 1) * 2 - 1)); z = bas * (1 - t) + H * t
            v.append((x, courbe(z), z))
    for i in range(n):
        for j in range(m):
            k = i * (m + 1) + j; f.append((k, k + 1, k + m + 2, k + m + 1))
    me = bpy.data.meshes.new('f'); me.from_pydata(v, [], f); me.update(); o = bpy.data.objects.new('f', me); bpy.context.scene.collection.objects.link(o)
    o.data.materials.append(blanc); o.parent = g; s = o.modifiers.new('s', 'SOLIDIFY'); s.thickness = .055; s.offset = 0
    b = o.modifiers.new('b', 'BEVEL'); b.width = .018; b.segments = 3; b.limit_method = 'ANGLE'
    for p in me.polygons: p.use_smooth = True
    def ligne(x, z, l, m, h=.1):
        pente = math.atan((courbe(z + .02) - courbe(z - .02)) / .04)
        profil(arrondi(l, h, h / 2 - .002, 0, 0), .07, m, .02, pos=(x, courbe(z) - .04, z), rot=(-pente, 0, 0), parent=g)
    ligne(-.3, 1.72, .6, bleu, .17)
    for z in (1.36, 1.12, .88): ligne(-.22, z, .76, pale); ligne(.46, z, .26, pale)
    ligne(.32, .52, .54, bleu, .17)

def agenda():
    g = groupe(-15); blanc, bleu, pale = matiere('blanc', '#F6F8FF'), matiere('bleu', '#3550B8'), matiere('pale', '#C3D1F4')
    profil(arrondi(1.9, 1.86, .24, 0, .95), .42, blanc, .08, parent=g)
    p = [q for q in arrondi(1.94, 1.9, .26, 0, .95) if q[1] > 1.3]; p = sorted([q for q in p if q[0] > 0], key=lambda q: q[1]) + sorted([q for q in p if q[0] <= 0], key=lambda q: -q[1])
    profil([(.97, 1.36)] + p + [(-.97, 1.36)], .47, bleu, .05, parent=g)
    for x in (-.46, .46):
        bpy.ops.mesh.primitive_torus_add(major_radius=.17, minor_radius=.05, major_segments=40, minor_segments=16, location=(x, -.1, 1.9), rotation=(0, math.pi / 2, 0)); o = bpy.context.object; o.data.materials.append(blanc); o.parent = g
        for q in o.data.polygons: q.use_smooth = True
    for i, z in enumerate((1.05, .72, .39)):
        for j, x in enumerate((-.6, -.2, .2, .6)): boule(.115, bleu if (i, j) == (1, 2) else pale, (x, -.22, z), g, (1, .6, 1))

def colis():
    g = groupe(33); carton, bleu, blanc = matiere('carton', '#C3D1F4'), matiere('bleu', '#3550B8'), matiere('blanc', '#F6F8FF')
    def pave(l, p, h, pos, m, b):
        bpy.ops.mesh.primitive_cube_add(size=1, location=pos); o = bpy.context.object; o.scale = (l, p, h); bpy.ops.object.transform_apply(location=False, rotation=False, scale=True); o.data.materials.append(m); o.parent = g; return lisse(o, b)
    pave(1.72, 1.5, 1.34, (0, 0, .67), carton, .07); pave(.36, 1.53, 1.37, (0, 0, .67), bleu, .06)
    pave(.52, .04, .34, (-.52, -.76, .34), blanc, .03)

for nom, f in (('bulle', bulle), ('enveloppe', enveloppe), ('facture', facture), ('agenda', agenda), ('colis', colis)):
    if NOMS and nom not in NOMS: continue
    s = vide(); f(); s.render.filepath = os.path.join(SORTIE, nom + '.png'); bpy.ops.render.render(write_still=True)
