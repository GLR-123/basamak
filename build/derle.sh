#!/usr/bin/env bash
# Kullanım: bash build/derle.sh  (Linux; makensis yolu MAKENSIS ile verilebilir)
set -euo pipefail
cd "$(dirname "$0")/.."
V=$(node -p "require('./package.json').version")
rm -rf dist
npx electron-builder --win dir --x64 --publish never
( cd dist/win-unpacked
  find . -type f | sed 's|^\./||;s|/|\\|g;s|.*|Delete "$INSTDIR\\&"|'
  find . -mindepth 1 -type d | sort -r | sed 's|^\./||;s|/|\\|g;s|.*|RMDir "$INSTDIR\\&"|' ) > build/silinecek.nsh
"${MAKENSIS:-makensis}" -V2 -INPUTCHARSET UTF8 "-DSURUM=$V" build/kurulum.nsi
ls -la dist/*.exe
