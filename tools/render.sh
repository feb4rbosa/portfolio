#!/bin/sh
# Run from repository root. Requires g++, FFmpeg and ImageMagick.
set -eu
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
g++ -O3 -ffast-math -fopenmp tools/studio.cpp -o "$work/render"
for m in 0 1; do
  w=1280; h=720
  if [ "$m" = 1 ]; then w=720; h=1152; fi
  "$work/render" "$m" 269 light | convert -size "${w}x720" -depth 8 rgb:- -quality 95 "assets/day$m.webp"
  "$work/render" "$m" 269 | convert -size "${w}x720" -depth 8 rgb:- -quality 95 "assets/frame$m.webp"
  "$work/render" "$m" | ffmpeg -y -loglevel error -f rawvideo -s "${w}x$h" -r 60 -pix_fmt rgb24 -i - -c:v libx264 -pix_fmt yuv420p -preset medium -crf 24 -movflags +faststart "assets/take$m.mp4"
done
