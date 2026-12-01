#!/usr/bin/env python3
"""Step 5 · Master the final audio inside the rendered video (guide 3.3, 3.10).

The narration is mono; in the stereo MP4 the same signal plays on both channels,
which measures about 3 dB louder. So loudness is set on the final file: a two-pass
EBU R128 loudnorm to −14 LUFS integrated, −1.5 dBTP (0.5 dB margin under the −1 dBTP
limit for the AAC encoder), video stream copied untouched.

Usage:  python tools/master_audio.py --episodes 1
"""
import argparse
import json
import re
import subprocess
import sys

from common import OUT, episode_numbers, out_name

TARGET = "I=-14:TP=-1.5:LRA=11"


def master(path):
    first = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(path), "-af",
                            f"loudnorm={TARGET}:print_format=json", "-f", "null", "-"],
                           capture_output=True, text=True).stderr
    m = json.loads(re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", first, re.S).group(0))
    tmp = path.with_suffix(".mastering.mp4")
    af = (f"loudnorm={TARGET}:measured_I={m['input_i']}:measured_TP={m['input_tp']}:"
          f"measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
    subprocess.run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-i", str(path), "-c:v", "copy",
                    "-af", af, "-ar", "48000", "-c:a", "aac", "-b:a", "320k", "-movflags", "+faststart", str(tmp)],
                   check=True)
    tmp.replace(path)
    return m["input_i"]


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--episodes", default="1")
    a = ap.parse_args(argv)
    for n in episode_numbers(a.episodes):
        p = OUT / out_name(n, ".mp4")
        before = master(p)
        print(f"ep{n:02d}: mastered {p.name} (was {before} LUFS)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
