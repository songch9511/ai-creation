"""Step 1 of the tutorial, run inside Blender with the Artlist add-on enabled.

Deletes the default cube, types the tutorial's prompt into the add-on's Scene builder
and presses Build, then saves the result as a .blend.

    Blender --python 01_build_scene.py -- <output folder> [prompt file] [blend name]

Without a prompt file it uses the tutorial's concept 1 prompt.
"""
import os
import sys
import time

import bpy

ARGS = sys.argv[sys.argv.index("--") + 1:]
OUT = ARGS[0]
ADDON = "bl_ext.user_default.artlist_blender"
PROMPT = ("Design me a scene with a private jet thats overlooking big ben london city skyline. "
          "Keep it low poly and simple, its just for blocking. 10 second long. "
          "Camera should pan out of the window and then down at the city scape to reveal big ben.")
if len(ARGS) > 1:
    with open(ARGS[1], encoding="utf-8") as f:
        PROMPT = " ".join(f.read().split())
BLEND = ARGS[2] if len(ARGS) > 2 else "jet_london_blockout.blend"
TIMEOUT = 30 * 60

os.makedirs(OUT, exist_ok=True)
_log = open(os.path.join(OUT, "build.log"), "a", encoding="utf-8")
state = {"phase": "start", "t0": time.time(), "status": ""}


def log(*parts):
    _log.write("%6.1fs  %s\n" % (time.time() - state["t0"], " ".join(str(p) for p in parts)))
    _log.flush()


def finish(code):
    log("exit", code)
    with open(os.path.join(OUT, "build.exit"), "w") as f:
        f.write(str(code))
    bpy.ops.wm.quit_blender()


def tick():
    try:
        return _tick()
    except Exception as e:  # keep the reason on disk; the window is unattended
        log("ERROR", repr(e))
        finish(1)
        return None


def _tick():
    mod = sys.modules.get(ADDON)
    if mod is None:
        log("add-on is not enabled:", ADDON)
        finish(2)
        return None
    scene = bpy.context.scene
    p = scene.artlist
    if state["phase"] == "start":
        bpy.context.preferences.use_preferences_save = False  # nothing here may touch saved preferences
        cube = bpy.data.objects.get("Cube")
        if cube is not None:
            bpy.data.objects.remove(cube, do_unlink=True)
            log("deleted the default cube")
        prefs = bpy.context.preferences.addons[ADDON].preferences
        prefs.scene_model = "opus"
        p.bar_tab = "SCENE"
        p.prompt = PROMPT
        override = mod._view3d_override()
        if not override:
            log("no 3D viewport")
            finish(3)
            return None
        with bpy.context.temp_override(**override):
            result = bpy.ops.artlist.build_scene()
        log("build_scene ->", result, "| status:", p.status)
        if result != {"FINISHED"}:
            finish(4)
            return None
        state["phase"] = "building"
        return 1.0
    if state["phase"] == "building":
        if p.status != state["status"]:
            state["status"] = p.status
            log("status:", p.status)
        if mod._state["busy"]:
            if time.time() - state["t0"] > TIMEOUT:
                log("timed out")
                finish(5)
                return None
            return 1.0
        log("final status:", p.status)
        log("objects:", len(bpy.data.objects), "| frames:", scene.frame_start, scene.frame_end,
            "| fps:", scene.render.fps, "| camera:", scene.camera.name if scene.camera else None)
        bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, BLEND))
        finish(0 if p.status.startswith("Scene built") else 6)
        return None
    return None


bpy.app.timers.register(tick, first_interval=3.0)
