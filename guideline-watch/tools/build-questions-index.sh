#!/usr/bin/env bash
# Rebuilds guideline-watch/questions-index.json from the RCEM Revision banks.
# Usage: tools/build-questions-index.sh /path/to/frcem-osce-prep
# Needs Node 18+ and network access for `npx esbuild`. Run it after a batch of
# new questions or stations is merged, or after editing topics.json.
set -euo pipefail
FRCEM="${1:?give the path to a clone of shakeymedic/frcem-osce-prep}"
HERE="$(cd "$(dirname "$0")/.." && pwd)"
TMP="$(mktemp -d)"
npx -y esbuild@0.24.0 "$HERE/tools/questions-index-entry.ts" --bundle --platform=node \
  --alias:@frcem="$FRCEM/client/src/data" --outfile="$TMP/index.js" --log-level=warning
node "$TMP/index.js" > "$TMP/index.json"
python3 - "$TMP/index.json" "$HERE/questions-index.json" <<'PY'
import json, sys
d = json.load(open(sys.argv[1]))
with open(sys.argv[2], 'w') as f:
    f.write('{"built": "%s", "count": %d, "items": [\n' % (d['built'], d['count']))
    f.write(',\n'.join(json.dumps(i, separators=(',', ':')) for i in d['items']))
    f.write('\n]}\n')
print('questions-index.json:', d['count'], 'items')
PY
rm -rf "$TMP"
