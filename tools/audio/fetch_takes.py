"""Downloads finished ElevenLabs takes. Usage: fetch_takes.py names.json status.json [status.json ...]

names.json maps a generation id to a file name such as "ui/tap-1" or "music/lobby". Status files hold signed links, so never commit them.
"""
import json, pathlib, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor

names = json.loads(pathlib.Path(sys.argv[1]).read_text())
links = {}
for path in sys.argv[2:]:
    for item in json.loads(pathlib.Path(path).read_text())["generation_links"]:
        links[item["generation_id"]] = item["download_url"]
missing = [name for key, name in names.items() if key not in links]
if missing:
    sys.exit(f"not finished yet: {missing}")
takes = pathlib.Path(__file__).resolve().parents[1] / "audition" / "takes"

def fetch(pair):
    key, name = pair
    file = takes / f"{name}.mp3"
    if file.exists():
        return file.stat().st_size
    for attempt in range(4):
        try:
            with urllib.request.urlopen(links[key], timeout=15) as reply:
                data = reply.read()
            break
        except OSError:
            if attempt == 3:
                raise
    file.parent.mkdir(parents=True, exist_ok=True)
    file.write_bytes(data)
    return len(data)

with ThreadPoolExecutor(6) as pool:
    sizes = list(pool.map(fetch, names.items()))
print(f"{len(sizes)} takes, {sum(sizes) // 1024} kB")
