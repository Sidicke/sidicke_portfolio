#!/usr/bin/env bash
set -euo pipefail

# Optimise les médias du portfolio.
# Dépendances : ffmpeg, ffprobe, Python 3 + Pillow.
# Les sources optionnelles sont lues dans media/ ; les fichiers déjà livrés
# à la racine du dépôt servent de repli pour cette version.

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

HERO_DESKTOP="public/media/hero/desktop"
HERO_MOBILE="public/media/hero/mobile"
BLENDER="public/media/blender"
TEKBOT="public/media/projects/tekbot"
ZENN="public/media/projects/zennshop"
MOTION="public/media/proofs/motion-ai"
EDIT="public/media/proofs/video-edit"

mkdir -p "$HERO_DESKTOP" "$HERO_MOBILE" "$BLENDER" "$TEKBOT" "$ZENN" "$MOTION" "$EDIT"

webp() {
  local src="$1" dst="$2" width="$3" quality="$4"
  python3 - "$src" "$dst" "$width" "$quality" <<'PY'
import sys
from PIL import Image
src, dst, width, quality = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
im = Image.open(src).convert("RGBA")
if im.width > width:
    im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
im.save(dst, "WEBP", quality=quality, method=6, alpha_quality=95)
PY
}

still() {
  local video="$1" time="$2" png="$3"
  ffmpeg -y -v error -ss "$time" -i "$video" -frames:v 1 "$png"
}

# 1. Interview Tekbot : MP4 H.264 main + WebM VP9 + poster.
echo "-> Interview Tekbot"
TEKBOT_SRC="media/tekbot_source.mp4"
[[ -f "$TEKBOT_SRC" ]] || TEKBOT_SRC="tekbot_video.mp4"
ffmpeg -y -v error -i "$TEKBOT_SRC" \
  -c:v libx264 -profile:v main -level 3.1 -pix_fmt yuv420p -crf 24 -preset slow \
  -movflags +faststart -c:a aac -b:a 128k -ar 44100 "$TEKBOT/interview.mp4"
ffmpeg -y -v error -i "$TEKBOT_SRC" \
  -c:v libvpx-vp9 -crf 34 -b:v 0 -row-mt 1 -c:a libopus -b:a 96k "$TEKBOT/interview.webm"
still "$TEKBOT/interview.mp4" 3 /tmp/tekbot-poster.png
webp /tmp/tekbot-poster.png "$TEKBOT/interview-poster.webp" 478 86

# 2. Séquence Hero RGBA -> WebP alpha.
if compgen -G "renders/hero_seq/frame_*.png" >/dev/null; then
  echo "-> Séquence Hero"
  python3 - <<'PY'
import glob, os
from PIL import Image
frames = sorted(glob.glob("renders/hero_seq/frame_*.png"))
os.makedirs("public/media/hero/desktop", exist_ok=True)
os.makedirs("public/media/hero/mobile", exist_ok=True)
for i, path in enumerate(frames, 1):
    im = Image.open(path).convert("RGBA")
    desktop = im.resize((1280, 720), Image.LANCZOS)
    desktop.save(f"public/media/hero/desktop/frame_{i:04d}.webp", "WEBP", quality=78, method=6, alpha_quality=95)
    if i % 2 == 1:
        mobile = im.resize((768, 432), Image.LANCZOS)
        mobile.save(f"public/media/hero/mobile/frame_{(i + 1) // 2:04d}.webp", "WEBP", quality=72, method=6, alpha_quality=95)
    if i % 15 == 0 or i == len(frames):
        print(f"   {i}/{len(frames)}")
poster = Image.open(frames[-1]).convert("RGBA").resize((1280, 720), Image.LANCZOS)
poster.save("public/media/hero/hero-poster.webp", "WEBP", quality=86, method=6, alpha_quality=95)
PY
fi

# 3. Passes Blender alignées.
if [[ -f "renders/blender/pass-beauty.png" ]]; then
  echo "-> Passes Blender"
  for pass in pass-wireframe pass-clay pass-beauty; do
    webp "renders/blender/${pass}.png" "$BLENDER/${pass}.webp" 1280 86
  done
fi

# 4. Turntable : 180 frames RGBA -> fond opaque #0A0B0E -> MP4 + WebM.
if compgen -G "renders/blender/turntable/frame_*.png" >/dev/null; then
  echo "-> Turntable"
  ffmpeg -y -v error -framerate 30 -i "renders/blender/turntable/frame_%04d.png" \
    -f lavfi -i "color=c=0x0A0B0E:s=1280x720:r=30" \
    -filter_complex "[1][0]overlay=shortest=1" -t 6 \
    -c:v libx264 -profile:v main -pix_fmt yuv420p -crf 25 -preset slow \
    -movflags +faststart -an "$BLENDER/turntable.mp4"
  ffmpeg -y -v error -framerate 30 -i "renders/blender/turntable/frame_%04d.png" \
    -f lavfi -i "color=c=0x0A0B0E:s=1280x720:r=30" \
    -filter_complex "[1][0]overlay=shortest=1" -t 6 \
    -c:v libvpx-vp9 -crf 34 -b:v 0 -row-mt 1 -an "$BLENDER/turntable.webm"
  ffmpeg -y -v error -i "$BLENDER/turntable.mp4" -frames:v 1 /tmp/turntable-poster.png
  webp /tmp/turntable-poster.png "$BLENDER/turntable-poster.webp" 1280 85
