#!/bin/bash
# Prepare one episode after its scenes file and sections.json are written:
# re-time with the topic cards (re-uses the synthesized audio), draft chapters, captions,
# description, sync to Remotion, and render review stills of every scene (catches cue typos).
# SERIES=emb (default), lm or rag.
set -e
N=$1; NN=$(printf '%02d' $N)
export SERIES=${SERIES:-emb}
ROOT=$(cd "$(dirname "$0")/.." && pwd); cd "$ROOT"
if [ "$SERIES" = emb ]; then EPD=episodes/ep$NN; COMP=Ep$NN; else EPD=series/$SERIES/episodes/ep$NN; COMP=${SERIES^^}Ep$NN; fi
TTSPY=${TTSPY:-/home/user/ttsvenv/bin/python}
(cd tools && $TTSPY tts.py --episodes $N --engine kokoro --only-missing 2>&1 | grep -E "^ep|rror")
ffmpeg -y -loglevel error -i $EPD/narration.wav -af loudnorm=I=-14:TP=-1:LRA=11 -ar 48000 $EPD/narration_mix_norm.wav
python3 tools/make_description.py --episodes $N --draft-chapters >/dev/null || true
python3 tools/make_srt.py --episodes $N >/dev/null
python3 tools/make_description.py --episodes $N --allow-draft >/dev/null
python3 tools/check_episode.py --episodes $N --stage plan --quiet || true
cd remotion && npm run sync >/dev/null && npx tsc --noEmit
OUT=/tmp/claude-0/stills/$SERIES/ep$NN; mkdir -p $OUT; rm -f $OUT/*.png
FRAMES=$(python3 -c "
import json;t=json.load(open('../$EPD/timing.json'))
print(' '.join(str(round((s['start']+(s['end']-s['start'])*0.85)*30)) for s in t['scenes'] if s['kind'] in ('scene','notebook','title_sting')))")
for f in $FRAMES; do npx remotion still src/index.ts $COMP $OUT/$(printf '%06d' $f).png --frame=$f --scale=0.33 --log=error; done
/home/user/venv/bin/python - <<PY
from PIL import Image; import glob
fs=sorted(glob.glob("$OUT/0*.png")); ims=[Image.open(f) for f in fs]; w,h=ims[0].size; cols=3
m=Image.new('RGB',(w*cols,h*((len(ims)+cols-1)//cols)))
for i,im in enumerate(ims): m.paste(im,((i%cols)*w,(i//cols)*h))
m.save("$OUT/sheet.png")
PY
echo "PREP_OK $SERIES $N"
