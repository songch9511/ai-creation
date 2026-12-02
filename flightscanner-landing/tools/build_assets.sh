#!/bin/sh
# Turn a generated video into the files the page uses.
#   sh tools/build_assets.sh video/final_1080p.mp4 [height] [assets subfolder]
# hero-scrub.mp4 is encoded with every frame as a keyframe, so scrolling can seek to any frame instantly.
set -e
SRC="$1"; H="${2:-1080}"
OUT="$(dirname "$0")/../site/assets${3:+/$3}"
mkdir -p "$OUT"
ffmpeg -loglevel error -y -i "$SRC" -an -vf "scale=-2:${H}:flags=lanczos" \
  -c:v libx264 -preset slow -crf 21 -g 1 -pix_fmt yuv420p -movflags +faststart "$OUT/hero-scrub.mp4"
ffmpeg -loglevel error -y -i "$SRC" -frames:v 1 -vf "scale=-2:${H}:flags=lanczos" -q:v 3 "$OUT/hero-poster.jpg"
ffmpeg -loglevel error -y -ss "${SKYLINE_AT:-7.6}" -i "$SRC" -frames:v 1 -vf "scale=-2:${H}:flags=lanczos" -q:v 3 "$OUT/skyline.jpg"
ls -la "$OUT"
