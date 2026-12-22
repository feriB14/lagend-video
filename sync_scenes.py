#!/usr/bin/env python3
"""
Sinkronkan file .tsx dari folder toUpload/ ke proyek Remotion.

Aturan penamaan file:
- Nama file: <Nama>Scene.tsx  (mis. CandiBuildScene.tsx)
- Di dalam file harus ada: export const <Nama>Scene: React.FC = ...
- Key sceneType diambil dari nama file tanpa akhiran "Scene", diubah jadi camelCase.
  Contoh: CandiBuildScene.tsx -> key: "candiBuild"
          SeaScene.tsx        -> key: "sea"
          RoosterScene.tsx    -> key: "rooster"
"""

import re, sys, shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent
TO_UPLOAD = ROOT / "toUpload"
SCENES_DIR = ROOT / "src" / "scenes"
INDEX_FILE = SCENES_DIR / "index.tsx"
TYPES_FILE = ROOT / "src" / "types.ts"

def to_camel(name: str) -> str:
    # CandiBuild -> candiBuild ; Sea -> sea
    if not name:
        return name
    return name[0].lower() + name[1:]

def parse_scene_file(fname: str):
    # fname seperti "CandiBuildScene.tsx"
    if not fname.endswith(".tsx"):
        return None
    stem = fname[:-4]
    if not stem.endswith("Scene"):
        return None
    comp = stem              # CandiBuildScene
    key = to_camel(stem[:-5])  # candiBuild
    return key, comp

def ensure_export(code: str, comp: str) -> str:
    if re.search(rf"export\s+const\s+{re.escape(comp)}\b", code):
        return code
    # coba ubah export default function X() jadi export const comp
    m = re.search(r"export\s+default\s+function\s*\w*\s*\(", code)
    if m:
        return code[:m.start()] + f"export const {comp}: React.FC = (" + code[m.end():]
    # coba export default X;
    m2 = re.search(r"export\s+default\s+(\w+)\s*;", code)
    if m2:
        return code + f"\nexport const {comp} = {m2.group(1)};\n"
    return code  # biarkan; nanti user perbaiki

def add_import(index_text: str, comp: str) -> str:
    line = f'import {{ {comp} }} from "./{comp}";'
    if line in index_text:
        return index_text
    lines = index_text.splitlines()
    last = -1
    for i, ln in enumerate(lines):
        if ln.startswith("import "):
            last = i
    if last == -1:
        return line + "\n" + index_text
    lines.insert(last + 1, line)
    return "\n".join(lines) + ("\n" if not index_text.endswith("\n") else "")

def add_to_map(index_text: str, key: str, comp: str) -> str:
    m = re.search(r"(const\s+SCENE_MAP[^=]*=\s*\{)(.*?)(\};)", index_text, re.S)
    if not m:
        raise RuntimeError("SCENE_MAP tidak ditemukan di src/scenes/index.tsx")
    body = m.group(2)
    if re.search(rf"\b{re.escape(key)}\s*:\s*{re.escape(comp)}", body):
        return index_text
    new_body = body.rstrip("\n") + f"\n  {key}: {comp},\n"
    return index_text[:m.start(2)] + new_body + index_text[m.end(2):]

def add_to_types(types_text: str, key: str) -> str:
    m = re.search(r"export\s+type\s+SceneType\s*=([^;]+);", types_text, re.S)
    if not m:
        raise RuntimeError("SceneType tidak ditemukan di src/types.ts")
    body = m.group(1)
    if re.search(rf'["\']{re.escape(key)}["\']', body):
        return types_text
    new_body = body.rstrip() + f'\n  | "{key}"\n'
    return types_text[:m.start(1)] + new_body + types_text[m.end(1):]

def main():
    if not TO_UPLOAD.exists():
        print("Folder toUpload/ tidak ada."); sys.exit(1)

    files = sorted(p for p in TO_UPLOAD.iterdir() if p.is_file() and p.suffix == ".tsx")
    if not files:
        print("Tidak ada file .tsx di toUpload/.")
        return

    index_text = INDEX_FILE.read_text(encoding="utf-8")
    types_text = TYPES_FILE.read_text(encoding="utf-8")

    processed = 0
    for f in files:
        parsed = parse_scene_file(f.name)
        if not parsed:
            print("Lewati (nama tidak berakhiran 'Scene.tsx'):", f.name)
            continue
        key, comp = parsed
        code = f.read_text(encoding="utf-8")
        code = ensure_export(code, comp)

        dest = SCENES_DIR / f.name
        dest.write_text(code, encoding="utf-8")

        index_text = add_import(index_text, comp)
        index_text = add_to_map(index_text, key, comp)
        types_text = add_to_types(types_text, key)

        # hapus dari toUpload setelah diproses
        f.unlink()
        processed += 1
        print(f"OK: {f.name} -> sceneType '{key}', komponen {comp}")

    INDEX_FILE.write_text(index_text, encoding="utf-8")
    TYPES_FILE.write_text(types_text, encoding="utf-8")
    print(f"Selesai. {processed} file diproses.")

if __name__ == "__main__":
    main()