fi

# 5. Films et captures ZennShop.
if [[ -f "ZennShop_Launch_Film_FINAL_16x9.mp4" ]]; then
  echo "-> Films ZennShop"
  ffmpeg -y -v error -i "ZennShop_Launch_Film_FINAL_16x9.mp4" \
    -vf "scale=1280:-2" -c:v libx264 -profile:v main -pix_fmt yuv420p -crf 25 -preset slow \
    -movflags +faststart -c:a aac -b:a 128k "$ZENN/launch-16x9.mp4"
  ffmpeg -y -v error -ss 5 -t 10 -i "ZennShop_Launch_Film_FINAL_16x9.mp4" -an \
    -vf "scale=1280:-2" -c:v libx264 -profile:v main -pix_fmt yuv420p -crf 27 -preset slow \
    -movflags +faststart "$ZENN/launch-16x9-preview.mp4"
  still "$ZENN/launch-16x9.mp4" 5 /tmp/zenn-16.png
  webp /tmp/zenn-16.png "$ZENN/launch-16x9-poster.webp" 1280 84
fi
if [[ -f "ZennShop_Launch_Film_FINAL_9x16.mp4" ]]; then
  ffmpeg -y -v error -i "ZennShop_Launch_Film_FINAL_9x16.mp4" \
    -vf "scale=720:-2" -c:v libx264 -profile:v main -pix_fmt yuv420p -crf 25 -preset slow \
    -movflags +faststart -c:a aac -b:a 128k "$ZENN/launch-9x16.mp4"
  ffmpeg -y -v error -ss 5 -t 10 -i "ZennShop_Launch_Film_FINAL_9x16.mp4" -an \
    -vf "scale=720:-2" -c:v libx264 -profile:v main -pix_fmt yuv420p -crf 28 -preset slow \
    -movflags +faststart "$ZENN/launch-9x16-preview.mp4"
  still "$ZENN/launch-9x16.mp4" 5 /tmp/zenn-9.png
  webp /tmp/zenn-9.png "$ZENN/launch-9x16-poster.webp" 720 84
fi
for file in public/assets/zennshop/*.png; do
  [[ -f "$file" ]] || continue
  name="$(basename "$file" .png)"
  width=1440
  [[ "$name" == *mobile* ]] && width=375
  webp "$file" "$ZENN/${name}.webp" "$width" 83
done

# 6. Montage vidéo : video 1 (Cars), video 2 (clés 3D).
if [[ -f "video 1.mp4" ]]; then
  echo "-> Montage vidéo 1"
  ffmpeg -y -v error -i "video 1.mp4" -vf "scale=720:-2" \
    -c:v libx264 -profile:v main -pix_fmt yuv420p -crf 25 -preset slow \
    -movflags +faststart -c:a aac -b:a 128k "$EDIT/cars.mp4"
  ffmpeg -y -v error -ss 2 -t 8 -i "video 1.mp4" -an -vf "scale=540:-2" \
    -c:v libx264 -profile:v main -pix_fmt yuv420p -crf 28 -preset slow \
    -movflags +faststart "$EDIT/cars-preview.mp4"
  still "$EDIT/cars.mp4" 2 /tmp/cars.png
  webp /tmp/cars.png "$EDIT/cars-poster.webp" 540 84
fi
if [[ -f "video 2.mp4" ]]; then
  echo "-> Montage vidéo 2"
  ffmpeg -y -v error -i "video 2.mp4" -vf "scale=720:-2" \
    -c:v libx264 -profile:v main -pix_fmt yuv420p -crf 25 -preset slow \
    -movflags +faststart -c:a aac -b:a 128k "$EDIT/cles-3d.mp4"
  ffmpeg -y -v error -ss 2 -t 8 -i "video 2.mp4" -an -vf "scale=540:-2" \
    -c:v libx264 -profile:v main -pix_fmt yuv420p -crf 28 -preset slow \
    -movflags +faststart "$EDIT/cles-3d-preview.mp4"
  still "$EDIT/cles-3d.mp4" 2 /tmp/cles.png
  webp /tmp/cles.png "$EDIT/cles-3d-poster.webp" 540 84
fi

echo "Optimisation terminée."
