#!/usr/bin/env python3
"""
Tempel satu atau beberapa blok .tsx dari Gemini ke terminal.
Setiap blok ditulis ke toUpload/<Nama>Scene.tsx.

Cara pakai:
    python paste_tsx.py
    (tempel kode dari Gemini, tekan Ctrl+D)

Format yang dikenali:
    // FILE: NamaScene.tsx
    ...kode...
    // FILE: LainScene.tsx
    ...kode...
"""
import re, sys
from pathlib import Path

TO_UPLOAD = Path(__file__).resolve().parent / "toUpload"
FILE_RE = re.compile(r"^\s*//\s*FILE:\s*([A-Za-z0-9_]+\.tsx)\s*$")

def main():
    TO_UPLOAD.mkdir(exist_ok=True)
    print("Tempel blok .tsx dari Gemini. Tekan Ctrl+D setelah selesai.")
    print("-" * 40)
    raw = sys.stdin.read()
    print("-" * 40)

    if not raw.strip():
        sys.exit("Input kosong.")

    # buang pagar kode jika ikut tersalin
    lines = raw.splitlines()
    cleaned = []
    for ln in lines:
        if ln.strip().startswith("```"):
            continue
        cleaned.append(ln)

    # pecah per penanda // FILE:
    files = []
    current_name = None
    current_lines = []

    def flush():
        if current_name and current_lines:
            files.append((current_name, "\n".join(current_lines).strip() + "\n"))

    for ln in cleaned:
        m = FILE_RE.match(ln)
        if m:
            flush()
            current_name = m.group(1)
            current_lines = []
        else:
            if current_name is not None:
                current_lines.append(ln)
    flush()

    if not files:
        # Jika tidak ada penanda FILE, simpan sebagai satu file dengan nama dari argumen? tidak ada.
        sys.exit("Tidak ditemukan penanda '// FILE: NamaScene.tsx' di input.")

    for name, code in files:
        if not name.endswith("Scene.tsx"):
            print(f"Peringatan: {name} tidak berakhiran 'Scene.tsx' (tetap ditulis).")
        (TO_UPLOAD / name).write_text(code, encoding="utf-8")
        print(f"Ditulis: toUpload/{name}")

    print(f"Selesai. {len(files)} file ditulis ke toUpload/. Jalankan: python publish.py \"pesan\"")

if __name__ == "__main__":
    main()
