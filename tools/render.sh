#!/bin/sh
# Run from repository root. Requires g++, FFmpeg and ImageMagick.
set -eu
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
g++ -O3 -ffast-math -fopenmp tools/studio.cpp -o "$work/render"
for art in comic hand fatec; do
  convert "tools/textures/$art.webp" -depth 8 "rgb:$work/$art.rgb"
done
render() (cd "$work"; ./render "$@")
{ printf 'const lidFrames = ['; POSE=1 render 0; printf ','; POSE=1 render 1; printf '];\n'; } > camera.js
for m in 0 1; do
  w=1280; h=720
  if [ "$m" = 1 ]; then w=720; h=1152; fi
  DAY=1 render "$m" 329 | convert -size "${w}x720" -depth 8 rgb:- -quality 95 "assets/day$m.webp"
  render "$m" 329 | convert -size "${w}x720" -depth 8 rgb:- -quality 95 "assets/frame$m.webp"
  for variant in take daylight; do
    if [ "$variant" = daylight ]; then export DAY=1; else unset DAY; fi
    render "$m" | ffmpeg -y -loglevel error -f rawvideo -s "${w}x$h" -r 60 -pix_fmt rgb24 -i - -c:v libx264 -pix_fmt yuv420p -preset medium -crf 21 -movflags +faststart "assets/$variant$m.mp4"
  done
  unset DAY
done
