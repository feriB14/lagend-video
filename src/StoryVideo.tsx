import React from "react";
import {
  AbsoluteFill, Sequence, Audio, interpolate, Easing, staticFile, useCurrentFrame, useVideoConfig,
} from "remotion";
import { StoryData, SceneData, ChunkData, TransitionKind } from "./types";
import { resolveSceneComponent, SceneSpeedProvider, SceneMetaProvider } from "./scenes";
import { CharacterLayer } from "./scenes/CharacterLayer";
import { ObjectLayer } from "./scenes/ObjectLayer";
import { EffectsLayer } from "./scenes/EffectsLayer";
import { VirtualCamera } from "./camera";
import { FontLoader } from "./fonts";
import { TransitionManager, TransitionPoint } from "./transitions";

const GOLD = "#ffd166";
const FB_BLUE = "#1877F2";
const HANDLE = "@fb.com/akang.verri";
const SANS = "'Inter', 'Poppins', 'Helvetica Neue', Arial, sans-serif";

const CtaCard: React.FC<{ cta: string }> = ({ cta }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = interpolate(frame, [0, fps * 0.5], [0, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const slide = interpolate(frame, [0, fps * 0.7], [40, 0], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, #1b1730 0%, #07060f 80%)", justifyContent: "center", alignItems: "center", padding: "0 80px", opacity }}>
      <div style={{ transform: `translateY(${slide}px)`, textAlign: "center" }}>
        <div style={{ color: GOLD, fontSize: 24, letterSpacing: 10, textTransform: "uppercase", fontWeight: 800, marginBottom: 28, fontFamily: SANS }}>TERIMA KASIH</div>
        <div style={{ color: "#f7f4ee", fontSize: 58, fontWeight: 800, textAlign: "center", lineHeight: 1.3, fontFamily: SANS, maxWidth: 880, margin: "0 auto" }}>{cta}</div>
        <div style={{ marginTop: 38, display: "inline-flex", alignItems: "center", gap: 12, padding: "10px 18px", backgroundColor: "rgba(255,255,255,0.06)", borderRadius: 999, border: `2px solid ${FB_BLUE}` }}>
          <svg width="26" height="26" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill={FB_BLUE} /><path d="M13.5 7.5h1.8V5.2c-.3 0-1.2-.1-2.2-.1-2.1 0-3.6 1.3-3.6 3.7V10H8v2.5h1.5V19h2.7v-6.5h2.2l.3-2.5h-2.5V9.1c0-.9.3-1.6 1.3-1.6z" fill="#fff" /></svg>
          <span style={{ color: "#f2ecff", fontFamily: SANS, fontSize: 22, fontWeight: 800, letterSpacing: 1 }}>{HANDLE}</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const ChunkCaption: React.FC<{ chunk: ChunkData; activeWordIndex: number; enter: number; exit: number; textOpacity: number; timeSec: number }> = ({ chunk, activeWordIndex, enter, exit, textOpacity, timeSec }) => {
  const opacity = enter * exit * textOpacity;
  return (
    <div style={{
      display: "inline-flex", flexWrap: "wrap", justifyContent: "center", gap: "6px 12px", maxWidth: 920,
      fontFamily: "'Poppins', 'Inter', 'Helvetica Neue', Arial, sans-serif", fontSize: 46, lineHeight: 1.35, textAlign: "center",
      backgroundColor: "rgba(12, 9, 24, 0.72)", borderRadius: 14, padding: "10px 20px", opacity,
      transform: `translateY(${(1 - enter) * 18}px)`,
    }}>
      {chunk.words.map((w, i) => {
        const isActive = i === activeWordIndex;
        const isPast = i < activeWordIndex;
        const local = isActive ? Math.min(1, Math.max(0, (timeSec - w.start) / 0.14)) : 0;
        const pop = isActive ? 1 + 0.10 * Math.min(1, local) : 1;
        const up = isActive ? -4 * Math.min(1, local) : 0;
        return (
          <span key={i} style={{
            color: isActive ? "#ffe066" : isPast ? "#f7e7c4" : "#cbbcdc",
            opacity: isActive ? 1 : isPast ? 0.82 : 0.42,
            display: "inline-block",
            fontWeight: isActive ? 800 : 600,
            transform: `translateY(${up}px) scale(${pop})`,
            filter: isActive ? "blur(0.3px)" : "none",
            textShadow: isActive ? "0 0 20px rgba(255,224,102,0.95)" : "none",
          }}>{w.text}</span>
        );
      })}
    </div>
  );
};

const SceneView: React.FC<{ scene: SceneData; totalFrames: number; continuingMap: boolean }> = ({ scene, totalFrames, continuingMap }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeInEnd = Math.min(fps * 0.6, totalFrames * 0.25);
  const fadeOutStart = Math.max(totalFrames - fps * 0.7, totalFrames * 0.7);
  const fadeIn = interpolate(frame, [0, fadeInEnd], [0, 1], { extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const fadeOut = interpolate(frame, [fadeOutStart, totalFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });

  const textInStart = fps * 0.25;
  const textInEnd = fps * 0.75;
  const textOutStart = totalFrames - fps * 0.45;
  const textOutEnd = totalFrames - fps * 0.12;
  const textIn = interpolate(frame, [textInStart, textInEnd], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const textOut = interpolate(frame, [textOutStart, textOutEnd], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.cubic) });
  const textOpacity = textIn * textOut;

  const labelMask = interpolate(frame, [fps * 0.2, fps * 0.7], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const labelScale = interpolate(frame, [fps * 0.2, fps * 0.7], [0.92, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });

  const SceneComp = resolveSceneComponent(scene, { continuingMap });
  const timeSec = frame / fps;
  const chunks = scene.chunks ?? [];
  let activeChunkIdx = -1;
  for (let i = 0; i < chunks.length; i++) {
    if (timeSec >= chunks[i].start - 0.05 && timeSec <= chunks[i].end + 0.15) { activeChunkIdx = i; break; }
  }
  const activeChunk = activeChunkIdx >= 0 ? chunks[activeChunkIdx] : null;

  let activeWordIndex = -1;
  if (activeChunk) {
    for (let i = 0; i < activeChunk.words.length; i++) {
      if (timeSec >= activeChunk.words[i].start && timeSec <= activeChunk.words[i].end + 0.08) { activeWordIndex = i; break; }
    }
    if (activeWordIndex === -1) {
      for (let i = activeChunk.words.length - 1; i >= 0; i--) {
        if (timeSec >= activeChunk.words[i].end) { activeWordIndex = i; break; }
      }
    }
  }

  let chunkEnter = 1;
  let chunkExit = 1;
  if (activeChunk) {
    chunkEnter = interpolate(timeSec, [activeChunk.start - 0.05, activeChunk.start + 0.15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    chunkExit = interpolate(timeSec, [activeChunk.end, activeChunk.end + 0.2], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  }

  const objs = scene.objects ?? [];
  const effects = scene.effects ?? [];

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <AbsoluteFill style={{ opacity: fadeIn * fadeOut }}>
        <VirtualCamera camera={scene.camera}>
          <SceneSpeedProvider durationSec={scene.duration}>
            <SceneMetaProvider meta={{ continuingMap }}>
              <SceneComp />
              <ObjectLayer objects={objs} layer="sky" />
              <ObjectLayer objects={objs} layer="far" />
              <ObjectLayer objects={objs} layer="back" />
              {scene.characters && scene.characters.length > 0 ? <CharacterLayer characters={scene.characters} /> : null}
              <ObjectLayer objects={objs} layer="mid" />
              <ObjectLayer objects={objs} layer="front" />
              <ObjectLayer objects={objs} layer="fore" />
              <EffectsLayer effects={effects} />
            </SceneMetaProvider>
          </SceneSpeedProvider>
        </VirtualCamera>

        <AbsoluteFill style={{ background: "linear-gradient(to top, rgba(12, 8, 24, 0.9) 0%, rgba(12, 8, 24, 0.5) 30%, transparent 58%)" }} />
      </AbsoluteFill>

      <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 160, paddingLeft: 60, paddingRight: 60, opacity: textOpacity }}>
        <div style={{
          color: "#1a122b", backgroundColor: GOLD, fontSize: 24, fontWeight: 800, fontFamily: SANS, letterSpacing: 4,
          textTransform: "uppercase", padding: "6px 20px", borderRadius: 999, marginBottom: 18, textAlign: "center",
          transform: `translateY(${(1 - textIn) * 16}px) scale(${labelScale})`,
          clipPath: `inset(0 ${100 - labelMask}% 0 0)`,
        }}>{scene.visual}</div>
        {activeChunk ? <ChunkCaption chunk={activeChunk} activeWordIndex={activeWordIndex} enter={chunkEnter} exit={chunkExit} textOpacity={1} timeSec={timeSec} /> : null}
      </AbsoluteFill>

      <Audio src={staticFile(`audio/scene-${scene.id}.mp3`)} />
    </AbsoluteFill>
  );
};

const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = frame / durationInFrames;
  return <div style={{ position: "absolute", bottom: 0, left: 0, height: 8, width: `${progress * 100}%`, backgroundColor: GOLD, boxShadow: "0 0 14px rgba(255, 209, 102, 0.9)", zIndex: 5 }} />;
};

const Watermark: React.FC = () => {
  return (
    <div style={{ position: "absolute", right: 34, bottom: 26, display: "flex", alignItems: "center", gap: 10, padding: "8px 14px 8px 10px", backgroundColor: "rgba(10, 8, 20, 0.55)", borderRadius: 999, backdropFilter: "blur(4px)", pointerEvents: "none", zIndex: 20 }}>
      <svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill={FB_BLUE} /><path d="M13.5 7.5h1.8V5.2c-.3 0-1.2-.1-2.2-.1-2.1 0-3.6 1.3-3.6 3.7V10H8v2.5h1.5V19h2.7v-6.5h2.2l.3-2.5h-2.5V9.1c0-.9.3-1.6 1.3-1.6z" fill="#fff" /></svg>
      <span style={{ color: "#f2ecff", fontFamily: SANS, fontSize: 22, fontWeight: 800, letterSpacing: 1, textShadow: "0 2px 6px rgba(0,0,0,0.8)" }}>{HANDLE}</span>
    </div>
  );
};

export const StoryVideo: React.FC<{ story: StoryData }> = ({ story }) => {
  const { fps } = useVideoConfig();
  const ctaDurationSec = (story as any).ctaDuration as number | undefined;
  const ctaDuration = story.cta ? Math.round((ctaDurationSec ?? 3) * fps + fps * 1.2) : 0;

  let offset = 0;
  const transitionPoints: TransitionPoint[] = [];
  const isMap = (s?: SceneData) => !!s && !!s.map;

  const seqs = story.scenes.map((scene, idx) => {
    const from = offset;
    const dur = Math.max(1, Math.round(scene.duration * fps));
    offset += dur;

    if (idx > 0) {
      const continuingMap = isMap(scene) && isMap(story.scenes[idx - 1]);
      const kind: TransitionKind = continuingMap ? "crossfade" : (scene.transition ?? "crossfade");
      transitionPoints.push({ frame: from, kind, durationSec: scene.duration });
    }

    const continuingMap = idx > 0 && isMap(scene) && isMap(story.scenes[idx - 1]);
    return (
      <Sequence key={scene.id} from={from} durationInFrames={dur}>
        <SceneView scene={scene} totalFrames={dur} continuingMap={continuingMap} />
      </Sequence>
    );
  });

  const ctaFrom = offset;
  if (story.cta) {
    offset += ctaDuration;
    transitionPoints.push({ frame: ctaFrom, kind: "fadeBlack", durationSec: 0.5 });
  }

  return (
    <FontLoader>
      {seqs}
      {story.cta ? (
        <Sequence from={ctaFrom} durationInFrames={ctaDuration}>
          <CtaCard cta={story.cta} />
          <Audio src={staticFile("audio/cta.mp3")} />
        </Sequence>
      ) : null}
      <TransitionManager points={transitionPoints} fps={fps} />
      <ProgressBar />
      <Watermark />
    </FontLoader>
  );
};
