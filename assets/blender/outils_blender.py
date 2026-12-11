# Outils communs aux modèles 3D de la page Services (palette du site, primitives biseautées, tubes, export).
# Importé par modele-entraine.py et modele-serveur.py : `from outils_blender import *`.
# L'import remet Blender à vide et lit les arguments passés après `--` : <dossier_sortie> [rendu].
import math
import os
import sys

import bpy
from mathutils import Matrix, Vector

args = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
OUT = args[0] if args else os.path.dirname(bpy.data.filepath or ".")
RENDER = len(args) > 1 and args[1] == "rendu"

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
col = scene.collection

# ------------------------------------------------------------------ Matériaux
PALETTE = {
    "accent": ("#2f4a3a", 0.25, 0.28),
    "porcelain": ("#f3f5f0", 0.0, 0.32),
    "sage": ("#c9d6c6", 0.05, 0.5),
    "moss": ("#557060", 0.2, 0.42),
    "mid": ("#8fa596", 0.15, 0.4),
    "ink": ("#1c2a22", 0.45, 0.38),
    "steel": ("#c3ccc5", 1.0, 0.26),
    "tinted": ("#ffffff", 0.1, 0.35),
}


def srgb(h):
    c = [int(h[i : i + 2], 16) / 255 for i in (1, 3, 5)]
    return [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c] + [1]


MAT = {}
for name, (hexa, metal, rough) in PALETTE.items():
    m = bpy.data.materials.new(name)
    bsdf = m.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = srgb(hexa)
    bsdf.inputs["Metallic"].default_value = metal
    bsdf.inputs["Roughness"].default_value = rough
    MAT[name] = m


# ------------------------------------------------------------------ Outils
def link(obj, mat, parent=None, smooth=True):
    col.objects.link(obj)
    if obj.type == "MESH":
        obj.data.materials.append(MAT[mat])
        if smooth:
            for p in obj.data.polygons:
                p.use_smooth = True
    if parent:
        obj.parent = parent
    return obj


def mesh_from(ctor, name, **kw):
    """Crée une primitive via l'opérateur puis la détache du contexte."""
    ctor(**kw)
    obj = bpy.context.active_object
    obj.name = name
    obj.data.name = name
    bpy.context.collection.objects.unlink(obj)
    return obj


def rbox(name, size, loc, mat, bevel=0.04, seg=3, rot=(0, 0, 0), parent=None):
    obj = mesh_from(bpy.ops.mesh.primitive_cube_add, name, size=1)
    obj.data.transform(Matrix.Diagonal((*size, 1)))
    obj.location = loc
    obj.rotation_euler = rot
    if bevel:
        b = obj.modifiers.new("biseau", "BEVEL")
        b.width = bevel
        b.segments = seg
        b.limit_method = "ANGLE"
        obj.modifiers.new("normales", "WEIGHTED_NORMAL").keep_sharp = True
    return link(obj, mat, parent)


def cyl(name, r, depth, loc, mat, rot=(0, 0, 0), verts=48, bevel=0.0, parent=None):
    obj = mesh_from(bpy.ops.mesh.primitive_cylinder_add, name, radius=r, depth=depth, vertices=verts)
    obj.location = loc
    obj.rotation_euler = rot
    if bevel:
        b = obj.modifiers.new("biseau", "BEVEL")
        b.width = bevel
        b.segments = 2
        b.limit_method = "ANGLE"
    return link(obj, mat, parent)


def sphere(name, r, loc, mat, seg=28, rings=14, parent=None):
    obj = mesh_from(bpy.ops.mesh.primitive_uv_sphere_add, name, radius=r, segments=seg, ring_count=rings)
    obj.location = loc
    return link(obj, mat, parent)


def torus(name, R, r, loc, mat, rot=(0, 0, 0), major=64, minor=16, parent=None):
    obj = mesh_from(bpy.ops.mesh.primitive_torus_add, name, major_radius=R, minor_radius=r, major_segments=major, minor_segments=minor)
    obj.location = loc
    obj.rotation_euler = rot
    return link(obj, mat, parent)


def tubes(name, paths, r, mat, res=12, parent=None):
    """Plusieurs tubes dans un seul maillage : chaque chemin = liste de (point, poignée_sortie, poignée_entrée)."""
    cu = bpy.data.curves.new(name, "CURVE")
    cu.dimensions = "3D"
    cu.bevel_depth = r
    cu.bevel_resolution = 2
    cu.resolution_u = res
    cu.use_fill_caps = True
    for pts in paths:
        sp = cu.splines.new("BEZIER")
        sp.bezier_points.add(len(pts) - 1)
        for bp, (co, hl, hr) in zip(sp.bezier_points, pts):
            bp.co = co
            bp.handle_left = hl
            bp.handle_right = hr
    tmp = bpy.data.objects.new(name + "_courbe", cu)
    col.objects.link(tmp)
    dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(tmp.evaluated_get(dg))
    bpy.data.objects.remove(tmp)
    bpy.data.curves.remove(cu)
    obj = bpy.data.objects.new(name, me)
    return link(obj, mat, parent)


