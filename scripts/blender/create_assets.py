"""Generate the portfolio's Blender assets.

Assets:
  renders/hero_seq/frame_0001.png .. frame_0090.png   (RGBA, 1280x720)
  renders/blender/pass-wireframe.png
  renders/blender/pass-clay.png
  renders/blender/pass-beauty.png
  renders/blender/turntable/frame_0001.png .. frame_0180.png

Run:
  .tools/blender-4.2.3-linux-x64/blender --background --python scripts/blender/create_assets.py
"""

import math
import os
import sys
import time

import bpy
from mathutils import Vector

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
HERO_DIR = os.path.join(ROOT, "renders", "hero_seq")
PASS_DIR = os.path.join(ROOT, "renders", "blender")
TURN_DIR = os.path.join(ROOT, "renders", "blender", "turntable")

ACCENT = "#FF6B2C"
CORE = "#1C1F26"
GRAPHITE = "#252A34"
WHITE = "#F2F3F5"
CLAY = "#8A909B"


def srgb(hex_value):
    hex_value = hex_value.lstrip("#")
    rgb = [int(hex_value[i:i + 2], 16) / 255.0 for i in (0, 2, 4)]
    return tuple(
        value / 12.92 if value <= 0.04045 else ((value + 0.055) / 1.055) ** 2.4
        for value in rgb
    )


def material(name, color, metallic=0.0, roughness=0.5, emission=None, strength=0.0):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.node_tree.nodes.clear()
    out = mat.node_tree.nodes.new("ShaderNodeOutputMaterial")
    bsdf = mat.node_tree.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Base Color"].default_value = (*srgb(color), 1.0)
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if emission:
        bsdf.inputs["Emission Color"].default_value = (*srgb(emission), 1.0)
        bsdf.inputs["Emission Strength"].default_value = strength
    mat.node_tree.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return mat


def fresh_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = "BLENDER_EEVEE_NEXT"
    scene.render.resolution_x = 1280
    scene.render.resolution_y = 720
    scene.render.resolution_percentage = 100
    scene.render.film_transparent = True
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGBA"
    scene.render.image_settings.color_depth = "8"
    scene.render.image_settings.compression = 15
    scene.eevee.taa_render_samples = 32
    # Standard keeps the signal orange close to #FF6B2C; AgX desaturates it.
    scene.view_settings.view_transform = "Standard"
    scene.view_settings.look = "None"
    scene.view_settings.exposure = 0.0
    world = bpy.data.worlds.new("Noir Carbone")
    world.use_nodes = True
    background = world.node_tree.nodes["Background"]
    background.inputs["Color"].default_value = (*srgb("#0A0B0E"), 1.0)
    background.inputs["Strength"].default_value = 0.35
    scene.world = world
    return scene


def area(name, location, energy, size, color):
    light = bpy.data.lights.new(name, "AREA")
    light.energy = energy
    light.shape = "DISK"
    light.size = size
    light.color = srgb(color)
    obj = bpy.data.objects.new(name, light)
    bpy.context.collection.objects.link(obj)
    obj.location = location
    direction = Vector((0, 0, 0)) - obj.location
    obj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    return obj


def bevel(obj, width=0.04, segments=3):
    mod = obj.modifiers.new("Chanfrein", "BEVEL")
    mod.width = width
    mod.segments = segments
    mod.limit_method = "ANGLE"
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.modifier_apply(modifier=mod.name)
    return obj


def arc_curve(name, radius, start, end, thickness, mat):
    curve = bpy.data.curves.new(name, "CURVE")
    curve.dimensions = "3D"
    curve.resolution_u = 18
    curve.bevel_depth = thickness
    curve.bevel_resolution = 4
    curve.use_fill_caps = True
    spline = curve.splines.new("POLY")
    steps = 48
    spline.points.add(steps)
    for i in range(steps + 1):
        angle = start + (end - start) * i / steps
        spline.points[i].co = (radius * math.cos(angle), 0.0, radius * math.sin(angle), 1.0)
    obj = bpy.data.objects.new(name, curve)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(mat)
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    bpy.ops.object.convert(target="MESH")
    obj = bpy.context.view_layer.objects.active
    obj.select_set(False)
    return obj


