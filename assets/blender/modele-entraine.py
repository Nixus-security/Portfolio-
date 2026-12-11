# Modèle 3D « Modèle entraîné sur vos données » (page Services).
# Génère la scène dans Blender, l'enregistre en .blend et l'exporte en GLB pour le site.
# Lancer depuis WSL :
#   "/mnt/c/Program Files/Blender Foundation/Blender 5.1/blender.exe" --background --factory-startup \
#     --python "$(wslpath -w assets/blender/modele-entraine.py)" -- <dossier_sortie_windows> [rendu]
#
# Objets nommés que le site anime : node_<couche>_<k>, doc_<k>, aiguille, loss, val.
# Les matériaux portent les noms des matériaux du site (accent, porcelain, sage, moss, mid, ink, steel, tinted) :
# le site les remplace par les siens pour garder le même rendu.
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from outils_blender import *  # noqa: E402,F403

# ------------------------------------------------------------------ Socle
rbox("socle", (7.6, 2.3, 0.32), (0, 0.1, -0.16), "porcelain", bevel=0.08, seg=4)
rbox("socle_plinthe", (7.3, 2.0, 0.12), (0, 0.1, -0.38), "ink", bevel=0.03)
for i, x in enumerate((-3.4, 3.4)):
    for j, y in enumerate((-0.85, 1.05)):
        cyl(f"pied_{i}{j}", 0.13, 0.12, (x, y, -0.5), "steel", bevel=0.02)
# Rainure de câbles et rail avant.
rbox("rainure", (6.6, 0.12, 0.02), (0, 0.55, 0.005), "sage", bevel=0.01)
cyl("rail", 0.035, 7.2, (0, -1.06, -0.02), "steel", rot=(0, math.pi / 2, 0), verts=24)

# ------------------------------------------------------------------ Réseau : 4 couches, 4-6-6-3 neurones
LAYERS = [4, 6, 6, 3]
XS = [-1.8, -0.6, 0.6, 1.8]
ZC, STEP, NODE_Y = 1.95, 0.56, -0.24
nodes = []
for l, n in enumerate(LAYERS):
    x = XS[l]
    h = (n - 1) * STEP + 0.7
    top = ZC + h / 2
    # Colonne : pilier biseauté, embase tournée, chapeau.
    rbox(f"pilier_{l}", (0.24, 0.24, top), (x, 0.05, top / 2), "porcelain", bevel=0.05, seg=3)
    cyl(f"embase_{l}", 0.26, 0.1, (x, 0.05, 0.05), "moss", bevel=0.02)
    torus(f"bague_{l}", 0.21, 0.025, (x, 0.05, 0.12), "steel", major=48, minor=10)
    sphere(f"chapeau_{l}", 0.1, (x, 0.05, top + 0.04), "moss", seg=24, rings=12)
    # Plaque arrière avec vis.
    rbox(f"dos_{l}", (0.4, 0.05, h - 0.1), (x, 0.2, ZC), "sage", bevel=0.02)
    for s in (-1, 1):
        for zz in (ZC - h / 2 + 0.12, ZC + h / 2 - 0.22):
            cyl(f"vis_{l}_{s}_{zz:.2f}", 0.025, 0.03, (x + s * 0.14, 0.17, zz), "steel", rot=(math.pi / 2, 0, 0), verts=12)
    for k in range(n):
        z = ZC + (k - (n - 1) / 2) * STEP
        # Bras qui porte le neurone, collerette, neurone.
        cyl(f"bras_{l}_{k}", 0.035, 0.22, (x, NODE_Y + 0.13, z), "ink", rot=(math.pi / 2, 0, 0), verts=16)
        torus(f"collerette_{l}_{k}", 0.17, 0.03, (x, NODE_Y + 0.02, z), "steel", rot=(math.pi / 2, 0, 0), major=36, minor=8)
        sphere(f"node_{l}_{k}", 0.15, (x, NODE_Y, z), "tinted")
        nodes.append((l, k, Vector((x, NODE_Y, z))))

# Connexions : arcs qui s'avancent vers le spectateur.
paths = []
for l in range(len(LAYERS) - 1):
    for (la, _, a) in [n for n in nodes if n[0] == l]:
        for (lb, _, b) in [n for n in nodes if n[0] == l + 1]:
            a2 = a + Vector((0.16, -0.02, 0))
            b2 = b - Vector((0.16, 0.02, 0))
            bulge = Vector((0, -0.18 - 0.05 * abs(a.z - b.z), 0))
            paths.append([(a2, a2, a2 + Vector((0.35, 0, 0)) + bulge), (b2, b2 - Vector((0.35, 0, 0)) + bulge, b2)])
tubes("liens", paths, 0.009, "mid", res=8)

# ------------------------------------------------------------------ Entrée : bac de documents
TRAY = Vector((-3.05, -0.15, 0.0))
rbox("bac", (1.0, 1.3, 0.1), TRAY + Vector((0, 0, 0.05)), "sage", bevel=0.03)
for s in (-1, 1):
    rbox(f"bac_bord_{s}", (0.06, 1.3, 0.22), TRAY + Vector((s * 0.5, 0, 0.13)), "sage", bevel=0.02)
rbox("bac_fond", (1.0, 0.06, 0.3), TRAY + Vector((0, 0.65, 0.17)), "sage", bevel=0.02)


