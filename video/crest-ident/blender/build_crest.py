"""
Build a 3D enamel-pin style version of the Filton Athletic crest and render a
360-degree turntable (transparent PNG frames) for the Remotion ident.

Run headless:
  /Applications/Blender.app/Contents/MacOS/Blender -b -P video/crest-ident/blender/build_crest.py -- \
      <crest.png> <out_dir> [frames=120] [size=900]

How it works: the crest's alpha channel is traced into an outline polygon, that
outline is extruded into a thick badge, the front face is UV-mapped to the crest
artwork, and the sides/back get a brushed-gold metal. Studio "light cards" give
the gold something to reflect.
"""
import math
import sys

import bmesh
import bpy
import numpy as np
from mathutils import Vector

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
CREST = argv[0]
OUT = argv[1].rstrip("/")
FRAMES = int(argv[2]) if len(argv) > 2 else 120
SIZE = int(argv[3]) if len(argv) > 3 else 900
DEPTH = 0.16  # badge thickness (crest is ~2 units wide)

# ---------------------------------------------------------------- scene reset
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

# ---------------------------------------------------------------- trace alpha
img = bpy.data.images.load(CREST)
W, H = img.size
px = np.array(img.pixels[:], dtype=np.float32).reshape(H, W, 4)  # bottom-up rows
mask = px[:, :, 3] > 0.5

# Close tiny gaps and fill interior holes: flood the exterior from the border.
pad = np.pad(mask, 2)
dil = pad.copy()
for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1), (1, 1), (-1, -1), (1, -1), (-1, 1)):
    dil |= np.roll(np.roll(pad, dy, 0), dx, 1)
ext = np.zeros_like(dil)
ext[0, :] = ext[-1, :] = ext[:, 0] = ext[:, -1] = True
ext &= ~dil
while True:
    grown = ext.copy()
    grown[1:, :] |= ext[:-1, :]
    grown[:-1, :] |= ext[1:, :]
    grown[:, 1:] |= ext[:, :-1]
    grown[:, :-1] |= ext[:, 1:]
    grown &= ~dil
    if (grown == ext).all():
        break
    ext = grown
solid = ~ext  # padded by 2


def trace(m):
    """Moore-neighbour boundary trace of the region containing the first pixel."""
    ys, xs = np.nonzero(m)
    start = (ys[0], xs[0])
    # 8-neighbourhood, clockwise starting west
    nb = [(0, -1), (-1, -1), (-1, 0), (-1, 1), (0, 1), (1, 1), (1, 0), (1, -1)]
    pts = [start]
    cur, back = start, 0
    for _ in range(200000):
        for k in range(8):
            d = (back + k) % 8
            ny, nx = cur[0] + nb[d][0], cur[1] + nb[d][1]
            if m[ny, nx]:
                cur = (ny, nx)
                back = (d + 6) % 8
                break
        if cur == start:
            break
        pts.append(cur)
    return np.array(pts, dtype=np.float64)


pts = trace(solid)
pts -= 2  # undo padding
# Smooth (circular moving average) then resample evenly.
k = 5
ker = np.ones(2 * k + 1) / (2 * k + 1)
sm = np.stack([np.convolve(np.r_[pts[-k:, i], pts[:, i], pts[:k, i]], ker, "valid") for i in (0, 1)], 1)
seg = np.r_[0, np.cumsum(np.linalg.norm(np.diff(np.r_[sm, sm[:1]], axis=0), axis=1))]
N = 720
t = np.linspace(0, seg[-1], N, endpoint=False)
ry = np.interp(t, seg, np.r_[sm[:, 0], sm[:1, 0]])
rx = np.interp(t, seg, np.r_[sm[:, 1], sm[:1, 1]])

scale = 2.0 / W
cx, cy = W / 2, H / 2
outline = [((x - cx) * scale, (y - cy) * scale) for x, y in zip(rx, ry)]

# ---------------------------------------------------------------- mesh
bm = bmesh.new()
front_verts = [bm.verts.new((x, y, DEPTH / 2)) for x, y in outline]
face = bm.faces.new(front_verts)
face.normal_update()
if face.normal.z < 0:
    face.normal_flip()
ret = bmesh.ops.extrude_face_region(bm, geom=[face])
new_verts = [e for e in ret["geom"] if isinstance(e, bmesh.types.BMVert)]
bmesh.ops.translate(bm, verts=new_verts, vec=(0, 0, -DEPTH))
bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])

uv = bm.loops.layers.uv.new("UVMap")
for f in bm.faces:
    n = f.normal
    f.material_index = 0 if n.z > 0.9 else (2 if n.z < -0.9 else 1)
    for loop in f.loops:
        co = loop.vert.co
        loop[uv].uv = (co.x / scale / W + 0.5, co.y / scale / H + 0.5)

me = bpy.data.meshes.new("Crest")
bm.to_mesh(me)
bm.free()
crest = bpy.data.objects.new("Crest", me)
scene.collection.objects.link(crest)
for p in me.polygons:
    p.use_smooth = True

bev = crest.modifiers.new("Bevel", "BEVEL")
bev.width = 0.035
bev.segments = 5
bev.limit_method = "ANGLE"
bev.angle_limit = math.radians(50)
bev.harden_normals = True
crest.modifiers.new("Triangulate", "TRIANGULATE")

# ---------------------------------------------------------------- materials
def principled(name):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    return m, m.node_tree.nodes["Principled BSDF"], m.node_tree


