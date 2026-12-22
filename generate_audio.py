import asyncio, json, subprocess, re
from pathlib import Path
import edge_tts

VOICE = "id-ID-GadisNeural"
OUT_DIR = Path("public/audio")
OUT_DIR.mkdir(parents=True, exist_ok=True)

def ffprobe_duration(mp3: Path) -> float:
    out = subprocess.check_output([
        "ffprobe", "-v", "error",
        "-show_entries", "format=duration",
        "-of", "default=noprint_wrappers=1:nokey=1",
        str(mp3),
    ]).decode().strip()
    return float(out)

async def tts_to_file(text: str, mp3: Path) -> float:
    communicate = edge_tts.Communicate(text.strip(), VOICE)
    with open(mp3, "wb") as f:
        async for chunk in communicate.stream():
            if chunk["type"] == "audio":
                f.write(chunk["data"])
    return ffprobe_duration(mp3)

def build_words(text: str, total: float):
    raw_words = re.findall(r"\S+", text.strip())
    weights = [max(1, len(w)) for w in raw_words]
    total_weight = sum(weights) or 1
    words = []
    t = 0.0
    for w, wt in zip(raw_words, weights):
        dur = total * (wt / total_weight)
        words.append({"text": w, "start": round(t, 3), "end": round(t + dur, 3)})
        t += dur
    return words

async def main():
    story_path = Path("story.json")
    story = json.loads(story_path.read_text(encoding="utf-8"))

    # HOOK
    if story.get("hook"):
        hook_mp3 = OUT_DIR / "hook.mp3"
        hook_dur = await tts_to_file(story["hook"], hook_mp3)
        story["hookDuration"] = round(hook_dur, 3)

    # SCENES
    for scene in story["scenes"]:
        scene.pop("words", None)
        mp3 = OUT_DIR / f"scene-{scene['id']}.mp3"
        dur = await tts_to_file(scene["narration"], mp3)
        scene["words"] = build_words(scene["narration"], dur)
        scene["duration"] = round(dur + 0.4, 3)

    # CTA
    if story.get("cta"):
        cta_mp3 = OUT_DIR / "cta.mp3"
        cta_dur = await tts_to_file(story["cta"], cta_mp3)
        story["ctaDuration"] = round(cta_dur, 3)

    story_path.write_text(json.dumps(story, ensure_ascii=False, indent=2), encoding="utf-8")
    print("generate_audio: done, scenes =", len(story["scenes"]))

if __name__ == "__main__":
    asyncio.run(main())
