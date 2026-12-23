import asyncio, json, subprocess, re
from pathlib import Path
import edge_tts

VOICE = "id-ID-ArdiNeural"
RATE = "+7%"
PITCH = "-2Hz"
TAIL_GAP = 0.25

OUT_DIR = Path("public/audio")
OUT_DIR.mkdir(parents=True, exist_ok=True)

MAX_WORDS = 5
MIN_WORDS = 3

def ffprobe_duration(mp3: Path) -> float:
    out = subprocess.check_output([
        "ffprobe", "-v", "error",
        "-show_entries", "format=duration",
        "-of", "default=noprint_wrappers=1:nokey=1",
        str(mp3),
    ]).decode().strip()
    return float(out)

async def tts_to_file(text: str, mp3: Path) -> float:
    communicate = edge_tts.Communicate(text.strip(), VOICE, rate=RATE, pitch=PITCH)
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

def build_chunks(words):
    if not words:
        return []
    chunks = []
    buf = []

    def flush(buf):
        if not buf:
            return
        chunks.append({
            "start": buf[0]["start"],
            "end": buf[-1]["end"],
            "words": buf,
        })

    for i, w in enumerate(words):
        buf.append(w)
        text = w["text"]
        ends_punct = text.endswith((".", ",", ";", ":", "!", "?", "…"))
        remaining = len(words) - (i + 1)
        reached_max = len(buf) >= MAX_WORDS

        if ends_punct and len(buf) >= MIN_WORDS:
            flush(buf); buf = []
        elif reached_max:
            if 0 < remaining < MIN_WORDS:
                continue
            flush(buf); buf = []
        elif remaining == 0:
            flush(buf); buf = []
        elif 0 < remaining <= MIN_WORDS and len(buf) >= 1:
            continue
    if buf:
        flush(buf)
    return chunks

async def main():
    story_path = Path("story.json")
    story = json.loads(story_path.read_text(encoding="utf-8"))

    # hook tidak lagi dipakai
    story.pop("hook", None)
    story.pop("hookDuration", None)

    for scene in story["scenes"]:
        scene.pop("words", None)
        scene.pop("chunks", None)
        mp3 = OUT_DIR / f"scene-{scene['id']}.mp3"
        dur = await tts_to_file(scene["narration"], mp3)
        words = build_words(scene["narration"], dur)
        scene["words"] = words
        scene["chunks"] = build_chunks(words)
        scene["duration"] = round(dur + TAIL_GAP, 3)

    if story.get("cta"):
        cta_mp3 = OUT_DIR / "cta.mp3"
        cta_dur = await tts_to_file(story["cta"], cta_mp3)
        story["ctaDuration"] = round(cta_dur, 3)

    story_path.write_text(json.dumps(story, ensure_ascii=False, indent=2), encoding="utf-8")
    print("generate_audio: done, scenes =", len(story["scenes"]))

if __name__ == "__main__":
    asyncio.run(main())
