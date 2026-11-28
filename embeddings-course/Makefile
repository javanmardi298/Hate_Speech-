# Pipeline for one episode: make episode EP=1   (guide 3.10, Steps 1–7)
EP ?= 1
NN := $(shell printf '%02d' $(EP))
PY ?= python3                 # standard-library tools
NBPY ?= python3               # environment with requirements.txt (notebooks)
TTSPY ?= python3              # environment with the TTS engine (see requirements-tools.txt)
CHROME ?=

.PHONY: parse estimate handson voice chapters animatic render captions description check-plan check-final episode test notebooks glossary

parse:            ## Step 1 · guide -> script.json (all episodes)
	$(PY) tools/parse_guide.py --report
estimate:         ## runtime estimate before animating
	$(PY) tools/tts.py --episodes $(EP) --engine estimate
handson:          ## Step 3 · run the Hands-on panels in the pinned environment
	$(NBPY) tools/run_handson.py --episodes $(EP)
voice:            ## Step 2 · synthesize (or measure recordings) -> timing.json, narration.wav
	$(TTSPY) tools/tts.py --episodes $(EP)
	ffmpeg -y -loglevel error -i episodes/ep$(NN)/narration.wav -af loudnorm=I=-14:TP=-1:LRA=11 -ar 48000 episodes/ep$(NN)/narration_mix_norm.wav
chapters:         ## draft chapter titles for the owner
	$(PY) tools/make_description.py --episodes $(EP) --draft-chapters
check-plan:       ## Step 7 checks that run before animating
	$(PY) tools/check_episode.py --episodes $(EP) --stage plan
animatic:         ## review gate 2 · low-resolution render with captions burned in
	cd remotion && npm run sync && REMOTION_CHROME=$(CHROME) npx remotion render src/index.ts Ep$(NN) ../out/ep$(NN)_animatic.mp4 --scale=0.5 --props='{"episode":$(EP),"animatic":true}'
render:           ## Step 5 · final video and thumbnail
	cd remotion && npm run sync && REMOTION_CHROME=$(CHROME) npx remotion render src/index.ts Ep$(NN) ../out/ep$(NN).mp4 --codec=h264 --crf=18
	$(PY) tools/master_audio.py --episodes $(EP)
	cd remotion && REMOTION_CHROME=$(CHROME) npx remotion still src/index.ts Ep$(NN)-Thumb ../out/ep$(NN)_thumbnail.png --frame=0
captions:         ## Step 6 · SRT from timing.json
	$(PY) tools/make_srt.py --episodes $(EP)
description:      ## Step 6 · description with approved chapters
	$(PY) tools/make_description.py --episodes $(EP)
check-final:      ## Step 7 · all checks; the render is rejected if any fails
	$(PY) tools/check_episode.py --episodes $(EP) --stage final
episode: parse handson voice check-plan render captions description check-final
notebooks:
	$(PY) tools/build_notebooks.py
glossary:
	$(PY) tools/make_glossary.py
test:
	$(PY) -m pytest tests -q
	cd remotion && npx tsc --noEmit
