"""Turns the raw music takes (tools/audition/takes/music/<board id>.mp3) into loops in public/music.

Usage: build_music.py [name ...]     prints the round length of each loop, which goes into ROUND in src/audio/mixer.ts

It looks for two places far apart that sound most alike, cuts between them just before a beat, and blends the join.
The file holds one round and a little more. The mixer loops inside it, so silence added by MP3 is never heard.
"""
import array, math, pathlib, subprocess, sys
from concurrent.futures import ProcessPoolExecutor
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from measure import RATE, energy, fft, k_weight, read

ROOT = pathlib.Path(__file__).resolve().parents[2]
TAKES, OUT = ROOT / "tools/audition/takes/music", ROOT / "public/music"
SHORTEST, LONGEST, SPARE, BLEND = 56.0, 84.0, 0.2, 0.05
LOUD, KBPS = -26.0, 80
SMALL = 11025  # Enough for comparing.
SIZE = 1024
HOP = SIZE / 2 / SMALL

def bands(x):
    """What notes and drums are sounding, 21 times a second: 40 bands, each frame scaled to length 1."""
    window = [0.5 - 0.5 * math.cos(2 * math.pi * i / SIZE) for i in range(SIZE)]
    edges = [int(60 * 2 ** (i / 6) * SIZE / SMALL) for i in range(41)]
    edges = [max(e, 1 + i) for i, e in enumerate(edges)]
    frames = []
    for start in range(0, len(x) - SIZE, SIZE // 2):
        power = [abs(v) ** 2 for v in fft([x[start + i] * window[i] for i in range(SIZE)])[:SIZE // 2]]
        row = [math.log1p(200 * sum(power[a:max(a + 1, b)])) for a, b in zip(edges, edges[1:])]
        mean = sum(row) / len(row)
        row = [v - mean for v in row]
        size = math.sqrt(energy(row)) or 1
        frames.append([v / size for v in row])
    return frames

def alike(frames, seconds):
    """The best (score, start, length) in frames: 3 s before and 3 s after the join must match."""
    side, best = int(3 / HOP), (-1.0, 0, 0)
    for lag in range(int(SHORTEST / HOP), int(LONGEST / HOP)):
        same = [math.sumprod(a, b) for a, b in zip(frames, frames[lag:])]
        total = sum(same[:2 * side])
        # Stay clear of the last seconds, where a piece slows down or fades.
        for start in range(side, min(len(same), int((seconds - 2.5) / HOP) - lag) - side):
            score = total / (2 * side) + 0.0008 * lag * HOP  # Longer is a little better.
            if score > best[0]:
                best = (score, start, lag)
            total += same[start + side] - same[start - side]
    return best

def rises(x):
    """How much louder each millisecond is than the one before, smoothed: shows the beats."""
    step = RATE // 1000
    level = [math.log1p(1000 * energy(x[i:i + step]) / step) for i in range(0, len(x) - step, step)]
    smooth = [sum(level[max(0, i - 4):i + 1]) / 5 for i in range(len(level))]
    return [max(0.0, b - a) for a, b in zip([smooth[0]] * 6 + smooth, smooth)]

def join(x, start, length):
    """Moves the rough join onto a beat, and lines the two places up to the millisecond."""
    beats = rises(x)
    at, far, half = int(start * 1000), int(length * 1000), 2500
    best = max(range(-70, 71), key=lambda d: math.sumprod(beats[at - half:at + half], beats[at + far + d - half:at + far + d + half]))
    far += best
    beat = max(range(at - 1200, at + 1200), key=lambda i: beats[i] + beats[i + far])
    return (beat - 8) / 1000, far / 1000

def even(x):
    """Lifts quiet passages and lowers loud ones by half the difference, slowly, so nobody reaches for the volume."""
    weighted, step = k_weight(x), RATE // 10
    parts = [energy(weighted[i:i + step]) for i in range(0, len(x), step)]
    n, near = len(parts), 20
    level = [10 * math.log10(sum(parts[(i + j) % n] for j in range(-near, near + 1)) / (2 * near + 1) / step + 1e-9) for i in range(n)]
    middle = 10 * math.log10(sum(parts) / len(x))
    gain = [10 ** ((LOUD - middle + max(-4, min(4, (middle - v) / 2))) / 20) for v in level]
    out = array.array("f", x)
    for i in range(len(x)):
        p = i / step
        k = int(p)
        a, b = gain[k % n], gain[(k + 1) % n]
        out[i] *= a + (b - a) * (p - k)
    return out

def seam(path, length):
    """Reads the finished file back and compares the join with ordinary moments: size of the jump in the wave, and in level."""
    x = read(path)
    a, n = int(0.1 * RATE), round(length * RATE)
    ring = x[a:a + n]
    around = ring[-RATE:] + ring[:RATE]
    wave = [abs(q - p) for p, q in zip(around, around[1:])]
    jump = max(wave[RATE - 6:RATE + 5]) / max(1e-9, sorted(wave)[int(0.99 * len(wave))])
    step = RATE // 50
    level = lambda y: 10 * math.log10(energy(y) / len(y) + 1e-9)
    ordinary = sorted(abs(level(ring[i:i + step]) - level(ring[i - step:i])) for i in range(step, n - step, step))
    here = abs(level(ring[:step]) - level(ring[-step:]))
    return jump, sum(v < here for v in ordinary) / len(ordinary)

def build(name):
    x = read(TAKES / f"{name}.mp3")
    small = subprocess.run(["ffmpeg", "-v", "error", "-nostdin", "-i", str(TAKES / f"{name}.mp3"), "-ac", "1", "-ar", str(SMALL), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    score, start, lag = alike(bands(array.array("f", small)), len(x) / RATE)
    start, length = join(x, start * HOP + SIZE / 2 / SMALL, lag * HOP)
    first, n, blend = int(start * RATE), round(length * RATE), int(BLEND * RATE)
    y = x[first:first + n]
    for i in range(blend):  # The end becomes the moment before the start.
        k = i / blend
        y[n - blend + i] = y[n - blend + i] * math.sqrt(1 - k) + x[first - blend + i] * math.sqrt(k)
    y = even(y)
    top = max(map(abs, y))
    y = y + y[:int(SPARE * RATE)]
    path = OUT / f"{name}.mp3"
    path.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(RATE), "-ac", "1", "-i", "-", "-map_metadata", "-1", "-c:a", "libmp3lame", "-b:a", f"{KBPS}k", str(path)], input=y.tobytes(), check=True)
    jump, step = seam(path, n / RATE)
    return (f"{name:20} round {n / RATE:8.4f} s  from {start:5.2f}  alike {score - 0.0008 * lag * HOP:.2f}  peak {20 * math.log10(top):5.1f} dB  {path.stat().st_size // 1000} kB"
            f"  join: wave x{jump:.2f}, level step bigger than {step:.0%} of moments")

if __name__ == "__main__":
    names = sys.argv[1:] or sorted(p.stem for p in TAKES.glob("*.mp3"))
    with ProcessPoolExecutor(4) as pool:
        for text in pool.map(build, names):
            print(text, flush=True)
