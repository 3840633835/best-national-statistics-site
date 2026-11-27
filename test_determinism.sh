#!/bin/sh
# StatAtlas China — determinism test. Runs main.ts twice into two fresh
# output directories and checks the two hand-ins are byte-identical, the
# dossier parses, and the screenshots are in place. Exits 0 only on PASS.
set -e
cd "$(dirname "$0")"
rm -rf /tmp/statatlas-out1 /tmp/statatlas-out2
mkdir -p /tmp/statatlas-out1 /tmp/statatlas-out2
MAKEFUN_OUTPUT_DIR=/tmp/statatlas-out1 node main.ts
MAKEFUN_OUTPUT_DIR=/tmp/statatlas-out2 node main.ts
diff -r /tmp/statatlas-out1 /tmp/statatlas-out2
node -e "const d=require('/tmp/statatlas-out1/dossier.json'); if(!d||typeof d!=='object') throw new Error('dossier did not parse'); console.log('dossier parses, keys:', Object.keys(d).join(','))"
test -f /tmp/statatlas-out1/app/index.html
shots=$(ls /tmp/statatlas-out1/screenshots | wc -l)
test "$shots" -ge 3 && test "$shots" -le 4
echo "ALL CHECKS PASSED"
