# Modèle 3D « IA locale installée chez vous » (page Services) : une tour serveur ouverte sur le côté,
# posée dans un périmètre clôturé gradué, avec un NAS. Les données tournent autour sans sortir du périmètre.
# Lancer depuis WSL :
#   "/mnt/c/Program Files/Blender Foundation/Blender 5.1/blender.exe" --background --factory-startup \
#     --python "$(wslpath -w assets/blender/modele-serveur.py)" -- <dossier_sortie_windows> [rendu]
#
# Objets nommés que le site anime : fan_<k> (hélices, axe Z local), led_<k> (voyants).
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from outils_blender import *  # noqa: E402,F403
import bmesh  # noqa: E402

TAU = math.tau
FANS = []


def empty(name, loc=(0, 0, 0), rot=(0, 0, 0), parent=None):
    e = bpy.data.objects.new(name, None)
    e.location = loc
    e.rotation_euler = rot
    col.objects.link(e)
    if parent:
        e.parent = parent
    return e


def fan(name, size, loc, rot, parent, blades=7, frame=True):
    """Ventilateur : cadre carré percé (booléen), hélice nommée fan_<k> qui tourne autour de son axe Z local."""
    holder = empty(name + "_support", loc, rot, parent)
    r = size * 0.46
    if frame:
        f = rbox(name + "_cadre", (size, size, size * 0.22), (0, 0, 0), "ink", bevel=size * 0.04, seg=2, parent=holder)
        cut(f, [cutter_cyl(name + "_trou", r, size, (0, 0, 0), verts=48)])
        for sx in (-1, 1):
            for sy in (-1, 1):
                cyl(f"{name}_vis_{sx}{sy}", size * 0.03, size * 0.24, (sx * size * 0.4, sy * size * 0.4, 0), "steel", verts=12, parent=holder)
        # Croisillon arrière qui tient le moteur.
        for k in range(3):
            a = k * TAU / 3 + 0.3
            arm = rbox(f"{name}_bras_{k}", (r * 1.9, size * 0.03, size * 0.03), (0, 0, size * 0.09), "ink", bevel=0.003, seg=1, rot=(0, 0, a), parent=holder)
            arm.location = (math.cos(a) * r * 0.5, math.sin(a) * r * 0.5, size * 0.09)
    rotor = empty(name, (0, 0, 0), (0, 0, 0), holder)
    FANS.append(rotor)
    cyl(name + "_moyeu", r * 0.34, size * 0.18, (0, 0, 0), "porcelain", verts=32, bevel=size * 0.02, parent=rotor)
    for k in range(blades):
        a = k * TAU / blades
        b = rbox(f"{name}_pale_{k}", (r * 0.66, size * 0.2, size * 0.012), (0, 0, 0), "sage", bevel=size * 0.006, seg=1, parent=rotor)
        b.location = (math.cos(a) * r * 0.6, math.sin(a) * r * 0.6, 0)
        b.rotation_euler = (0.5, 0, a)
    return holder


# ------------------------------------------------------------------ Socle rond et périmètre clôturé gradué
R = 2.7
cyl("socle", R, 0.3, (0, 0, -0.15), "porcelain", verts=128, bevel=0.06)
cyl("socle_plinthe", R - 0.1, 0.12, (0, 0, -0.36), "ink", verts=128, bevel=0.02)
cyl("socle_dessus", R - 0.35, 0.02, (0, 0, 0.005), "sage", verts=128)
for i in range(120):
    a = i * TAU / 120
    long = i % 5 == 0
    L = 0.2 if long else 0.1
    rr = R - 0.2 - L / 2
    rbox(f"grad_{i}", (L, 0.018 if long else 0.012, 0.012), (math.cos(a) * rr, math.sin(a) * rr, 0.012), "moss", bevel=0.002, seg=1, rot=(0, 0, a))
# Clôture : poteaux tournés et deux lisses.
POSTS = 16
post_profile = [(0.05, 0), (0.05, 0.03), (0.032, 0.05), (0.028, 0.62), (0.04, 0.64), (0.04, 0.68), (0.02, 0.72), (0, 0.73)]
for i in range(POSTS):
    a = i * TAU / POSTS + TAU / 64
    me = bpy.data.meshes.new(f"poteau_{i}")
    bm = bmesh.new()
    prev = None
    for k, (pr, pz) in enumerate(post_profile):
        ring = [bm.verts.new((math.cos(t * TAU / 24) * pr, math.sin(t * TAU / 24) * pr, pz)) for t in range(24)]
        if prev:
            for t in range(24):
                bm.faces.new((prev[t], prev[(t + 1) % 24], ring[(t + 1) % 24], ring[t]))
        prev = ring
    bm.to_mesh(me)
    bm.free()
    obj = bpy.data.objects.new(f"poteau_{i}", me)
    obj.location = (math.cos(a) * (R - 0.12), math.sin(a) * (R - 0.12), 0)
    link(obj, "steel")
