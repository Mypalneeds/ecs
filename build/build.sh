#!/bin/sh
set -e
OUT="$1"; D=$(dirname "$0")
rm -rf "$OUT/site"; mkdir -p "$OUT/site"
python3 -I "$D/gen.py" "$OUT/site"
python3 -I "$D/extras.py" "$OUT/site"
