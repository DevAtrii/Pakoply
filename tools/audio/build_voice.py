"""Turns chosen takes into game voice lines: no dead air, a little quicker, all equally loud.

Usage: build_voice.py [ID ...]   Reads voice-picks.json: {"V28": {"take": "V28-drama-1", "tempo": 1}}
"""
import json, pathlib, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor

here = pathlib.Path(__file__).resolve().parent
takes = here.parent / "audition" / "takes"
out = here.parents[1] / "public" / "voice"
QUIET, GAP = "-40dB", 0.1  # Pauses longer than GAP seconds are cut down to it.
TEMPO = 1.08

def run(*args):
    return subprocess.run(["ffmpeg", "-hide_banner", "-nostdin", "-y", *map(str, args)], capture_output=True, text=True, check=True).stderr

def build(pair):
    line, pick = pair
    trim = f"silenceremove=start_periods=1:start_threshold={QUIET}:stop_periods=-1:stop_duration={GAP}:stop_threshold={QUIET}:stop_silence={GAP}:detection=rms"
    chain = f"{trim},atempo={pick.get('tempo', TEMPO)},highpass=f=70,acompressor=threshold=-20dB:ratio=3:attack=5:release=80:makeup=2"
    source = takes / f"{pick['take']}.mp3"
    level = float(re.search(r"I:\s+(-?[\d.]+) LUFS\s+Threshold", run("-i", source, "-af", f"{chain},apad=pad_dur=1,ebur128", "-f", "null", "-"))[1])
    run("-i", source, "-af", f"{chain},volume={-15 - level:.2f}dB,alimiter=limit=0.89:level=0", "-ac", 1, "-ar", 44100, "-b:a", "80k", out / f"{line}.mp3")
    size = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0"] + [str(f) for f in [out / f"{line}.mp3"]], capture_output=True, text=True).stdout
    return f"{line} {pick['take']} {float(size):.2f}s"

picks = json.loads((here / "voice-picks.json").read_text())
wanted = {key: value for key, value in picks.items() if len(sys.argv) < 2 or key in sys.argv[1:]}
out.mkdir(parents=True, exist_ok=True)
with ThreadPoolExecutor(4) as pool:
    print("\n".join(pool.map(build, wanted.items())))