def build_object():
    core_mat = material("Titane carbone", "#2A2E38", 0.65, 0.32)
    graphite_mat = material("Graphite brosse", GRAPHITE, 0.55, 0.4)
    accent_mat = material("Orange signal", ACCENT, 0.05, 0.4, ACCENT, 0.8)
    dark_mat = material("Noyau interne", "#0A0B0E", 0.4, 0.5)

    # Central precision module: a bevelled hexagonal prism facing the camera.
    bpy.ops.mesh.primitive_cylinder_add(vertices=6, radius=0.62, depth=0.44,
                                        location=(0, 0, 0), rotation=(math.pi / 2, 0, 0))
    core = bpy.context.object
    core.name = "Noyau central"
    core.data.materials.append(core_mat)
    bevel(core, 0.045, 4)

    bpy.ops.mesh.primitive_cylinder_add(vertices=6, radius=0.40, depth=0.50,
                                        location=(0, 0, 0), rotation=(math.pi / 2, 0, 0))
    inner = bpy.context.object
    inner.name = "Noyau interne"
    inner.data.materials.append(dark_mat)
    bevel(inner, 0.025, 3)

    bpy.ops.mesh.primitive_cylinder_add(vertices=6, radius=0.16, depth=0.56,
                                        location=(0, 0, 0), rotation=(math.pi / 2, 0, 0))
    hub = bpy.context.object
    hub.name = "Axe lumineux"
    hub.data.materials.append(accent_mat)
    bevel(hub, 0.02, 2)

    bpy.ops.mesh.primitive_torus_add(major_radius=0.78, minor_radius=0.018,
                                     major_segments=96, minor_segments=10,
                                     location=(0, -0.02, 0), rotation=(math.pi / 2, 0, 0))
    ring = bpy.context.object
    ring.name = "Anneau signal"
    ring.data.materials.append(accent_mat)

    # Three articulated arcs. Each is parented to an empty that rotates around Y.
    arcs = []
    for index, base_angle in enumerate((0, 2 * math.pi / 3, 4 * math.pi / 3)):
        pivot = bpy.data.objects.new(f"Orbite {index + 1}", None)
        bpy.context.collection.objects.link(pivot)
        pivot.empty_display_size = 0.2
        pivot.rotation_euler = (0, base_angle, 0)
        arc = arc_curve(
            f"Segment {index + 1}",
            1.16,
            -math.radians(46),
            math.radians(46),
            0.055,
            graphite_mat,
        )
        arc.parent = pivot
        # End markers: small emissive precision points.
        for sign, label in ((1, "A"), (-1, "B")):
            bpy.ops.mesh.primitive_uv_sphere_add(
                segments=20, ring_count=12, radius=0.038,
                location=(1.16 * math.cos(sign * math.radians(46)), 0,
                          1.16 * math.sin(sign * math.radians(46)))
            )
            marker = bpy.context.object
            marker.name = f"Marqueur {index + 1}{label}"
            marker.data.materials.append(accent_mat)
            marker.parent = pivot
        arcs.append((pivot, arc))

    # Thin internal spokes give the exploded view a readable structure.
    for index, angle in enumerate((math.radians(90), math.radians(210), math.radians(330))):
        bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, 0))
        spoke = bpy.context.object
        spoke.name = f"Rayon {index + 1}"
        spoke.scale = (0.54, 0.035, 0.035)
        spoke.rotation_euler = (0, angle, 0)
        spoke.data.materials.append(graphite_mat)
        bpy.context.view_layer.objects.active = spoke
        bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
        bevel(spoke, 0.012, 2)

    return core, arcs, accent_mat


