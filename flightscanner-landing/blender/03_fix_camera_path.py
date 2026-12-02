"""Blocking fix: the Scene builder's camera dropped through the jet's right wing around 6 s.
Hold cabin altitude until the camera is past the wing tip, then descend toward Big Ben.

    Blender -b jet_london_blockout.blend --python 03_fix_camera_path.py
"""
import bpy

scene = bpy.context.scene
cam = scene.camera
wing = bpy.data.objects["Jet_Wing_Right"]

# frame: (location, rotation_euler). Frames 1-110 (inside the cabin, out through the window) are unchanged.
KEYS = {
    170: ((0.0, -336.5, 220.6), (1.40, 0.0, 0.0)),
    240: ((0.0, -300.0, 201.0), (1.10, 0.0, 0.0)),
}
for frame, (loc, rot) in KEYS.items():
    cam.location = loc
    cam.rotation_euler = rot
    cam.keyframe_insert("location", frame=frame)
    cam.keyframe_insert("rotation_euler", frame=frame)

from mathutils import Vector
pts = [wing.matrix_world @ Vector(c) for c in wing.bound_box]
top = max(p.z for p in pts)
tip = max(p.y for p in pts)
worst = 99.0
for frame in range(scene.frame_start, scene.frame_end + 1):
    scene.frame_set(frame)
    p = cam.matrix_world.translation
    if p.y <= tip + 0.3:
        worst = min(worst, p.z - top)
print("CLEARANCE_OVER_WING_M %.2f" % worst)
assert worst > 0.6, "camera still too close to the wing"
bpy.ops.wm.save_as_mainfile(filepath=bpy.data.filepath)