def sheet(name, loc, rz, mat="porcelain"):
    # Feuille à coin corné : profil extrudé finement.
    me = bpy.data.meshes.new(name)
    w, h, c = 0.36, 0.5, 0.1
    pts = [(-w, -h), (w, -h), (w, h - c), (w - c, h), (-w, h)]
    verts = [(x, y, 0) for x, y in pts] + [(x, y, 0.012) for x, y in pts]
    n = len(pts)
    faces = [list(range(n))[::-1], list(range(n, 2 * n))] + [[i, (i + 1) % n, n + (i + 1) % n, n + i] for i in range(n)]
    me.from_pydata(verts, [], faces)
    obj = bpy.data.objects.new(name, me)
    obj.location = loc
    obj.rotation_euler = (0, 0, rz)
    return link(obj, mat, smooth=False)


for i in range(9):
    sheet(f"pile_{i}", TRAY + Vector((0.02 * math.sin(i * 1.7), 0.02 * math.cos(i * 2.3), 0.11 + i * 0.016)), 0.06 * math.sin(i * 2.1), "porcelain" if i % 3 else "mid")
for i in range(4):
    sheet(f"doc_{i}", TRAY + Vector((0, 0, 0.26 + i * 0.016)), 0.0, "accent" if i == 0 else "porcelain")

# Câble d'entrée : du bac au premier neurone du bas, et de la dernière couche à la jauge.
first = [n for n in nodes if n[0] == 0][0][2]
last = [n for n in nodes if n[0] == 3][1][2]
GAUGE = Vector((3.1, -0.05, 1.05))
tubes(
    "cables",
    [
        smooth_path([TRAY + Vector((0.3, 0.6, 0.15)), Vector((-2.4, 0.55, 0.02)), Vector((-1.95, 0.3, 0.05)), first + Vector((-0.1, 0.24, -0.2))]),
        smooth_path([last + Vector((0.12, 0.24, 0)), Vector((2.3, 0.35, 1.0)), GAUGE + Vector((-0.35, 0.2, -0.1))]),
    ],
    0.03,
    "moss",
    res=16,
)

# ------------------------------------------------------------------ Sortie : jauge de précision
cyl("jauge_pied", 0.32, 0.12, (GAUGE.x, GAUGE.y + 0.1, 0.06), "moss", bevel=0.03)
cyl("jauge_tige", 0.05, GAUGE.z - 0.1, (GAUGE.x, GAUGE.y + 0.1, (GAUGE.z - 0.1) / 2 + 0.05), "steel", verts=16)
dial = cyl("jauge_cadran", 0.58, 0.1, GAUGE, "porcelain", rot=(math.pi / 2, 0, 0), verts=96, bevel=0.02)
torus("jauge_lunette", 0.6, 0.045, GAUGE + Vector((0, -0.04, 0)), "steel", rot=(math.pi / 2, 0, 0), major=96, minor=16)
# Graduations sur 240° : une sur cinq plus longue, zone haute en accent.
for i in range(41):
    a = math.radians(-120 + i * 6)
    long = i % 5 == 0
    L = 0.12 if long else 0.06
    r = 0.47 - L / 2
    rbox(
        f"grad_{i}",
        (0.018 if long else 0.012, 0.01, L),
        GAUGE + Vector((math.sin(a) * r, -0.06, math.cos(a) * r)),
        "accent" if i >= 33 else "ink",
        bevel=0.003,
        seg=1,
        rot=(0, a, 0),
    )
# Aiguille : origine au pivot pour tourner autour de l'axe Y (vers le spectateur).
needle = mesh_from(bpy.ops.mesh.primitive_cube_add, "aiguille", size=1)
needle.data.transform(Matrix.Diagonal((0.03, 0.015, 0.42, 1)))
needle.data.transform(Matrix.Translation((0, 0, 0.16)))
needle.location = GAUGE + Vector((0, -0.08, 0))
needle.rotation_euler = (0, math.radians(-60), 0)
link(needle, "accent")
cyl("aiguille_moyeu", 0.06, 0.06, GAUGE + Vector((0, -0.09, 0)), "ink", rot=(math.pi / 2, 0, 0), verts=24, bevel=0.01)

# ------------------------------------------------------------------ Pupitre avant : courbes d'erreur (entraînement, validation)
panel = rbox("pupitre", (4.4, 0.07, 0.62), (0, -1.25, -0.2), "ink", bevel=0.02, rot=(math.radians(-58), 0, 0))
rbox("pupitre_cadre", (4.55, 0.05, 0.74), (0, 0.03, 0), "steel", bevel=0.015, parent=panel)
FRONT = -0.045
for i in range(9):
    rbox(f"grille_v_{i}", (0.006, 0.004, 0.5), (-1.9 + i * 0.475, FRONT, 0.0), "moss", bevel=0.001, seg=1, parent=panel)
for i in range(5):
    rbox(f"grille_h_{i}", (3.9, 0.004, 0.006), (0, FRONT, -0.24 + i * 0.12), "moss", bevel=0.001, seg=1, parent=panel)


def courbe(name, base, amp, tau, wobble, mat):
    pts = [Vector((-1.9 + i * 0.2, FRONT - 0.01, base + amp * math.exp(-i / tau) + wobble * math.sin(i * 1.9) * math.exp(-i / 8))) for i in range(20)]
    return tubes(name, [smooth_path(pts)], 0.018, mat, res=8, parent=panel)


courbe("val", -0.17, 0.4, 3.4, 0.02, "mid")
courbe("loss", -0.22, 0.44, 2.6, 0.0, "tinted")

# ------------------------------------------------------------------ Sauvegarde, export, rendu de contrôle
save_and_export("modele-entraine")
if RENDER:
    render_preview("modele-entraine", (0.0, -15.5, 4.6), (80, 0, 0))