def setup_camera():
    camera_data = bpy.data.cameras.new("Camera")
    camera_data.lens = 60
    camera = bpy.data.objects.new("Camera", camera_data)
    bpy.context.collection.objects.link(camera)
    camera.location = (0, -9.6, 0.35)
    target = Vector((0, 0, 0))
    camera.rotation_euler = (target - camera.location).to_track_quat("-Z", "Y").to_euler()
    bpy.context.scene.camera = camera
    return camera


def animate(core, arcs, accent_mat, frames):
    scene = bpy.context.scene
    scene.frame_start = 1
    scene.frame_end = frames
    scene.render.fps = 30

    # Whole object turns about 150 degrees across the sequence.
    for obj in [core] + [pivot for pivot, _ in arcs]:
        obj.rotation_euler = (obj.rotation_euler.x, obj.rotation_euler.y, obj.rotation_euler.z)
    for pivot, _ in arcs:
        base = pivot.rotation_euler.y
        pivot.rotation_euler.y = base
        pivot.keyframe_insert("rotation_euler", frame=1)
        pivot.rotation_euler.y = base - math.radians(150)
        pivot.keyframe_insert("rotation_euler", frame=frames)
    core.rotation_euler.y = 0
    core.keyframe_insert("rotation_euler", frame=1)
    core.rotation_euler.y = -math.radians(150)
    core.keyframe_insert("rotation_euler", frame=frames)

    # Exploded view between frames 29 and 62, then magnetic reassembly.
    for _, arc in arcs:
        arc.location.x = 0
        arc.keyframe_insert("location", frame=1)
        arc.location.x = 0
        arc.keyframe_insert("location", frame=28)
        arc.location.x = 0.30
        arc.keyframe_insert("location", frame=48)
        arc.location.x = 0.30
        arc.keyframe_insert("location", frame=62)
        arc.location.x = 0
        arc.keyframe_insert("location", frame=84)

    # Progressive orange markers, no blinding halo.
    strength = accent_mat.node_tree.nodes["Principled BSDF"].inputs["Emission Strength"]
    for frame, value in ((1, 0.3), (50, 0.5), (68, 1.0), (90, 1.5)):
        strength.default_value = value
        strength.keyframe_insert("default_value", frame=frame)

    # Ease-in-out on the reassembly.
    for action in bpy.data.actions:
        for fcurve in action.fcurves:
            for point in fcurve.keyframe_points:
                point.interpolation = "BEZIER"
                point.easing = "EASE_IN_OUT"


def set_visibility(arcs, visible):
    for pivot, arc in arcs:
        pivot.hide_render = not visible
        arc.hide_render = not visible
        for child in pivot.children:
            child.hide_render = not visible


def render_hero():
    scene = fresh_scene()
    os.makedirs(HERO_DIR, exist_ok=True)
    core, arcs, accent_mat = build_object()
    setup_camera()
    area("Key", (4.0, -5.0, 5.0), 1500, 6.0, "#E6ECF5")
    area("Rim", (-4.0, 4.0, 3.0), 1200, 4.0, "#FFFFFF")
    area("Fill", (-4.0, -3.0, -1.0), 500, 5.0, "#9AA0AC")
    animate(core, arcs, accent_mat, 90)
    scene.frame_set(1)
    scene.render.filepath = os.path.join(HERO_DIR, "frame_")
    start = time.time()
    bpy.ops.render.render(animation=True)
    print(f"HERO rendered in {time.time() - start:.1f}s")


def flatten_materials(objects, clay_mat):
    saved = []
    for obj in objects:
        if obj.type != "MESH":
            continue
        saved.append((obj, list(obj.data.materials)))
        obj.data.materials.clear()
        obj.data.materials.append(clay_mat)
    return saved


def restore_materials(saved):
    for obj, materials in saved:
        obj.data.materials.clear()
        for material_slot in materials:
            obj.data.materials.append(material_slot)


