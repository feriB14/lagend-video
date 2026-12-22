import asyncio, json
from pathlib import Path
import edge_tts

VOICE = "id-ID-GadisNeural"
OUT_DIR = Path("public/audio")
OUT_DIR.mkdir(parents=True, exist_ok=True)

async def gen_scene(scene: dict):
    mp3 = OUT_DIR / f"scene-{scene['id']}.mp3"
    text = scene["narration"].strip()
    communicate = edge_tts.Communicate(text, VOICE)
    words = []
    with open(mp3, "wb") as f:
        async for chunk in communicate.stream():
            if chunk["type"] == "audio":
                f.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                start = chunk["offset"] / 10_000_000
                dur = chunk["duration"] / 10_000_000
                words.append({
                    "text": chunk["text"],
                    "start": round(start, 3),
                    "end": round(start + dur, 3),
                })
    total = max((w["end"] for w in words), default=1.0) + 0.4
    scene["words"] = words
    scene["duration"] = round(total, 3)

async def main():
    story_path = Path("story.json")
    story = json.loads(story_path.read_text(encoding="utf-8"))
    for scene in story["scenes"]:
        scene.pop("words", None)  # buang words lama jika ada
        await gen_scene(scene)
    story_path.write_text(json.dumps(story, ensure_ascii=False, indent=2), encoding="utf-8")
    print("generate_audio: done, scenes =", len(story["scenes"]))

if __name__ == "__main__":
    asyncio.run(main())
