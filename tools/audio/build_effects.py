"""Builds every effect in public/sfx (except the vehicles) from the raw takes in tools/audition/takes.

Usage: build_effects.py [id ...]     all of them, or only the ones named. Prints the numbers of what it made.

Each sound is a list of layers. A layer is one take, cut to where it really starts, then shifted, pitched and filtered.
`loud` is the level of the loudest 200 ms, so sounds of the same kind sit at the same level. The limiter keeps peaks below -1.5 dB.
"""
import array, json, math, pathlib, random, subprocess, sys
from concurrent.futures import ProcessPoolExecutor
from functools import lru_cache
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from measure import HEAD, RATE, k_weight, line, loudest, measure, onset, read, split

ROOT = pathlib.Path(__file__).resolve().parents[2]
TAKES, OUT = ROOT / "tools/audition/takes", ROOT / "public/sfx"
CEILING = 10 ** (-1.5 / 20)
# Loops carry a little more than one round, and the mixer loops inside it, so silence added by MP3 is never heard.
SPARE = 0.2

def L(take, at=0.0, rate=1.0, gain=0.0, start=None, length=None, end_rate=None, reverse=False, low=None, high=None, fade=0.03, drive=0.0, attack=0.001):
    """One layer. at: seconds into the sound. start: seconds into the take (default: where it starts). end_rate: glide to this speed."""
    return dict(take=take, at=at, rate=rate, gain=gain, start=start, length=length, end_rate=end_rate, reverse=reverse, low=low, high=high, fade=fade, drive=drive, attack=attack)

def notes(take, steps, gap, gain=0.0, length=0.9, fall=0.0, first=0.0):
    """The same plucked note at several pitches (in semitones), one after the other."""
    return [L(take, at=first + i * gap, rate=2 ** (n / 12), gain=gain - fall * (len(steps) - 1 - i), length=length, fade=length * 0.6) for i, n in enumerate(steps)]

KNOCK, NOTE, SANTOOR = "ui/tap-4", "ui/leave-2", "reward/santoor-2"

