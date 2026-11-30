#!/usr/bin/env bash
# Puts the three overlay grids on your recorded clip and exports a 9:16 reel.
#
#   ./composite.sh my-take.mp4                    # uses the clip's own audio
#   ./composite.sh my-take.mp4 beat.mp3           # mixes a quiet music bed under your voice
#   CUT1=4.8 CUT2=9.6 ./composite.sh my-take.mp4  # set the moments each grid swaps
#
# CUT1 / CUT2 are the seconds where you start round 2 and round 3
# (the moment you raise your hands back to "this gets views").
set -euo pipefail
cd "$(dirname "$0")"

IN=${1:?usage: ./composite.sh <clip> [music]}
MUSIC=${2:-}
CUT1=${CUT1:-5}
CUT2=${CUT2:-10}
OUT=${OUT:-reel-final.mp4}

# Scale to cover 1080x1920 then centre-crop, so any phone clip works.
FIT="scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1,fps=30"
VF="[0:v]${FIT}[base];\
[base][1:v]overlay=enable='lt(t,${CUT1})'[a];\
[a][2:v]overlay=enable='between(t,${CUT1},${CUT2})'[b];\
[b][3:v]overlay=enable='gte(t,${CUT2})'[v]"

if [[ -n "$MUSIC" ]]; then
  ffmpeg -y -i "$IN" -i overlays/overlay-1.png -i overlays/overlay-2.png -i overlays/overlay-3.png \
    -stream_loop -1 -i "$MUSIC" \
    -filter_complex "${VF};[4:a]volume=0.18[m];[0:a][m]amix=inputs=2:duration=first:normalize=0[aout]" \
    -map "[v]" -map "[aout]" -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p \
    -c:a aac -b:a 192k -movflags +faststart "$OUT"
else
  ffmpeg -y -i "$IN" -i overlays/overlay-1.png -i overlays/overlay-2.png -i overlays/overlay-3.png \
    -filter_complex "$VF" -map "[v]" -map 0:a? -c:v libx264 -preset medium -crf 18 \
    -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "$OUT"
fi
echo "Done: $OUT"
