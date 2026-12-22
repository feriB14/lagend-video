#!/usr/bin/env python3
"""
Alur publikasi: sync scene -> validasi -> cek tsc -> commit -> push.

Pemakaian:
    python publish.py "pesan commit"
    python publish.py "pesan commit" --no-push
    python publish.py "pesan commit" --skip-tsc
"""

import argparse, json, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent

def run(cmd, check=True):
    print("$", " ".join(cmd))
    r = subprocess.run(cmd, cwd=ROOT)
    if check and r.returncode != 0:
        sys.exit(f"Perintah gagal: {' '.join(cmd)}")
    return r.returncode

def validate_story():
    p = ROOT / "story.json"
    if not p.exists():
        print("story.json tidak ada, lewati validasi.")
        return
    try:
        data = json.loads(p.read_text(encoding="utf-8"))
    except Exception as e:
        sys.exit(f"story.json tidak valid: {e}")
    scenes = data.get("scenes")
    if not isinstance(scenes, list) or not scenes:
        sys.exit("story.json: field 'scenes' harus array non-kosong")
    for s in scenes:
        for k in ("id", "narration", "visual"):
            if k not in s:
                sys.exit(f"story.json: scene {s.get('id', '?')} tidak punya field '{k}'")
    print(f"story.json valid, {len(scenes)} adegan.")

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("message", nargs="?", default="update storyboard and scenes")
    ap.add_argument("--no-push", action="store_true")
    ap.add_argument("--skip-tsc", action="store_true")
    ap.add_argument("--skip-sync", action="store_true")
    args = ap.parse_args()

    # 1. sync scene
    if not args.skip_sync and (ROOT / "sync_scenes.py").exists():
        run([sys.executable, "sync_scenes.py"])
    else:
        print("Lewati sync_scenes.py")

    # 2. validasi story
    validate_story()

    # 3. cek TypeScript
    if not args.skip_tsc:
        run(["npx", "tsc", "--noEmit"])
    else:
        print("Lewati npx tsc --noEmit")

    # 4. git add
    run(["git", "add", "-A"])

    status = subprocess.check_output(["git", "status", "--porcelain"], cwd=ROOT).decode()
    if not status.strip():
        print("Tidak ada perubahan untuk di-commit.")
        return

    # 5. commit
    run(["git", "commit", "-m", args.message])

    # 6. push
    if args.no_push:
        print("--no-push: commit saja, tidak push.")
    else:
        run(["git", "push"])

    print("Selesai.")

if __name__ == "__main__":
    main()
