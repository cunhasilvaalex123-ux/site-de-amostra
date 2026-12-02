#!/usr/bin/env bash
# Generates web-delivery DERIVATIVES from the original Google Flow videos.
# Originals in media-source/video are only READ, never modified (see SHA256SUMS).
# Why derivatives: originals have 2–4 keyframes per clip, so scroll-driven seeking
# (video.currentTime) would decode from distant keyframes and stutter. The scrub
# derivatives use a short GOP; audio is dropped (site video is always muted).
set -euo pipefail
cd "$(dirname "$0")/.."
SRC=media-source/video
OUT=public/media
A=$SRC/f694f7f9-cinematic-geospatial-engineering.mp4
B=$SRC/3a947a9a-surveyor-land-architecture.mp4
C=$SRC/1f310cc2-advanced-topographic-surveying.mp4
(cd $SRC && sha256sum -c SHA256SUMS)

enc() { # in start end out width gop crf
  ffmpeg -v error -y -ss "$2" -to "$3" -i "$1" -an -vf "scale=$5:-2:flags=lanczos" \
    -c:v libx264 -preset slow -crf "$7" -g "$6" -keyint_min "$6" -sc_threshold 0 \
    -pix_fmt yuv420p -movflags +faststart "$OUT/video/$4"
}
# (hero is the continuous loop below)
# Scroll-scrubbed sequences
enc "$A" 2.125 10.03 seq-f694-1280.mp4 1280 4 21
enc "$A" 2.125 10.03 seq-f694-960.mp4 960 2 24
enc "$B" 6.75 10.03 seq-3a94-1280.mp4 1280 4 21
enc "$B" 6.75 10.03 seq-3a94-960.mp4 960 2 24

still() { # in time name
  ffmpeg -v error -y -ss "$2" -i "$1" -frames:v 1 -q:v 2 "/tmp/_still.png" 2>/dev/null || ffmpeg -v error -y -ss "$2" -i "$1" -frames:v 1 /tmp/_still.png
  for w in 1280 640; do
    ffmpeg -v error -y -i /tmp/_still.png -vf "scale=$w:-2:flags=lanczos" -c:v libwebp -quality 84 "$OUT/stills/$3-$w.webp"
    ffmpeg -v error -y -i /tmp/_still.png -vf "scale=$w:-2:flags=lanczos" -q:v 3 "$OUT/stills/$3-$w.jpg"
  done
}
still "$A" 0.0   hero-first
still "$A" 2.08  hero-hold
still "$A" 2.9   field-crew
still "$A" 4.4   instrument
still "$A" 5.6   lens-hud
still "$A" 7.4   contour-model
still "$A" 9.95  architecture-hills
still "$B" 0.0   valley-raw
still "$B" 1.95  valley-contours
still "$B" 3.0   surveyor-ridge
still "$B" 5.0   lens-contours
still "$B" 7.0   house-contours
still "$B" 9.95  house-gnss
still "$C" 0.1   drone-desert
still "$C" 4.6   dtm-desert
still "$C" 7.8   architecture-desert
rm -f /tmp/_still.png
ls -la $OUT/video $OUT/stills | head -60

# ---- v2: continuous hero loop + "living image" clips (all separate derivatives) ----
loopenc() { # in start end out width crf
  ffmpeg -v error -y -ss "$2" -to "$3" -i "$1" -an -vf "scale=$4:-2:flags=lanczos" \
    -c:v libx264 -preset slow -crf "$5" -g 24 -pix_fmt yuv420p -movflags +faststart "$OUT/video/$6"
}
loopenc "$A" 0 10.0 1280 22 hero-loop-f694-1280.mp4
loopenc "$A" 0 10.0 960 25 hero-loop-f694-960.mp4
mkdir -p "$OUT/video/clips"
loopenc "$B" 0 2.0 960 24 clips/valley.mp4
loopenc "$B" 2.05 4.25 960 24 clips/surveyor.mp4
loopenc "$B" 4.35 6.7 960 24 clips/lens.mp4
loopenc "$B" 6.8 10.0 960 24 clips/house.mp4
loopenc "$C" 3.35 5.6 960 24 clips/dtm.mp4
loopenc "$C" 6.4 7.9 960 24 clips/arch-desert.mp4
loopenc "$A" 7.0 8.3 960 24 clips/model.mp4
loopenc "$A" 0 2.1 960 24 clips/drone.mp4
ls -la $OUT/video $OUT/video/clips

# ---- v3: two-video hero playlist (public/videos/hero) ----
# Source resolution is 1280x720: the "1080" tier is the high-quality desktop encode at the
# native size (upscaling would add bytes, not detail). The "720" tier is lighter for phones.
HERO=public/videos/hero
mkdir -p "$HERO"
heroset() { # index source
  ffmpeg -v error -y -i "$2" -an -c:v libx264 -preset slow -crf 20 -pix_fmt yuv420p -movflags +faststart "$HERO/hero-$1-1080.mp4"
  ffmpeg -v error -y -i "$2" -an -c:v libvpx-vp9 -crf 32 -b:v 0 -row-mt 1 -deadline good -cpu-used 2 -pix_fmt yuv420p "$HERO/hero-$1-1080.webm"
  ffmpeg -v error -y -i "$2" -an -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -movflags +faststart "$HERO/hero-$1-720.mp4"
  ffmpeg -v error -y -ss 0 -i "$2" -frames:v 1 -c:v libwebp -quality 85 "$HERO/hero-$1-poster.webp"
}
heroset 1 "$A"   # f694 — strongest opening
heroset 2 "$C"   # 1f31
ls -la "$HERO"