def render_passes():
    scene = fresh_scene()
    os.makedirs(PASS_DIR, exist_ok=True)
    core, arcs, accent_mat = build_object()
    setup_camera()
    area("Key", (4.0, -5.0, 5.0), 1500, 6.0, "#E6ECF5")
    area("Rim", (-4.0, 4.0, 3.0), 1200, 4.0, "#FFFFFF")
    area("Fill", (-4.0, -3.0, -1.0), 500, 5.0, "#9AA0AC")
    # A static, readable three-quarter moment: the arcs are slightly separated.
    scene.frame_set(1)
    for _, arc in arcs:
        arc.location.x = 0.10

    beauty = os.path.join(PASS_DIR, "pass-beauty.png")
    scene.render.filepath = beauty
    bpy.ops.render.render(write_still=True)
    print("BEAUTY rendered")

    clay_mat = material("Argile", CLAY, 0.0, 0.78)
    meshes = [obj for obj in bpy.context.scene.objects if obj.type == "MESH"]
    saved = flatten_materials(meshes, clay_mat)
    clay = os.path.join(PASS_DIR, "pass-clay.png")
    scene.render.filepath = clay
    bpy.ops.render.render(write_still=True)
    print("CLAY rendered")
    restore_materials(saved)

    # Wireframe pass: duplicate all meshes, add a fine Wireframe modifier, hide originals.
    originals = list(bpy.context.scene.objects)
    wire_mat = material("Filaire", WHITE, 0.0, 0.5, WHITE, 2.2)
    duplicates = []
    for obj in meshes:
        duplicate = obj.copy()
        duplicate.data = obj.data.copy()
        bpy.context.collection.objects.link(duplicate)
        duplicate.data.materials.clear()
        duplicate.data.materials.append(wire_mat)
        simplify = duplicate.modifiers.new("Simplifier", "DECIMATE")
        simplify.ratio = 0.16
        modifier = duplicate.modifiers.new("Filaire", "WIREFRAME")
        modifier.thickness = 0.0045
        modifier.use_even_offset = True
        modifier.use_replace = True
        duplicates.append(duplicate)
    for obj in originals:
        if obj.type == "MESH":
            obj.hide_render = True
    wire = os.path.join(PASS_DIR, "pass-wireframe.png")
    scene.render.filepath = wire
    bpy.ops.render.render(write_still=True)
    print("WIREFRAME rendered")


def render_turntable():
    scene = fresh_scene()
    os.makedirs(TURN_DIR, exist_ok=True)
    core, arcs, accent_mat = build_object()
    setup_camera()
    area("Key", (4.0, -5.0, 5.0), 1500, 6.0, "#E6ECF5")
    area("Rim", (-4.0, 4.0, 3.0), 1200, 4.0, "#FFFFFF")
    area("Fill", (-4.0, -3.0, -1.0), 500, 5.0, "#9AA0AC")
    scene.frame_start = 1
    scene.frame_end = 180
    scene.render.fps = 30
    # Linear 0 -> 358 degrees. Duplicating 360 would create a visible pause.
    for pivot, _ in arcs:
        base = pivot.rotation_euler.y
        pivot.rotation_euler.y = base
        pivot.keyframe_insert("rotation_euler", frame=1)
        pivot.rotation_euler.y = base + math.radians(358)
        pivot.keyframe_insert("rotation_euler", frame=181)
    core.rotation_euler.y = 0
    core.keyframe_insert("rotation_euler", frame=1)
    core.rotation_euler.y = math.radians(358)
    core.keyframe_insert("rotation_euler", frame=181)
    for action in bpy.data.actions:
        for fcurve in action.fcurves:
            for point in fcurve.keyframe_points:
                point.interpolation = "LINEAR"
    scene.frame_end = 180
    scene.render.filepath = os.path.join(TURN_DIR, "frame_")
    start = time.time()
    bpy.ops.render.render(animation=True)
    print(f"TURNTABLE rendered in {time.time() - start:.1f}s")


if __name__ == "__main__":
    mode = sys.argv[sys.argv.index("--") + 1] if "--" in sys.argv else "all"
    if mode in ("all", "hero"):
        render_hero()
    if mode in ("all", "passes"):
        render_passes()
    if mode in ("all", "turntable"):
        render_turntable()
