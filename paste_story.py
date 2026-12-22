#!/usr/bin/env python3
"""
Tempel JSON dari Gemini ke terminal, lalu timpa story.json.

Pemakaian:
    python paste_story.py

Setelah skrip berjalan:
- Tempel JSON (blok kode dari Gemini).
- Tekan Ctrl+D (akhir input).
Skrip akan memvalidasi dan menulis story.json.
"""
import json, sys
from pathlib import Path

def main():
    print("Tempel JSON storyboard dari Gemini di bawah ini.")
    print("Tekan Ctrl+D setelah selesai (di Termux: tombol CTRL lalu D).")
    print("-" * 40)
    raw = sys.stdin.read()
    print("-" * 40)

    raw = raw.strip()
    if not raw:
        sys.exit("Input kosong. Tidak ada yang ditulis.")

    # bersihkan pagar code block jika ikut tersalin
    if raw.startswith("```"):
        lines = raw.splitlines()
        if lines and lines[0].strip().startswith("```"):
            lines = lines[1:]
        if lines and lines[-1].strip() == "```":
            lines = lines[:-1]
        raw = "\n".join(lines).strip()

    try:
        data = json.loads(raw)
    except Exception as e:
        sys.exit(f"JSON tidak valid: {e}")

    if "scenes" not in data or not isinstance(data["scenes"], list) or not data["scenes"]:
        sys.exit("JSON harus memiliki field 'scenes' berupa array non-kosong.")

    Path("story.json").write_text(
        json.dumps(data, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    print(f"story.json ditimpa. {len(data['scenes'])} adegan.")

if __name__ == "__main__":
    main()
