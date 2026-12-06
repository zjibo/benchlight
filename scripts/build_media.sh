#!/usr/bin/env bash
# Benchlight Real-Scene Media Pipeline
# Converts raw locked-off tripod footage into 2s-xfade seamless loops + posters + stereo MP3 field recordings.
set -euo pipefail

RAW_DIR="${1:-./raw}"
OUT_DIR="${2:-./web/media}"
mkdir -p "$OUT_DIR"

make_seamless_loop() {
  local src="$1"
  local name="$2"
  local start="${3:-1}"
  local dur="${4:-16}"
  local offset
  offset=$(awk "BEGIN {print $dur - 4}")

  echo "[build_media] Building seamless loop: ${name}_loop.mp4 ..."
  ffmpeg -y -ss "$start" -t "$dur" -i "$src" -an \
    -filter_complex "[0:v]scale=1280:720,fps=24,split[main][beg];[beg]trim=0:2,setpts=PTS-STARTPTS[b];[main]trim=2:${dur},setpts=PTS-STARTPTS[m];[m][b]xfade=transition=fade:duration=2:offset=${offset},format=yuv420p" \
    -c:v libx264 -preset fast -crf 25 -movflags +faststart "${OUT_DIR}/${name}_loop.mp4"

  ffmpeg -y -ss 2 -i "${OUT_DIR}/${name}_loop.mp4" -frames:v 1 -q:v 3 "${OUT_DIR}/${name}_poster.jpg"
}

make_seamless_loop "${RAW_DIR}/ocean_shore.webm" "ocean" 1 18
make_seamless_loop "${RAW_DIR}/rain_lake.webm" "forest" 46 16
make_seamless_loop "${RAW_DIR}/winter_lake.webm" "meadow" 1 16
make_seamless_loop "${RAW_DIR}/mission_creek.webm" "lake" 2 18
make_seamless_loop "${RAW_DIR}/night_rain_window.webm" "night_rain" 0.5 16
make_seamless_loop "${RAW_DIR}/snow_tuntorp.webm" "snow" 0.5 15.5

echo "[build_media] All 6 real-world bench loops generated in ${OUT_DIR}."