torus("lisse_haute", R - 0.12, 0.022, (0, 0, 0.66), "accent", major=192, minor=12)
torus("lisse_basse", R - 0.12, 0.014, (0, 0, 0.34), "steel", major=192, minor=10)

# ------------------------------------------------------------------ Tour : coque ouverte côté +X, tournée vers la caméra
tour = empty("tour", (-0.3, 0.2, 0), (0, 0, math.radians(-50)))
W, D, H, Z0, T = 1.2, 1.6, 2.3, 0.14, 0.06  # largeur, profondeur, hauteur, garde au sol, épaisseur
ZC = Z0 + H / 2
shell = rbox("coque", (W, D, H), (0, 0, ZC), "porcelain", bevel=0.05, seg=3, parent=tour)
cut(
    shell,
    [
        cutter_box("coque_vide", (W - 2 * T, D - 2 * T, H - 2 * T), (0, 0, ZC)),
        cutter_box("coque_fenetre", (0.3, D - 0.3, H - 0.4), (W / 2, 0, ZC)),
        # Façade : grande ouverture derrière la grille.
        cutter_box("coque_facade", (W - 0.36, 0.3, H - 0.9), (0, -D / 2, ZC - 0.2)),
        # Fentes d'aération sur le dessus.
        cutter_box("coque_fentes", (0.6, 0.04, 0.3), (0, -0.45, Z0 + H), array=[(10, (0, 0.1, 0))]),
    ],
)
# Cadre de fenêtre en acier.
frame = rbox("fenetre_cadre", (0.03, D - 0.26, H - 0.36), (W / 2 + 0.005, 0, ZC), "steel", bevel=0.01, seg=2, parent=tour)
cut(frame, [cutter_box("fenetre_vide", (0.2, D - 0.36, H - 0.46), (W / 2, 0, ZC))])
for k in range(4):
    sy = (-1, 1)[k % 2] * (D / 2 - 0.18)
    sz = ZC + (-1, 1)[k // 2] * (H / 2 - 0.23)
    cyl(f"fenetre_vis_{k}", 0.018, 0.04, (W / 2 + 0.02, sy, sz), "ink", rot=(0, math.pi / 2, 0), verts=12, parent=tour)
# Pieds.
for sx in (-1, 1):
    for sy in (-1, 1):
        cyl(f"pied_{sx}{sy}", 0.07, Z0, (sx * (W / 2 - 0.12), sy * (D / 2 - 0.15), Z0 / 2), "ink", verts=24, bevel=0.01, parent=tour)

# Façade : grille perforée (réseau de trous par booléen) sur fond encre, baies, bouton, voyants.
FY = -D / 2 - 0.005
# Sans biseau : un biseau sur chaque trou multiplierait la géométrie.
grille = rbox("grille", (W - 0.3, 0.025, H - 0.85), (0, FY, ZC - 0.2), "sage", bevel=0, parent=tour)
cut(grille, [cutter_cyl("grille_trous", 0.02, 0.2, (-0.36, FY, ZC - 0.84), rot=(math.pi / 2, 0, 0), verts=8, array=[(13, (0.06, 0, 0)), (22, (0, 0.06, 0))])])
for k in range(2):
    z = Z0 + H - 0.2 - k * 0.17
    rbox(f"baie_{k}", (W - 0.3, 0.04, 0.13), (0, FY, z), "sage", bevel=0.012, seg=2, parent=tour)
    rbox(f"baie_poignee_{k}", (0.3, 0.02, 0.025), (-0.12, FY - 0.03, z), "ink", bevel=0.006, seg=1, parent=tour)
torus("bouton_bague", 0.05, 0.012, (0.36, FY - 0.02, Z0 + H - 0.19), "steel", rot=(math.pi / 2, 0, 0), major=32, minor=8, parent=tour)
cyl("bouton", 0.035, 0.03, (0.36, FY - 0.02, Z0 + H - 0.19), "accent", rot=(math.pi / 2, 0, 0), verts=24, parent=tour)
for k in range(2):
    rbox(f"usb_{k}", (0.07, 0.02, 0.025), (0.24 + k * 0.1, FY - 0.01, Z0 + H - 0.36), "ink", bevel=0.004, seg=1, parent=tour)
LEDS = 7
for k in range(LEDS):
    rbox(f"led_{k}", (0.05, 0.02, 0.022), (W / 2 - 0.09, FY - 0.02, ZC - 0.75 + k * 0.08), "tinted", bevel=0.005, seg=1, parent=tour)

# Intérieur : carte mère, ventirad, mémoire, carte graphique verticale, alimentation, ventilateurs.
MBX = -W / 2 + T + 0.02
rbox("carte_mere", (0.025, D - 0.5, H - 0.75), (MBX, 0.08, ZC + 0.2), "moss", bevel=0.006, seg=1, parent=tour)
for i, (y, z, s) in enumerate([(-0.3, 2.15, 0.12), (0.4, 1.0, 0.18), (-0.45, 1.25, 0.1), (0.15, 1.35, 0.08), (0.5, 2.1, 0.09)]):
    rbox(f"puce_{i}", (0.03, s, s), (MBX + 0.025, y, z), "ink", bevel=0.004, seg=1, parent=tour)
for i in range(10):
    cyl(f"condo_{i}", 0.018, 0.06, (MBX + 0.04, -0.05 + (i % 5) * 0.05, 1.62 + (i // 5) * 0.05), "steel", rot=(0, math.pi / 2, 0), verts=12, parent=tour)
# Ventirad : socle, caloducs, pile d'ailettes (réseau), ventilateur.
CX, CY, CZ = MBX + 0.3, 0.12, 1.95
rbox("ventirad_socle", (0.08, 0.2, 0.2), (MBX + 0.05, CY, CZ - 0.05), "steel", bevel=0.01, seg=2, parent=tour)
pipes = []
for k in range(4):
    dy = -0.075 + k * 0.05
    a = Vector((MBX + 0.08, CY + dy, CZ - 0.05))
    pipes.append(smooth_path([a, a + Vector((0.12, 0, -0.08)), Vector((CX, CY + dy, CZ - 0.24)), Vector((CX, CY + dy, CZ + 0.26))]))
pipes_obj = tubes("caloducs", pipes, 0.012, "steel", res=10)
pipes_obj.parent = tour
fin = rbox("ailettes", (0.42, 0.008, 0.46), (CX, CY - 0.17, CZ), "steel", bevel=0.002, seg=1, parent=tour)
arr = fin.modifiers.new("pile", "ARRAY")
arr.count = 26
arr.use_relative_offset = False
arr.use_constant_offset = True
arr.constant_offset_displace = (0, 0.014, 0)
fin.modifiers.move(len(fin.modifiers) - 1, 0)
rbox("ventirad_capot", (0.43, 0.38, 0.03), (CX, CY + 0.005, CZ + 0.245), "ink", bevel=0.008, seg=1, parent=tour)
fan("fan_0", 0.44, (CX, CY - 0.22, CZ), (math.pi / 2, 0, 0), tour)
# Mémoire : 4 barrettes à dissipateur.
for k in range(4):
    y = CY + 0.32 + k * 0.045
    rbox(f"ram_{k}", (0.15, 0.022, 0.48), (MBX + 0.09, y, CZ - 0.02), "accent", bevel=0.006, seg=1, parent=tour)
    rbox(f"ram_haut_{k}", (0.03, 0.024, 0.48), (MBX + 0.175, y, CZ - 0.02), "porcelain", bevel=0.006, seg=1, parent=tour)
# Carte graphique en montage vertical, ventilateurs vers la fenêtre.
GX, GZ = W / 2 - 0.2, 0.95
rbox("gpu_dos", (0.03, D - 0.45, 0.46), (GX - 0.08, 0.02, GZ), "steel", bevel=0.01, seg=2, parent=tour)
rbox("gpu_radiateur", (0.08, D - 0.5, 0.42), (GX - 0.03, 0.02, GZ), "ink", bevel=0.008, seg=1, parent=tour)
gshroud = rbox("gpu_capot", (0.05, D - 0.48, 0.48), (GX + 0.03, 0.02, GZ), "porcelain", bevel=0.02, seg=3, parent=tour)
cut(gshroud, [cutter_cyl("gpu_trous", 0.165, 0.3, (GX + 0.03, -0.33, GZ), rot=(0, math.pi / 2, 0), verts=48, array=[(3, (0, 0.36, 0))])])
for k in range(3):
    fan(f"fan_{1 + k}", 0.36, (GX + 0.035, -0.33 + k * 0.36, GZ), (0, math.pi / 2, 0), tour, blades=9, frame=False)
rbox("gpu_liseré", (0.012, D - 0.6, 0.02), (GX + 0.06, 0.02, GZ + 0.2), "accent", bevel=0.004, seg=1, parent=tour)
riser = tubes("gpu_riser", [smooth_path([Vector((MBX + 0.03, -0.1, 1.4)), Vector((0.0, -0.1, 1.32)), Vector((GX - 0.1, -0.1, GZ + 0.18))])], 0.03, "ink", res=12)
riser.parent = tour
# Alimentation sous un cache.
rbox("alim_cache", (W - 2 * T - 0.02, D - 2 * T - 0.02, 0.03), (0, 0, Z0 + 0.38), "sage", bevel=0.008, seg=1, parent=tour)
psu = rbox("alim", (0.55, 0.65, 0.3), (-0.2, 0.35, Z0 + 0.2), "ink", bevel=0.02, seg=2, parent=tour)
cut(psu, [cutter_box("alim_fentes", (0.6, 0.03, 0.18), (-0.2, 0.08, Z0 + 0.2), array=[(8, (0, 0.05, 0))])])
cables = [
    smooth_path([Vector((-0.1, 0.4, Z0 + 0.38)), Vector((MBX + 0.06, 0.55, 1.3)), Vector((MBX + 0.04, 0.5, 2.4))]),
    smooth_path([Vector((0.05, 0.25, Z0 + 0.38)), Vector((GX - 0.12, 0.45, 0.6)), Vector((GX - 0.1, 0.45, GZ - 0.1))]),
]
cab = tubes("cables_alim", cables, 0.02, "moss", res=14)
cab.parent = tour
# Ventilateurs de façade (derrière la grille) et d'extraction arrière.
fan("fan_4", 0.42, (0, -D / 2 + T + 0.08, ZC + 0.15), (math.pi / 2, 0, 0), tour)
fan("fan_5", 0.42, (0, -D / 2 + T + 0.08, ZC - 0.33), (math.pi / 2, 0, 0), tour)
fan("fan_6", 0.4, (-0.05, D / 2 - T - 0.08, Z0 + H - 0.42), (math.pi / 2, 0, 0), tour)

# ------------------------------------------------------------------ NAS : stockage local à côté de la tour
nas = empty("nas", (1.35, -0.55, 0), (0, 0, math.radians(-20)))
nbox = rbox("nas_boitier", (0.7, 0.8, 0.62), (0, 0, 0.36), "porcelain", bevel=0.04, seg=3, parent=nas)
cut(nbox, [cutter_box("nas_baies_creux", (0.56, 0.2, 0.44), (0, -0.4, 0.38))])
for k in range(4):
    x = -0.21 + k * 0.14
    rbox(f"nas_disque_{k}", (0.12, 0.05, 0.4), (x, -0.33, 0.38), "sage", bevel=0.01, seg=2, parent=nas)
    rbox(f"nas_poignee_{k}", (0.04, 0.02, 0.12), (x, -0.36, 0.46), "ink", bevel=0.005, seg=1, parent=nas)
    rbox(f"led_{LEDS + k}", (0.03, 0.015, 0.02), (x, -0.36, 0.26), "tinted", bevel=0.004, seg=1, parent=nas)
for sx in (-1, 1):
    for sy in (-1, 1):
        cyl(f"nas_pied_{sx}{sy}", 0.04, 0.05, (sx * 0.26, sy * 0.3, 0.025), "ink", verts=16, parent=nas)
# Câble réseau du NAS à la tour : il reste dans le périmètre.
lan = tubes("cable_reseau", [smooth_path([Vector((1.2, -0.15, 0.3)), Vector((0.9, 0.2, 0.02)), Vector((0.4, 0.6, 0.02)), Vector((0.2, 0.8, 0.5))])], 0.025, "accent", res=16)

# ------------------------------------------------------------------ Sauvegarde, export, rendu de contrôle
save_and_export("modele-serveur")
if RENDER:
    render_preview("modele-serveur", (0.0, -10.5, 4.2), (72, 0, 0))
