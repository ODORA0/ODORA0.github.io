#!/bin/sh
# Converts an image to WebP the way the rest of the site's images are made.
#
#   scripts/webp.sh <image> <output-dir> [name]
#
# Writes <name>.webp (at most 1600px wide) and, if the image is wider than 640px,
# <name>-sm.webp at 640px for phones, grids and thumbnails. Transparency is kept and
# metadata (camera, GPS) is stripped. Needs cwebp (brew install webp) and macOS sips.
set -eu
in=$1
out=$2
name=${3:-$(basename "${in%.*}")}
mkdir -p "$out"
w=$(sips -g pixelWidth "$in" | awk '/pixelWidth/ {print $2}')

enc() { # enc <width or 0> <file>
  cwebp -quiet -q 80 -alpha_q 90 -m 6 -metadata none -resize "$1" 0 "$in" -o "$2"
}
if [ "$w" -gt 1600 ]; then enc 1600 "$out/$name.webp"; else enc 0 "$out/$name.webp"; fi
if [ "$w" -gt 640 ]; then enc 640 "$out/$name-sm.webp"; fi

for f in "$out/$name.webp" "$out/$name-sm.webp"; do
  [ -f "$f" ] && echo "$f  $(sips -g pixelWidth -g pixelHeight "$f" | awk '/pixel/ {printf "%s ", $2}') $(($(stat -f%z "$f") / 1024))KB"
done
