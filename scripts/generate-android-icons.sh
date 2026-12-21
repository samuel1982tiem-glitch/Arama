#!/usr/bin/env bash
set -euo pipefail

SRC="public/app-icon.png"
RES_DIR="${1:-android-res}"
BG_COLOR="#0F2465"

if [ ! -f "$SRC" ]; then
  echo "Source icon not found: $SRC" >&2
  exit 1
fi

if ! command -v convert >/dev/null 2>&1; then
  echo "ImageMagick 'convert' command not found" >&2
  exit 1
fi

generate_density() {
  local density="$1"
  local legacy_size="$2"
  local fg_size="$3"
  local inner_size="$4"
  local out_dir="${RES_DIR}/mipmap-${density}"
  mkdir -p "$out_dir"

  # Legacy square icon
  convert "$SRC" -resize "${legacy_size}x${legacy_size}!" -strip -define png:compression-level=9 "${out_dir}/ic_launcher.png"

  # Legacy round icon (masked circle)
  local half=$((legacy_size / 2))
  convert "$SRC" -resize "${legacy_size}x${legacy_size}!" \
    \( -size "${legacy_size}x${legacy_size}" xc:none -fill white -draw "circle ${half},${half} ${half},0" \) \
    -alpha off -compose CopyOpacity -composite -strip -define png:compression-level=9 \
    "${out_dir}/ic_launcher_round.png"

  # Adaptive foreground icon centered with generous safe-zone margin
  convert -size "${fg_size}x${fg_size}" "xc:${BG_COLOR}" \
    \( "$SRC" -resize "${inner_size}x${inner_size}!" \) \
    -gravity center -compose over -composite -strip -define png:compression-level=9 \
    "${out_dir}/ic_launcher_foreground.png"
}

generate_density "mdpi"    48  108  78
generate_density "hdpi"    72  162 117
generate_density "xhdpi"   96  216 156
generate_density "xxhdpi"  144 324 234
generate_density "xxxhdpi" 192 432 312

mkdir -p "${RES_DIR}/values"
cat > "${RES_DIR}/values/ic_launcher_background.xml" <<EOF
<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="ic_launcher_background">${BG_COLOR}</color>
</resources>
EOF

mkdir -p "${RES_DIR}/mipmap-anydpi-v26"
cat > "${RES_DIR}/mipmap-anydpi-v26/ic_launcher.xml" <<'EOF'
<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/ic_launcher_background"/>
    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>
</adaptive-icon>
EOF

cp "${RES_DIR}/mipmap-anydpi-v26/ic_launcher.xml" "${RES_DIR}/mipmap-anydpi-v26/ic_launcher_round.xml"

echo "Generated Android launcher icons in ${RES_DIR}"
