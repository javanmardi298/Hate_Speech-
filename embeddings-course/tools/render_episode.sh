#!/bin/bash
# Final render of one episode (guide 3.10 Steps 5–7): video, thumbnail, audio mastering, final checks.
set -e
N=$1; NN=$(printf '%02d' $N)
ROOT=$(cd "$(dirname "$0")/.." && pwd); cd "$ROOT/remotion"
npm run sync >/dev/null
npx remotion render src/index.ts Ep$NN ../out/ep$NN.mp4 --codec=h264 --crf=18 --concurrency=${CONC:-3} --log=error
npx remotion still src/index.ts Ep$NN-Thumb ../out/ep${NN}_thumbnail.png --frame=0 --log=error
cd "$ROOT" && python3 tools/master_audio.py --episodes $N
python3 tools/check_episode.py --episodes $N --stage final --quiet || true
echo "RENDER_DONE $N"
