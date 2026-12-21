import json, asyncio, os, subprocess
from pathlib import Path

async def main():
    data = json.loads(Path("story.json").read_text(encoding="utf-8"))
    out_dir = Path("public/audio")
    out_dir.mkdir(parents=True, exist_ok=True)
    for scene in data["scenes"]:
        text = scene["narration"]
        mp3 = out_dir / f"scene-{scene['id']}.mp3"
        subprocess.run(["edge-tts", "--voice", "id-ID-GadisNeural", "--text", text, "--write-media", str(mp3)], check=True)
        # hitung durasi audio via ffprobe
        dur = subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(mp3)]).decode().strip()
        scene["duration"] = float(dur) + 0.5  # tambah jeda 0.5 detik
    Path("story.json").write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")

asyncio.run(main())
