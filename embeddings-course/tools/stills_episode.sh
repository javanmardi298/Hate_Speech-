#!/bin/bash
# Re-render only the review stills sheet of one episode (after a layout fix). SERIES=emb|lm|rag.
set -e
N=$1; NN=$(printf '%02d' $N)
export SERIES=${SERIES:-emb}
export REMOTION_CHROME=${REMOTION_CHROME:-/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell}
ROOT=$(cd "$(dirname "$0")/.." && pwd); cd "$ROOT"
if [ "$SERIES" = emb ]; then EPD=episodes/ep$NN; COMP=Ep$NN; else EPD=series/$SERIES/episodes/ep$NN; COMP=${SERIES^^}Ep$NN; fi
sed -n '/^cd remotion/,/^PY$/p' tools/prep_episode.sh > /tmp/claude-0/stills_body.sh
EPD=$EPD COMP=$COMP SERIES=$SERIES NN=$NN bash -c "set -e; EPD=$EPD; COMP=$COMP; SERIES=$SERIES; NN=$NN; $(sed "s#\$EPD#$EPD#g; s#\$COMP#$COMP#g; s#\$SERIES#$SERIES#g; s#\$NN#$NN#g" /tmp/claude-0/stills_body.sh)"
echo "STILLS_OK $SERIES $N"
