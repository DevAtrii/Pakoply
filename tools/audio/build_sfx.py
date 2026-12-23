"""Turns picked takes into the game's sound files: mono, trimmed, same loudness, small.

Takes are tools/audition/takes/<name>-<n>.mp3. picks.json chooses n. Loops end in "-loop", hits in "-hit".
"""
import json, pathlib, re, subprocess
from concurrent.futures import ThreadPoolExecutor

ROOT = pathlib.Path(__file__).resolve().parents[2]
TAKES = ROOT / "tools/audition/takes"
OUT = ROOT / "public/sfx/vehicles"
picks = json.loads((ROOT / "tools/audio/picks.json").read_text())

def ffmpeg(*args):
    return subprocess.run(["ffmpeg", "-hide_banner", "-nostdin", "-y", *args], capture_output=True, text=True, check=True).stderr

def levels(path, before=""):
    text = ffmpeg("-i", str(path), "-af", f"{before}volumedetect", "-f", "null", "-")
    return [float(re.search(rf"{key}_volume: (-?[\d.]+)", text)[1]) for key in ("mean", "max")]

def build(item):
    name, take = item
    source = TAKES / f"{name}-{take}.mp3"
    hit = name.endswith("-hit")
    # A hit has to land on its animation frame, so any silence before it is cut.
    clean = "highpass=f=40," + ("silenceremove=start_periods=1:start_threshold=-38dB," if hit else "")
    mean, peak = levels(source, clean)
    # Hits are matched by their peak, because the quiet tail would mislead an average.
    gain = -1.5 - peak if hit else min(-21 - mean, 28)
    # The limiter keeps loud peaks from clipping after the gain.
    ffmpeg("-i", str(source), "-af", f"{clean}volume={gain:.1f}dB,alimiter=limit=0.8:level=false", "-ac", "1", "-ar", "44100", "-b:a", "96k", "-map_metadata", "-1", str(OUT / f"{name}.mp3"))
    after = levels(OUT / f"{name}.mp3")
    return f"{name:15} take {take}  mean {mean:6.1f} -> {after[0]:6.1f} dB   peak {peak:6.1f} -> {after[1]:5.1f} dB"

with ThreadPoolExecutor(4) as pool:
    print("\n".join(pool.map(build, picks.items())))
