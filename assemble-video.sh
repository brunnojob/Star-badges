#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
tmp=$(mktemp media/github.mp4.XXXXXX)
trap 'rm -f "$tmp"' EXIT
cat recordings/starstruck/part-[0-9][0-9] > "$tmp"
echo "2f8840b5f1fd39ec4f843c22e9bc59eea705caa6d079351f4f6b241631633b7c  $tmp" | sha256sum --check
chmod 644 "$tmp"
mv "$tmp" media/github.mp4