SOUNDS = {
    # UI: small, wooden, below the game. Up means yes, down means back.
    "ui/tap": (-31, [L(KNOCK, length=0.11)]),
    "ui/confirm": (-27, [L(KNOCK, length=0.09, gain=-3), L(KNOCK, at=0.085, rate=1.5, length=0.12), L(NOTE, at=0.085, rate=1.5, gain=-14, length=0.3, fade=0.2)]),
    "ui/back": (-30, [L(KNOCK, length=0.08, rate=1.12), L(KNOCK, at=0.075, rate=0.8, length=0.13)]),
    "ui/error": (-29, [L("ui/error-1", length=0.12, low=900), L("ui/error-1", at=0.12, rate=0.84, length=0.2, low=900)]),
    "ui/toggle": (-31, [L("ui/toggle-3", length=0.12)]),
    "ui/tick": (-37, [L("ui/tick-4", length=0.06, low=4000)]),
    "ui/open": (-30, [L("ui/close-1", rate=0.95, end_rate=1.5, length=0.3)]),
    "ui/close": (-31, [L("ui/close-1", rate=1.25, end_rate=0.8, length=0.26)]),
    "ui/focus": (-34, [L("ui/tick-4", rate=0.62, length=0.08, low=2600), L(KNOCK, rate=1.3, length=0.07, gain=-8)]),
    "ui/join": (-20, [L("ui/join-2", length=1.1, fade=0.2)]),
    "ui/leave": (-25, notes(NOTE, [5, 0], 0.13, length=0.5)),
    "ui/turn": (-19, notes(NOTE, [0, 7], 0.15, length=0.6) + notes(SANTOOR, [4.5, 11.5], 0.15, gain=-5, length=0.9)),
    "ui/crown": (-20, notes(SANTOOR, [0, 4, 7, 12], 0.075, length=1.0, fall=1.0) + [L("ui/crown-1", at=0.28, rate=0.62, gain=-9, length=0.8, fade=0.4)]),
    "ui/start": (-13, [L("ui/start-2")]),

    "dice/throw": (-20, [L("dice/throw-1")]),
    "dice/hit-wood": (-22, [L("dice/hit-wood-1")]),
    "dice/hit-stone": (-23, [L("dice/hit-stone-4", length=0.12), L("dice/hit-wood-1", rate=1.5, gain=-10, length=0.1)]),
    "dice/hit-glass": (-22, [L("dice/hit-glass-4", length=0.25, gain=-4), L("glass", gain=-9)]),
    "dice/land": (-15, [L("dice/land-2", drive=1.5), L("dice/hit-wood-1", gain=-8)]),
    "dice/bigroll": (-10, [L("dice/bigroll-2", drive=3.0), L("dice/land-2", gain=-2), L("ui/start-2", at=0.02, gain=-9, length=1.2, fade=0.5)]),

    "move/hop": (-25, [L("move/hop-1", length=0.12)]),
    "move/gate": (-17, [L("move/gate-2")]),
    "move/whoosh": (-22, [L("move/whoosh-3", start=0.12, length=0.45, fade=0.2, attack=0.02)]),

    "pain/note-rip": (-19, [L("pain/note-rip-2", length=0.35)]),
    "pain/wallet-sob": (-20, [L("pain/wallet-sob-1")]),
    # The take rushes upwards. Backwards it falls away, which is what losing money should do.
    "pain/drain": (-17, [L("pain/drain-2", start=0.45, length=0.95, reverse=True, rate=1.15, end_rate=0.7, fade=0.2, attack=0.02)]),
    "pain/thud": (-13, [L("pain/thud-1"), L("dice/land-2", rate=0.72, gain=1, drive=1.5)]),
    "pain/tabahi": (-9, [L("pain/tabahi-1", drive=1.5), L("pain/tabahi-2", gain=-7, high=900)]),

    "reward/riffle": (-20, [L("riffle", low=5000)]),
    "reward/count": (-26, [L("reward/count-3", length=0.16, fade=0.1)]),
    "reward/coins": (-16, [L("reward/coins-1", rate=0.9)]),
    "reward/cash-slam": (-15, [L("reward/cash-slam-2"), L("dice/land-2", rate=0.95, gain=-4, drive=1.0)]),
    "reward/streak1": (-17, notes(SANTOOR, [0, 4, 7], 0.09, length=0.8, fall=0.8)),
    "reward/streak2": (-15, notes(SANTOOR, [0, 4, 7, 12, 16], 0.085, length=0.9, fall=0.8) + [L("trade/handshake-4", at=0.34, gain=-10, length=0.12)]),
    "reward/streak3": (-11, [L("reward/streak3-2")]),

    "property/stamp": (-17, [L("property/stamp-1"), L("dice/land-2", rate=1.2, gain=-9)]),
    "property/shutter": (-18, [L("property/shutter-1")]),
    "property/build": (-13, [L("property/build-2", drive=1.5)]),
    "property/levelup": (-14, [L("property/levelup-1")]),
    "property/cityfull": (-12, [L("property/cityfull-2"), L("ui/start-1", gain=-10, length=1.5, fade=0.8)]),
    "property/sold": (-19, [L("property/sold-2")]),

    "tension/qabza": (-13, [L("tension/qabza-3", start=0.3, fade=0.01)]),
    "tension/padlock": (-20, [L("tension/padlock-2", low=7000), L("dice/hit-wood-1", rate=0.7, gain=-8)]),
    "tension/doorslam": (-13, [L("tension/doorslam-1", length=0.75, fade=0.2)]),

    "trade/freeze": (-16, [L("trade/freeze-4", fade=0.02)]),
    "trade/offer": (-21, [L("trade/offer-1", rate=0.7, gain=-5, length=0.7, fade=0.4)] + notes(SANTOOR, [7, 12], 0.1, length=0.7)),
    "trade/handshake": (-18, [L("trade/handshake-4", length=0.16), L("dice/land-2", rate=1.35, gain=-10, length=0.2)]),
    "trade/reject": (-19, [L("trade/reject-1", low=3000, rate=1.1, end_rate=0.82)]),
    "trade/hammer": (-15, [L("trade/hammer-1", length=0.7, fade=0.25)]),
    "trade/crow": (-21, [L("trade/crow-1", length=1.8, fade=0.2)]),

    "special/whistle": (-17, [L("special/whistle-1", low=5000)]),
    "special/power-off": (-16, [L("special/power-off-2", rate=1.5, end_rate=0.45, drive=1.5, fade=0.3)]),
    "special/power-on": (-19, [L("special/power-off-2", reverse=True, length=1.2, rate=0.6, end_rate=1.6, drive=1.0, attack=0.05, fade=0.12), L("special/power-on-1", start=0.13, length=0.2, gain=2)]),
    "special/chai": (-24, [L("special/chai-1", start=0.105, fade=0.15), L("dice/hit-glass-4", at=1.25, gain=-22, length=0.2), L("glass", at=1.25, gain=-24)]),
    "special/bangles": (-21, [L("special/bangles-1", rate=0.85)]),
    "special/wheel-stop": (-20, [L("special/wheel-stop-1", start=0.452, low=6000)]),
    "special/card": (-24, [L("special/card-1", start=0.288)]),
    "special/paper": (-24, [L("special/paper-2", low=7000)]),

    "react/tamatar": (-18, [L("react/tamatar-1", rate=0.6, low=2600), L("pain/thud-1", rate=1.6, gain=-12, length=0.12)]),
    "react/phool": (-25, [L("react/phool-3", start=0.27, length=0.6, low=6000, fade=0.25, attack=0.01)] + notes(SANTOOR, [12, 16, 19], 0.07, gain=-17, length=0.7)),
    "react/taali": (-20, [L("react/taali-2")]),
    "react/chappal": (-20, [L("react/chappal-1"), L("trade/handshake-3", gain=-13, length=0.1)]),

    "end/victory": (-12, [L("end/victory-2", fade=0.4)]),
    "end/cheer": (-17, [L("end/cheer-3", start=0.04, fade=1.0, attack=0.06), L("end/cheer-4", start=0.1, length=2.4, rate=0.7, gain=-4, fade=1.0, attack=0.1), L("end/cheer-4", start=0.4, rate=1.4, gain=-6, fade=1.0, attack=0.1)] + [L("react/taali-2", at=0.15 + 0.47 * i, rate=0.86 + 0.09 * i, gain=-11, fade=0.3) for i in range(4)]),
    "end/sad": (-19, [L("end/sad-1")]),
}
# Repeating sounds: seconds of one round, and what plays in it. Anything past the end of a round carries over into the next.
LOOPS = {
    "dice/shake": (-24, 1.6, [L("dice/shake-1", rate=0.8, start=0.0, length=1.44)]),
    "tension/heartbeat": (-17, 0.85, [L("tension/heartbeat-2", start=0.575, length=0.22, drive=2.0, fade=0.12), L("tension/heartbeat-2", at=0.27, start=0.575, length=0.22, rate=1.2, gain=-5, drive=2.0, fade=0.12)]),
    "tension/clock": (-26, 1.0, [L("tension/clock-1", at=0.0, start=0.476, length=0.35), L("tension/clock-1", at=0.5, start=1.54, length=0.35, rate=0.94)]),
    "special/wheel": (-23, 1.6, [L("special/wheel-1", start=0.0, length=1.6, low=6000)]),
}

