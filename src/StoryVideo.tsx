import React from "react";
import {
  AbsoluteFill,
  Sequence,
  Audio,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { StoryData, SceneData, WordData } from "./types";
import { resolveSceneComponent } from "./scenes";

const GOLD = "#ffd166";

const TitleCard: React.FC<{ title: string }> = ({ title }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = interpolate(frame, [0, fps * 0.6], [0, 1], { extrapolateRight: "clamp" });
  const scale = interpolate(frame, [0, fps * 1.8], [1.1, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(160deg, #ffd89b 0%, #e88d67 45%, #3c4c7c 100%)",
        justifyContent: "center",
        alignItems: "center",
        opacity,
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(18, 12, 34, 0.82)",
          border: `3px solid ${GOLD}`,
          borderRadius: 28,
          padding: "48px 64px",
          textAlign: "center",
          maxWidth: 920,
        }}
      >
        <div style={{ color: GOLD, fontSize: 28, letterSpacing: 8, fontFamily: "Georgia, serif", marginBottom: 18 }}>
          SEJARAH & LEGENDA
        </div>
        <div
          style={{
            color: "#ffffff",
            fontSize: 88,
            fontWeight: 800,
            fontFamily: "Georgia, serif",
            transform: `scale(${scale})`,
            lineHeight: 1.2,
          }}
        >
          {title}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const WordLine: React.FC<{ words: WordData[]; activeIndex: number }> = ({ words, activeIndex }) => {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "12px 18px",
        maxWidth: 920,
        fontFamily: "Georgia, serif",
        fontSize: 50,
        lineHeight: 1.45,
        textAlign: "center",
        backgroundColor: "rgba(15, 11, 28, 0.78)",
        border: `2px solid ${GOLD}`,
        borderRadius: 24,
        padding: "24px 34px",
      }}
    >
      {words.map((w, i) => {
        const isActive = i === activeIndex;
        const isPast = i < activeIndex;
        return (
          <span
            key={i}
            style={{
              color: isActive ? "#ffe066" : isPast ? "#f7e7c4" : "#b8a9c9",
              opacity: isActive ? 1 : isPast ? 0.75 : 0.35,
              transform: `scale(${isActive ? 1.12 : 1})`,
              display: "inline-block",
              fontWeight: isActive ? 800 : 600,
              textShadow: isActive ? "0 0 22px rgba(255, 224, 102, 0.95)" : "none",
            }}
          >
            {w.text}
          </span>
        );
      })}
    </div>
  );
};

const SceneView: React.FC<{ scene: SceneData; totalFrames: number }> = ({ scene, totalFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fadeIn = interpolate(frame, [0, fps * 0.4], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [totalFrames - fps * 0.35, totalFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const SceneComp = resolveSceneComponent(scene);
  const words = scene.words ?? [];
  const timeSec = frame / fps;

  let activeIndex = -1;
  for (let i = 0; i < words.length; i++) {
    if (timeSec >= words[i].start && timeSec <= words[i].end + 0.08) {
      activeIndex = i;
      break;
    }
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#000", opacity: fadeIn * fadeOut }}>
      <SceneComp />

      {/* Gradasi gelap hanya di bagian bawah agar teks terbaca, langit tetap terang */}
      <AbsoluteFill
        style={{
          background: "linear-gradient(to top, rgba(12, 8, 24, 0.88) 0%, rgba(12, 8, 24, 0.45) 28%, transparent 55%)",
        }}
      />

      <AbsoluteFill
        style={{
          justifyContent: "flex-end",
          alignItems: "center",
          paddingBottom: 180,
          paddingLeft: 60,
          paddingRight: 60,
        }}
      >
        <div
          style={{
            color: "#1a122b",
            backgroundColor: GOLD,
            fontSize: 28,
            fontWeight: 800,
            fontFamily: "Georgia, serif",
            letterSpacing: 4,
            textTransform: "uppercase",
            padding: "8px 24px",
            borderRadius: 999,
            marginBottom: 20,
            textAlign: "center",
          }}
        >
          {scene.visual}
        </div>

        <WordLine words={words} activeIndex={activeIndex} />
      </AbsoluteFill>

      {/* VO utuh 1 file per adegan */}
      <Audio src={staticFile(`audio/scene-${scene.id}.mp3`)} />
    </AbsoluteFill>
  );
};

const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = frame / durationInFrames;
  return (
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        height: 8,
        width: `${progress * 100}%`,
        backgroundColor: GOLD,
        boxShadow: "0 0 14px rgba(255, 209, 102, 0.9)",
      }}
    />
  );
};

export const StoryVideo: React.FC<{ story: StoryData }> = ({ story }) => {
  const { fps } = useVideoConfig();
  const titleDuration = Math.round(fps * 3);
  let offset = titleDuration;

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Sequence from={0} durationInFrames={titleDuration}>
        <TitleCard title={story.title} />
      </Sequence>

      {story.scenes.map((scene) => {
        const from = offset;
        const dur = Math.max(1, Math.round(scene.duration * fps));
        offset += dur;
        return (
          <Sequence key={scene.id} from={from} durationInFrames={dur}>
            <SceneView scene={scene} totalFrames={dur} />
          </Sequence>
        );
      })}

      <ProgressBar />
    </AbsoluteFill>
  );
};