def smooth_path(points, k=0.33):
    """Poignées de Catmull-Rom pour une suite de points : courbe lisse qui passe par chacun."""
    out = []
    for i, p in enumerate(points):
        a = points[max(0, i - 1)]
        b = points[min(len(points) - 1, i + 1)]
        t = (b - a) * (k / 2)
        out.append((p, p - t, p + t))
    return out



def apply_modifiers(obj):
    """Applique les modificateurs d'un objet (booléens, réseaux) pour pouvoir supprimer ses outils de coupe."""
    with bpy.context.temp_override(object=obj, active_object=obj, selected_objects=[obj], selected_editable_objects=[obj]):
        for m in list(obj.modifiers):
            bpy.ops.object.modifier_apply(modifier=m.name)


def cut(obj, cutters, apply=True):
    """Creuse `obj` avec chaque outil (différence booléenne), puis supprime les outils."""
    for c in cutters:
        if c.name not in col.objects:
            col.objects.link(c)
        # Les outils sont placés dans le même repère que l'objet (souvent enfant d'un vide tourné).
        c.parent = obj.parent
        b = obj.modifiers.new("coupe_" + c.name, "BOOLEAN")
        b.operation = "DIFFERENCE"
        b.solver = "EXACT"
        b.object = c
        c.hide_render = True
        c.hide_viewport = True
    # Le biseau et les normales passent après les coupes.
    for name in ("biseau", "normales"):
        m = obj.modifiers.get(name)
        if m:
            idx = list(obj.modifiers).index(m)
            obj.modifiers.move(idx, len(obj.modifiers) - 1)
    if apply:
        bpy.context.view_layer.update()
        apply_modifiers(obj)
        for c in cutters:
            bpy.data.objects.remove(c)
    return obj


def cutter_box(name, size, loc, rot=(0, 0, 0), array=None):
    """Boîte de coupe ; `array` = [(compte, (dx, dy, dz)), ...] pour la répéter (grilles, fentes)."""
    obj = mesh_from(bpy.ops.mesh.primitive_cube_add, name, size=1)
    obj.data.transform(Matrix.Diagonal((*size, 1)))
    obj.location = loc
    obj.rotation_euler = rot
    for k, (count, off) in enumerate(array or []):
        a = obj.modifiers.new(f"repete_{k}", "ARRAY")
        a.count = count
        a.use_relative_offset = False
        a.use_constant_offset = True
        a.constant_offset_displace = off
    col.objects.link(obj)
    if array:
        apply_modifiers(obj)
    col.objects.unlink(obj)
    return obj


def cutter_cyl(name, r, depth, loc, rot=(0, 0, 0), verts=32, array=None):
    obj = mesh_from(bpy.ops.mesh.primitive_cylinder_add, name, radius=r, depth=depth, vertices=verts)
    obj.location = loc
    obj.rotation_euler = rot
    for k, (count, off) in enumerate(array or []):
        a = obj.modifiers.new(f"repete_{k}", "ARRAY")
        a.count = count
        a.use_relative_offset = False
        a.use_constant_offset = True
        a.constant_offset_displace = off
    col.objects.link(obj)
    if array:
        apply_modifiers(obj)
    col.objects.unlink(obj)
    return obj


def save_and_export(basename):
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, basename + ".blend"))
    bpy.ops.export_scene.gltf(
        filepath=os.path.join(OUT, basename + ".glb"),
        export_format="GLB",
        export_apply=True,
        export_yup=True,
        export_normals=True,
        export_texcoords=False,
        export_cameras=False,
        export_lights=False,
        export_draco_mesh_compression_enable=True,
        export_draco_mesh_compression_level=7,
        export_draco_position_quantization=14,
        export_draco_normal_quantization=10,
    )


def render_preview(basename, cam_loc, cam_rot, angle=30):
    """Rendu de contrôle EEVEE (fond sauge clair, deux soleils), à regarder avant d'exporter pour le site."""
    world = bpy.data.worlds.new("fond")
    world.node_tree.nodes["Background"].inputs["Color"].default_value = srgb("#eef2eb")
    scene.world = world
    cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))
    col.objects.link(cam)
    cam.data.angle = math.radians(angle)
    cam.location = cam_loc
    cam.rotation_euler = [math.radians(a) for a in cam_rot]
    scene.camera = cam
    for name, rot, energy in (("cle", (0.9, 0.2, -0.5), 4), ("contre", (1.2, 0, 2.6), 2)):
        sun = bpy.data.objects.new(name, bpy.data.lights.new(name, "SUN"))
        sun.data.energy = energy
        sun.rotation_euler = rot
        col.objects.link(sun)
    scene.render.engine = "BLENDER_EEVEE"
    scene.render.resolution_x, scene.render.resolution_y = 1600, 1200
    scene.render.filepath = os.path.join(OUT, basename + "-apercu.png")
    bpy.ops.render.render(write_still=True)
