"""Step 2 of the tutorial: Output at 1080p, media type Video, container MP4, then
View > Viewport Render Animation through the scene camera.

    Blender <file.blend> --python 02_playblast.py -- <output folder> [shading]
"""
import os
import sys

import bpy

args = sys.argv[sys.argv.index("--") + 1:]
OUT = args[0]
SHADING = args[1] if len(args) > 1 else "SOLID"


def view3d():
    for window in bpy.context.window_manager.windows:
        for area in window.screen.areas:
            if area.type == "VIEW_3D":
                region = next(r for r in area.regions if r.type == "WINDOW")
                return {"window": window, "screen": window.screen, "area": area, "region": region}
    return None


def run():
    code = 1
    try:
        bpy.context.preferences.use_preferences_save = False
        scene = bpy.context.scene
        r = scene.render
        r.resolution_x, r.resolution_y, r.resolution_percentage = 1920, 1080, 100
        if hasattr(r.image_settings, "media_type"):
            r.image_settings.media_type = "VIDEO"
        r.image_settings.file_format = "FFMPEG"
        r.ffmpeg.format = "MPEG4"
        r.ffmpeg.codec = "H264"
        r.ffmpeg.constant_rate_factor = "HIGH"
        r.ffmpeg.audio_codec = "NONE"
        r.filepath = os.path.join(OUT, "blocking_")
        ctx = view3d()
        space = ctx["area"].spaces.active
        space.region_3d.view_perspective = "CAMERA"
        space.shading.type = SHADING
        if SHADING == "SOLID":
            space.shading.light = "STUDIO"
            space.shading.color_type = "MATERIAL"
            space.shading.show_shadows = True
        space.overlay.show_overlays = False
        with bpy.context.temp_override(**ctx):
            bpy.ops.render.opengl(animation=True, view_context=True)
        cam = scene.camera
        with open(os.path.join(OUT, "camera_path.txt"), "w") as f:
            f.write("fps %d  frames %d-%d  lens %.1fmm\n" % (r.fps, scene.frame_start, scene.frame_end, cam.data.lens))
            for frame in range(scene.frame_start, scene.frame_end + 1, 12):
                scene.frame_set(frame)
                m = cam.matrix_world
                e = m.to_euler()
                f.write("f%03d t=%.2fs  pos=(%.1f, %.1f, %.1f)  rot_deg=(%.0f, %.0f, %.0f)  lens=%.0f\n" % (
                    frame, (frame - 1) / r.fps, m.translation.x, m.translation.y, m.translation.z,
                    e.x * 57.2958, e.y * 57.2958, e.z * 57.2958, cam.data.lens))
            f.write("\nobjects:\n")
            for name in sorted(o.name for o in scene.objects if not o.name[-3:].isdigit()):
                f.write("  %s\n" % name)
        code = 0
    except Exception as e:
        with open(os.path.join(OUT, "playblast.error"), "w") as f:
            f.write(repr(e))
    with open(os.path.join(OUT, "playblast.exit"), "w") as f:
        f.write(str(code))
    bpy.ops.wm.quit_blender()
    return None


bpy.app.timers.register(run, first_interval=3.0)
