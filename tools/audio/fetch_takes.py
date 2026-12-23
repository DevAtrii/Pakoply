"""Downloads finished ElevenLabs takes. Usage: fetch_takes.py names.json status.json [status.json ...]

names.json maps a generation id to a file name. Status files hold signed links, so never commit them.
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
    with urllib.request.urlopen(links[key], timeout=30) as reply:
        data = reply.read()
    (takes / f"{name}.mp3").write_bytes(data)
    return len(data)

with ThreadPoolExecutor(6) as pool:
    sizes = list(pool.map(fetch, names.items()))
print(f"{len(sizes)} takes, {sum(sizes) // 1024} kB")
