"""One-shot: rewrite score on scrubbed/parked/matched packets with current rubric."""
from __future__ import annotations

import importlib.util
import json
from pathlib import Path

INBOX = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location("sc", INBOX / "score-snapshot.py")
mod = importlib.util.module_from_spec(spec)
assert spec.loader
spec.loader.exec_module(mod)

for folder in ("scrubbed", "parked", "matched"):
    for path in sorted((INBOX / folder).glob("*.json")):
        data = json.loads(path.read_text(encoding="utf-8"))
        data["score"] = mod.score(data)
        path.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
        s = data["score"]
        print(f"{folder}/{path.name}: {s.get('tier')} {s.get('tag')} {s.get('desk_lane')}")
