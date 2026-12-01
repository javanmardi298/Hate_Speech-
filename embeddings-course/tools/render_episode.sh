#!/bin/bash
# Final render of one episode (bible 3.10 Steps 5–7): video, thumbnail, audio mastering, final checks.
# SERIES=emb (default), lm or rag. Outputs: out/epNN.mp4 (EMB) or out/<code>/<code>-epNN.mp4.
set -e
N=$1; NN=$(printf '%02d' $N)
export SERIES=${SERIES:-emb}
ROOT=$(cd "$(dirname "$0")/.." && pwd); cd "$ROOT/remotion"
if [ "$SERIES" = emb ]; then COMP=Ep$NN; BASE=../out/ep$NN; else COMP=${SERIES^^}Ep$NN; mkdir -p ../out/$SERIES; BASE=../out/$SERIES/$SERIES-ep$NN; fi
npm run sync >/dev/null
npx remotion render src/index.ts $COMP $BASE.mp4 --codec=h264 --crf=18 --concurrency=${CONC:-3} --log=error
npx remotion still src/index.ts $COMP-Thumb ${BASE}_thumbnail.png --frame=0 --log=error
cd "$ROOT" && python3 tools/master_audio.py --episodes $N
python3 tools/check_episode.py --episodes $N --stage final --quiet || true
echo "RENDER_DONE $SERIES $N"
