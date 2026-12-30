#!/bin/sh
# Renders public/share.png from share.html and every app icon from public/favicon.svg.
# Needs Google Chrome, ImageMagick, and pngquant.
set -e
cd "$(dirname "$0")"
chrome="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

shoot() { # <page url> <output> <width> <height>
  "$chrome" --headless --disable-gpu --hide-scrollbars --allow-file-access-from-files \
    --user-data-dir="$tmp/profile" --default-background-color=00000000 \
    --virtual-time-budget=2000 --window-size="$3,$4" --screenshot="$2" "$1" 2>/dev/null
}

icon() { # <name> <sed expression that adapts the icon>
  { printf '<style>body{margin:0}svg{display:block;width:1024px}</style>'
    sed "$2" ../public/favicon.svg; } > "$tmp/$1.html"
  shoot "file://$tmp/$1.html" "$tmp/$1.png" 1024 1024
}

save() { # <source> <size> <output>
  magick "$1" -resize "$2" "$tmp/out.png"
  pngquant --force --speed 1 --output "../public/$3" "$tmp/out.png"
}

icon rounded ''
icon square 's/rx="112"/rx="0"/'
# Android can crop a maskable icon to its middle 80%, so the art is smaller.
icon maskable 's/rx="112"/rx="0"/; s/id="art"/transform="translate(256 256) scale(.74) translate(-256 -256)"/'

save "$tmp/rounded.png" 96x96 favicon-96.png
save "$tmp/rounded.png" 192x192 icon192_rounded.png
save "$tmp/rounded.png" 512x512 icon512_rounded.png
save "$tmp/maskable.png" 512x512 icon512_maskable.png
save "$tmp/square.png" 180x180 apple-touch-icon.png

shoot "file://$PWD/share.html" "$tmp/share.png" 1200 630
save "$tmp/share.png" 1200x630 share.png