face_mat, bsdf, nt = principled("CrestFace")
tex = nt.nodes.new("ShaderNodeTexImage")
tex.image = img
tex.interpolation = "Cubic"
nt.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
bsdf.inputs["Roughness"].default_value = 0.32
bsdf.inputs["Coat Weight"].default_value = 0.6  # glossy enamel lacquer
bsdf.inputs["Coat Roughness"].default_value = 0.08

gold, gbsdf, gnt = principled("Gold")
gbsdf.inputs["Base Color"].default_value = (1.0, 0.74, 0.34, 1)
gbsdf.inputs["Metallic"].default_value = 1.0
gbsdf.inputs["Roughness"].default_value = 0.22
# subtle brushed variation
noise = gnt.nodes.new("ShaderNodeTexNoise")
noise.inputs["Scale"].default_value = 60
ramp = gnt.nodes.new("ShaderNodeMapRange")
ramp.inputs["To Min"].default_value = 0.16
ramp.inputs["To Max"].default_value = 0.3
gnt.links.new(noise.outputs["Fac"], ramp.inputs["Value"])
gnt.links.new(ramp.outputs["Result"], gbsdf.inputs["Roughness"])

back, bbsdf, _ = principled("BackNavy")
bbsdf.inputs["Base Color"].default_value = (0.012, 0.045, 0.11, 1)  # club navy
bbsdf.inputs["Metallic"].default_value = 0.6
bbsdf.inputs["Roughness"].default_value = 0.35

for m in (face_mat, gold, back):
    me.materials.append(m)

# ---------------------------------------------------------------- lighting
world = bpy.data.worlds.new("World")
scene.world = world
world.use_nodes = True
bg = world.node_tree.nodes["Background"]
bg.inputs["Color"].default_value = (0.03, 0.06, 0.12, 1)
bg.inputs["Strength"].default_value = 0.6


def area(name, loc, energy, size, color=(1, 1, 1)):
    d = bpy.data.lights.new(name, "AREA")
    d.energy, d.size, d.color = energy, size, color
    o = bpy.data.objects.new(name, d)
    o.location = loc
    scene.collection.objects.link(o)
    o.rotation_euler = (Vector((0, 0, 0)) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    return o


area("Key", (2.5, -4, 3), 450, 3)
area("Fill", (-3.5, -3, 0.5), 160, 4, (0.7, 0.82, 1.0))
area("Rim", (0, 3.5, 2.5), 500, 2, (1.0, 0.9, 0.75))


def card(name, loc, size, strength):
    """Emissive panel, invisible to camera, for the gold to reflect."""
    bpy.ops.mesh.primitive_plane_add(size=1, location=loc)
    o = bpy.context.active_object
    o.name = name
    o.scale = size
    o.rotation_euler = (Vector((0, 0, 0)) - Vector(loc)).to_track_quat("Z", "Y").to_euler()
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    n = m.node_tree.nodes
    n.remove(n["Principled BSDF"])
    em = n.new("ShaderNodeEmission")
    em.inputs["Strength"].default_value = strength
    m.node_tree.links.new(em.outputs[0], n["Material Output"].inputs[0])
    o.data.materials.append(m)
    o.visible_camera = False
    return o


card("CardL", (-3, -1.5, 1), (1.2, 5, 1), 6)
card("CardR", (3, -1.5, -0.5), (1.2, 5, 1), 4)
card("CardTop", (0, -1, 3.2), (6, 1, 1), 5)

# ---------------------------------------------------------------- camera
cam_data = bpy.data.cameras.new("Cam")
cam_data.lens = 85
cam = bpy.data.objects.new("Cam", cam_data)
cam.location = (0, -6.3, 0.25)
cam.rotation_euler = (math.radians(87.8), 0, 0)
scene.collection.objects.link(cam)
scene.camera = cam

# ---------------------------------------------------------------- animation
# Crest stands upright facing the camera (-Y): rotate +90deg about X.
pivot = bpy.data.objects.new("Pivot", None)
scene.collection.objects.link(pivot)
crest.parent = pivot
crest.rotation_euler = (math.radians(90), 0, 0)
pivot.rotation_mode = "XYZ"
scene.frame_start, scene.frame_end = 0, FRAMES - 1

# ---------------------------------------------------------------- render
r = scene.render
r.engine = "BLENDER_EEVEE" if "BLENDER_EEVEE" in {e.identifier for e in r.bl_rna.properties["engine"].enum_items} else "BLENDER_EEVEE_NEXT"
r.resolution_x = SIZE
r.resolution_y = SIZE
r.film_transparent = True
r.image_settings.file_format = "PNG"
r.image_settings.color_mode = "RGBA"
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Medium High Contrast"
try:
    scene.eevee.taa_render_samples = 64
    scene.eevee.use_raytracing = True
except AttributeError:
    pass

bpy.ops.wm.save_as_mainfile(filepath=f"{OUT}/crest.blend")

# Constant-speed turntable: frame f is f/FRAMES of a full turn. Remotion
# applies the easing, so these frames stay linear.
for f in range(FRAMES):
    pivot.rotation_euler = (0, 0, 2 * math.pi * f / FRAMES)
    r.filepath = f"{OUT}/frames/crest_{f:03d}.png"
    bpy.ops.render.render(write_still=True)
print("DONE", FRAMES)
