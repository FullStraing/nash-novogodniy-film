#!/usr/bin/env bash
# Builds public/examples/hero.mp4: the hero still with a moving cartoon on the TV screen.
# Usage: scripts/make-hero.sh [tv-clip.mp4]
#   With a clip: the clip is warped into the TV screen.
#   Without: the picture already on the TV gets a slow camera push-in, so the screen is alive.
set -euo pipefail
cd "$(dirname "$0")/../public/examples"

# TV screen corners in hero.jpg (1344x756): top-left, top-right, bottom-left, bottom-right.
TL="107:94"; TR="488:134"; BL="110:372"; BR="489:355"
W=1344; H=756; SECONDS_LONG=8; FPS=25
WORK=$(mktemp -d); trap 'rm -rf "$WORK"' EXIT

if [ "${1:-}" ]; then
  ffmpeg -y -loglevel error -i "$1" -t $SECONDS_LONG -an \
    -vf "scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},fps=$FPS" "$WORK/screen.mp4"
else
  # Unwarp what is on the TV, then push in slowly.
  ffmpeg -y -loglevel error -i hero.jpg -vf "perspective=${TL}:${TR}:${BL}:${BR}:sense=source,scale=2688:1512" "$WORK/flat.png"
  ffmpeg -y -loglevel error -loop 1 -i "$WORK/flat.png" -t $SECONDS_LONG \
    -vf "zoompan=z='1+0.05*(1-cos(2*PI*on/($SECONDS_LONG*$FPS)))':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=${W}x${H}:fps=$FPS" "$WORK/screen.mp4"
fi

# Warp the screen clip into the TV quad, cut it out with a mask of that quad, lay it over the still.
# Inside a clockwise convex quad every edge cross product is non-negative.
MASK="gte(381*(Y-94)-40*(X-107),0)*gte((Y-134)-221*(X-488),0)*gte(-379*(Y-355)-17*(X-489),0)*gte(-3*(Y-372)+278*(X-110),0)"
ffmpeg -y -loglevel error -f lavfi -i "color=black:s=${W}x${H}" -frames:v 1 \
  -vf "format=gray,geq=lum='255*${MASK}'" "$WORK/mask.png"
ffmpeg -y -loglevel error -loop 1 -i hero.jpg -i "$WORK/screen.mp4" -loop 1 -i "$WORK/mask.png" \
  -filter_complex "[1]perspective=${TL}:${TR}:${BL}:${BR}:sense=destination[warp];[2]format=gray[m];[warp][m]alphamerge[ov];[0][ov]overlay=shortest=1,format=yuv420p" \
  -t $SECONDS_LONG -r $FPS -c:v libx264 -crf 24 -preset slow -movflags +faststart -an hero.mp4
echo "hero.mp4: $(du -h hero.mp4 | cut -f1)"