def glass():
    """A struck glass: a few uneven tones that fade at different speeds. The takes had the knock but not the ring."""
    tones = [(2190, 0.075, 1.0), (3480, 0.055, 0.7), (5230, 0.035, 0.45), (6900, 0.02, 0.25)]
    return array.array("f", (sum(g * math.sin(2 * math.pi * hz * i / RATE) * math.exp(-i / RATE / fall) for hz, fall, g in tones) / 2.4 for i in range(int(0.4 * RATE))))

def riffle():
    """Notes flicked by a thumb: one real paper snap again and again, faster and faster. The takes were only a few clicks."""
    snap = cut("special/card-1", None, 0.035)
    dice, out, t = random.Random(7), array.array("f", bytes(4 * int(0.95 * RATE))), 0.0
    for i in range(34):
        put(out, pitched(snap, 0.8 + 0.5 * i / 34 + dice.uniform(-0.08, 0.08), None), t, (0.45 + 0.55 * i / 34) * dice.uniform(0.7, 1.0))
        t += 0.036 - 0.019 * i / 34 + dice.uniform(-0.003, 0.003)
    return out

@lru_cache(None)
def take(name):
    return {"glass": glass, "riffle": riffle}[name]() if name in ("glass", "riffle") else read(TAKES / f"{name}.mp3")

def cut(name, start, length):
    x = take(name)
    first = int((onset(x, 34) - 0.003 if start is None else start) * RATE)
    first = max(0, first)
    x = x[first:first + int(length * RATE)] if length else x[first:]
    if not length:  # Drop the quiet tail.
        floor = max(map(abs, x)) * 10 ** (-48 / 20)
        x = x[:next((i for i in range(len(x) - 1, 0, -1) if abs(x[i]) > floor), len(x)) + 1]
    return x

