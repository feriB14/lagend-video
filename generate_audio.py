import json, subprocess, re
from pathlib import Path

VOICE = "id-ID-GadisNeural"
OUT_DIR = Path("public/audio")
OUT_DIR.mkdir(parents=True, exist_ok=True)

def tts(text: str, mp3: Path):
    subprocess.run(
        ["edge-tts", "--voice", VOICE, "--text", text, "--write-media", str(mp3)],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )

def duration(mp3: Path) -> float:
    out = subprocess.check_output([
        "ffprobe", "-v", "error",
        "-show_entries", "format=duration",
        "-of", "default=noprint_wrappers=1:nokey=1",
        str(mp3),
    ]).decode().strip()
    return float(out)

def main():
    story_path = Path("story.json")
    story = json.loads(story_path.read_text(encoding="utf-8"))

    for scene in story["scenes"]:
        # pecah kalimat menjadi kata (tanda baca menempel pada kata sebelumnya)
        raw_words = re.findall(r"[^\s]+", scene["narration"].strip())
        words = []
        for i, w in enumerate(raw_words):
            mp3 = OUT_DIR / f"scene-{scene['id']}-word-{i}.mp3"
            tts(w, mp3)
            dur = duration(mp3)
            words.append({
                "text": w,
                "audio": f"audio/scene-{scene['id']}-word-{i}.mp3",
                "duration": round(dur, 3),
            })
        # tambahkan jeda kecil di akhir kalimat
        total = sum(w["duration"] for w in words) + 0.35
        scene["words"] = words
        scene["duration"] = round(total, 3)

    story_path.write_text(json.dumps(story, ensure_ascii=False, indent=2), encoding="utf-8")
    print("generate_audio: done, scenes =", len(story["scenes"]))

if __name__ == "__main__":
    main()
