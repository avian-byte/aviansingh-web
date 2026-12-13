#!/usr/bin/env bash
# Privacy render of the Alpha Training coaching clip (COMPLIANCE P-19). No parental consent, so no athlete may be
# identifiable: face detection is unreliable on downward-facing heads, so instead the whole floor region (every pixel
# below y=136 of 480, feathered from y=112) is pixelated to 24 px blocks and blurred, in every frame. Only the band
# above it (shelving and Avian's head) stays sharp. Athletes' heads never rise above y≈165 in the source (checked frame
# by frame at 2 fps, 41 stills, 2026-12-12). A black-and-brass duotone grade fits the Noir & Brass identity.
#
#   scripts/privacy-video.sh <source.mp4> <out-dir>
# Writes alpha-training-session.mp4, .webm and -poster.jpg. Check stills from the output before committing.
set -euo pipefail
SRC="$1"; OUT="$2"
FC="[0:v]scale=848:480,format=yuv444p,split[s][b];[b]scale=36:20:flags=area,scale=848:480:flags=neighbor,gblur=sigma=14[bl];color=black:s=848x480:r=30000/1001,format=yuv444p,geq=lum='clip((Y-112)*255/24\,0\,255)':cb='clip((Y-112)*255/24\,0\,255)':cr='clip((Y-112)*255/24\,0\,255)'[m];[s][bl][m]maskedmerge,format=rgb24,colorchannelmixer=.30:.59:.11:0:.27:.52:.10:0:.21:.40:.08:0,eq=contrast=1.18:brightness=-0.03,format=yuv420p[v]"
ffmpeg -v error -y -i "$SRC" -filter_complex "$FC" -map "[v]" -an -t 20.38 -c:v libx264 -crf 25 -preset slow -movflags +faststart "$OUT/alpha-training-session.mp4"
# The WebM and poster are derived from the treated MP4, so they can only contain what was checked.
ffmpeg -v error -y -i "$OUT/alpha-training-session.mp4" -an -c:v libvpx-vp9 -b:v 0 -crf 38 -row-mt 1 "$OUT/alpha-training-session.webm"
ffmpeg -v error -y -ss 18.5 -i "$OUT/alpha-training-session.mp4" -frames:v 1 -q:v 4 "$OUT/alpha-training-session-poster.jpg"