def pitched(x, rate, end_rate):
    if rate == 1 and end_rate is None:
        return array.array("f", x)
    out, p, n = array.array("f"), 1.0, len(x)
    while p < n - 3:
        i = int(p)
        f, a, b, c, d = p - i, x[i - 1], x[i], x[i + 1], x[i + 2]
        out.append(b + 0.5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a))))
        p += rate if end_rate is None else rate + (end_rate - rate) * p / n
    return out

def put(out, x, at, gain):
    first = int(at * RATE)
    for i in range(min(len(x), len(out) - first)):
        out[first + i] += x[i] * gain

def shaped(layer):
    x = cut(layer["take"], layer["start"], layer["length"])
    if layer["reverse"]:
        x = x[::-1]
    x = pitched(x, layer["rate"], layer["end_rate"])
    if layer["low"]:
        x = split(x, layer["low"], False)
    if layer["high"]:
        x = split(x, layer["high"], True)
    top = max(map(abs, x))
    if layer["drive"]:
        # Small speakers cannot play very deep notes. Rounding the wave off adds the higher ones that let the ear fill them in.
        k = 1 + layer["drive"]
        x = array.array("f", (math.tanh(k * v / top) / math.tanh(k) for v in x))
        top = 1
    x = array.array("f", (v / top for v in x))
    into, away = max(1, int(layer["attack"] * RATE)), max(1, min(len(x), int(layer["fade"] * RATE)))
    for i in range(min(into, len(x))):
        x[i] *= i / into
    for i in range(away):
        x[len(x) - 1 - i] *= 0.5 - 0.5 * math.cos(math.pi * i / away)
    return x

def mixed(layers, seconds=None):
    parts = [(shaped(layer), layer) for layer in layers]
    out = array.array("f", bytes(4 * max(int(p["at"] * RATE) + len(x) for x, p in parts)))
    for x, p in parts:
        put(out, x, p["at"], 10 ** (p["gain"] / 20))
    if seconds:
        size = round(seconds * RATE)
        round_ = array.array("f", bytes(4 * size))
        for i, v in enumerate(out):
            round_[i % size] += v
        out = round_
    return out

def limited(x):
    """Turns loud moments down 3 ms before they come, so nothing goes over the ceiling."""
    ahead, back = int(0.003 * RATE), math.exp(-1 / (0.05 * RATE))
    need = [min(1.0, CEILING / max(abs(v), 1e-9)) for v in x]
    lowest = array.array("f", need)
    for i in range(len(x) - 2, -1, -1):  # Slopes down towards each loud moment.
        lowest[i] = min(need[i], lowest[i + 1] + 1 / ahead)
    out, g = array.array("f"), 1.0
    for v, n in zip(x, lowest):
        g = min(n, 1 - (1 - g) * back)
        out.append(v * g)
    return out

def level(x, loud):
    for _ in range(4):  # The limiter takes some level away, so go again.
        gain = 10 ** ((loud - loudest(k_weight(x))) / 20)
        x = limited(array.array("f", (v * gain for v in x)))
    return x

def write(x, path):
    path.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(RATE), "-ac", "1", "-i", "-", "-map_metadata", "-1", "-c:a", "libmp3lame", "-b:a", "96k", str(path)],
                   input=x.tobytes(), check=True)

def build(name):
    if name in LOOPS:
        loud, seconds, layers = LOOPS[name]
        x = mixed(layers, seconds)
        x = level(x + x, loud)[len(x):]  # Levelled as if it had already been running.
        x = x + x[:int(SPARE * RATE)]
    else:
        loud, layers = SOUNDS[name]
        x = level(mixed(layers), loud)
    write(x, OUT / f"{name}.mp3")
    return measure(OUT / f"{name}.mp3")

if __name__ == "__main__":
    names = [n for n in [*SOUNDS, *LOOPS] if not sys.argv[1:] or n.split("/")[1] in sys.argv[1:]]
    with ProcessPoolExecutor(4) as pool:
        print(HEAD, "  want")
        for name, m in zip(names, pool.map(build, names)):
            print(line(name, m), f"{(SOUNDS.get(name) or LOOPS[name])[0]:6}", "loop" if name in LOOPS else "")
    # For the listening page, tools/lab/sound.html.
    made = {name: list(dict.fromkeys(layer["take"] for layer in recipe[-1])) for name, recipe in {**SOUNDS, **LOOPS}.items()}
    (pathlib.Path(__file__).parent / "effects.json").write_text(json.dumps(made, indent=1) + "\n")
