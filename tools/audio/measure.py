"""Numbers for a sound file, because the person building the sounds may not be able to hear them.

Usage: measure.py file.mp3 [file.mp3 ...]
Loudness is K-weighted like LUFS, taken from the loudest 200 ms, so short and long sounds can be compared.
"""
import array, cmath, math, pathlib, subprocess, sys

RATE = 44100

def read(path, before=""):
    """The sound as mono floats."""
    args = ["ffmpeg", "-v", "error", "-nostdin", "-i", str(path), *(["-af", before] if before else [])]
    raw = subprocess.run([*args, "-ac", "1", "-ar", str(RATE), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return array.array("f", raw)

def biquad(x, b0, b1, b2, a1, a2):
    out = array.array("f", bytes(4 * len(x)))
    x1 = x2 = y1 = y2 = 0.0
    for i, v in enumerate(x):
        y = b0 * v + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2
        x2, x1, y2, y1 = x1, v, y1, y
        out[i] = y
    return out

def split(x, hz, high):
    w = 2 * math.pi * hz / RATE
    c, alpha = math.cos(w), math.sin(w) / (2 * math.sqrt(0.5))
    a0, k = 1 + alpha, (1 + c) / 2 if high else (1 - c) / 2
    return biquad(x, k / a0, (-2 * k if high else 2 * k) / a0, k / a0, -2 * c / a0, (1 - alpha) / a0)

def k_weight(x):
    """The two filters of ITU-R BS.1770, at 44.1 kHz."""
    shelf = biquad(x, 1.5308412300503478, -2.6509799951547297, 1.169079079921587, -1.6636551132560204, 0.7125954280732254)
    return biquad(shelf, 1.0, -2.0, 1.0, -1.9891696736297957, 0.9891990357870394)

db = lambda v: 20 * math.log10(max(v, 1e-6))
energy = lambda x: sum(v * v for v in x)

def loudest(x, seconds=0.2):
    size, step = int(RATE * seconds), int(RATE * 0.01)
    parts = [energy(x[i:i + step]) for i in range(0, len(x), step)]
    n = max(1, size // step)
    best = max(sum(parts[i:i + n]) for i in range(max(1, len(parts) - n + 1)))
    return db(math.sqrt(best / size))

def onset(x, below=30):
    """Seconds until the sound first comes within `below` dB of its peak."""
    top = max(map(abs, x)) * 10 ** (-below / 20)
    return next((i for i, v in enumerate(x) if abs(v) >= top), 0) / RATE

def envelope(x, step=0.005):
    n = int(RATE * step)
    return [math.sqrt(energy(x[i:i + n]) / n) for i in range(0, len(x) - n + 1, n)]

def hits(x):
    """How many separate hits: rises of at least 9 dB over the 25 ms before, 60 ms apart, within 14 dB of the loudest."""
    env = [db(v) for v in envelope(x)]
    top, found, last = max(env), 0, -99
    for i, v in enumerate(env):
        before = min(env[max(0, i - 5):i] or [-120])
        if v > top - 14 and v - before > 9 and i - last > 12:
            found, last = found + 1, i
    return found

def fft(x):
    n = len(x)
    if n == 1:
        return x
    even, odd = fft(x[::2]), fft(x[1::2])
    turn = [cmath.exp(-2j * math.pi * k / n) * odd[k] for k in range(n // 2)]
    return [even[k] + turn[k] for k in range(n // 2)] + [even[k] - turn[k] for k in range(n // 2)]

def centre(x):
    """Middle of the spectrum in Hz. High means bright or shrill."""
    n = 2048
    total = weighted = 0.0
    for start in range(0, max(1, len(x) - n), max(n, len(x) // 12)):
        part = list(x[start:start + n]) + [0.0] * max(0, n - len(x[start:start + n]))
        bins = fft([v * (0.5 - 0.5 * math.cos(2 * math.pi * i / n)) for i, v in enumerate(part)])
        for k in range(1, n // 2):
            power = abs(bins[k]) ** 2
            total += power
            weighted += power * k * RATE / n
    return weighted / total if total else 0.0

def measure(path, before=""):
    x = read(path, before)
    all_of_it = energy(x) or 1e-9
    env = [db(v) for v in envelope(x)]
    top = env.index(max(env))
    fall = next((i for i in range(top, len(env)) if env[i] < env[top] - 25), len(env)) - top
    third = max(2048, len(x) // 3)
    return {
        "seconds": len(x) / RATE,
        "silence_ms": onset(x) * 1000,
        "peak_db": db(max(map(abs, x))),
        "loud_db": loudest(k_weight(x)),
        "low": energy(split(x, 150, False)) / all_of_it,
        "sub": energy(split(x, 70, False)) / all_of_it,
        "high": energy(split(x, 5000, True)) / all_of_it,
        "hits": hits(x),
        "decay_ms": fall * 5,
        "end_db": env[-1] - max(env) if env else 0,
        "centre": centre(x),
        "glide": centre(x[-third:]) / max(1.0, centre(x[:third])),
    }

HEAD = "name                         sec  start  peak   loud   low  sub  high hits decay   end  centre glide"

def line(name, m):
    return (f"{name:26} {m['seconds']:5.2f} {m['silence_ms']:5.0f} {m['peak_db']:6.1f} {m['loud_db']:6.1f} {m['low']:5.0%}{m['sub']:5.0%}{m['high']:5.0%}"
            f" {m['hits']:3} {m['decay_ms']:6} {m['end_db']:6.1f} {m['centre']:6.0f}  x{m['glide']:.2f}")

if __name__ == "__main__":
    from concurrent.futures import ProcessPoolExecutor
    files = sys.argv[1:]
    with ProcessPoolExecutor(4) as pool:
        print(HEAD)
        for name, m in zip(files, pool.map(measure, files)):
            print(line("/".join(pathlib.Path(name).with_suffix("").parts[-2:]), m))
