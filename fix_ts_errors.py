#!/usr/bin/env python3
"""
Pembersih error TypeScript umum di src/**/*.tsx:
1. <SkyDefs /> tanpa id -> beri id unik per file.
2. Impor dari "remotion" atau "./types" yang tidak terpakai -> hapus dari daftar impor.
3. Baris const yang variabelnya tidak direferensikan di file -> hapus.
"""
import re
from pathlib import Path

ROOT = Path("src")

def unique_sky_id(path: Path) -> str:
    stem = re.sub(r"Scene$", "", path.stem)
    if not stem:
        stem = "scene"
    return stem[0].lower() + stem[1:] + "Sky"

def fix_skydefs(path: Path, text: str) -> str:
    if "<SkyDefs />" in text:
        gid = unique_sky_id(path)
        text = text.replace("<SkyDefs />", f'<SkyDefs id="{gid}" />')
        print(f"SkyDefs tanpa id diperbaiki: {path.name} -> id={gid}")
    return text

def clean_named_import(text: str, module: str) -> str:
    pattern = re.compile(r'import\s*\{([^}]+)\}\s*from\s*"' + re.escape(module) + r'";')
    m = pattern.search(text)
    if not m:
        return text
    names = [n.strip() for n in m.group(1).split(",") if n.strip()]
    body = text[:m.start()] + text[m.end():]
    used = [n for n in names if re.search(rf"\b{re.escape(n)}\b", body)]
    if used == names:
        return text
    if used:
        new_imp = 'import { ' + ", ".join(used) + f' }} from "{module}";'
        text = text[:m.start()] + new_imp + text[m.end():]
    else:
        # impor kosong -> hapus baris
        text = text[:m.start()] + text[m.end():]
    print(f"Impor {module} dibersihkan di {path.name}: sisa {used}")
    return text

def remove_unused_consts(path: Path, text: str) -> str:
    lines = text.splitlines()
    keep = []
    removed = []
    for i, ln in enumerate(lines):
        m = re.match(r"^(\s*)const\s+([A-Za-z_][A-Za-z0-9_]*)\s*=", ln)
        if m:
            name = m.group(2)
            # cari pemakaian di seluruh file selain baris ini
            rest = "\n".join(lines[:i] + lines[i+1:])
            if not re.search(rf"\b{re.escape(name)}\b", rest):
                removed.append((i+1, name))
                continue
        keep.append(ln)
    if removed:
        print(f"const tak terpakai dihapus di {path.name}: {removed}")
    return "\n".join(keep) + ("\n" if text.endswith("\n") else "")

def process(path: Path):
    text = path.read_text(encoding="utf-8")
    original = text
    text = fix_skydefs(path, text)
    text = clean_named_import(text, "remotion")
    text = clean_named_import(text, "./types")
    text = remove_unused_consts(path, text)
    if text != original:
        path.write_text(text, encoding="utf-8")

def main():
    for p in ROOT.rglob("*.tsx"):
        process(p)
    print("Selesai. Jalankan: npx tsc --noEmit")

if __name__ == "__main__":
    main()
