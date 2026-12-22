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

const GOLD = "#c9a96e";

const TitleCard: React.FC<{ title: string }> = ({ title }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = interpolate(frame, [0, fps * 0.8], [0, 1], { extrapolateRight: "clamp" });
  const scale = interpolate(frame, [0, fps * 1.8], [1.12, 1], { extrapolateRight: "clamp" });
  const lineWidth = interpolate(frame, [fps * 0.4, fps * 2], [0, 420], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 50%, #1f1433 0%, #07070f 80%)",
        justifyContent: "center",
        alignItems: "center",
        opacity,
      }}
    >
      <div style={{ color: GOLD, fontSize: 28, letterSpacing: 8, fontFamily: "Georgia, serif", marginBottom: 24 }}>
        SEJARAH & LEGENDA
      </div>
      <div
        style={{
          color: "#fff",
          fontSize: 96,
          fontWeight: 800,
          fontFamily: "Georgia, serif",
          textAlign: "center",
          transform: `scale(${scale})`,
          padding: "0 80px",
          lineHeight: 1.2,
        }}
      >
        {title}
      </div>
      <div style={{ width: lineWidth, height: 3, backgroundColor: GOLD, marginTop: 40 }} />
    </AbsoluteFill>
  );
};

// Menampilkan seluruh kata dalam satu scene; kata aktif disorot
const WordLine: React.FC<{ words: WordData[]; activeIndex: number }> = ({ words, activeIndex }) => {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "10px 18px",
        maxWidth: 940,
        fontFamily: "Georgia, serif",
        fontSize: 52,
        lineHeight: 1.4,
        textAlign: "center",
      }}
    >
      {words.map((w, i) => {
        const isActive = i === activeIndex;
        const isPast = i < activeIndex;
        const opacity = isActive ? 1 : isPast ? 0.45 : 0.15;
        const scale = isActive ? 1.08 : 1;
        return (
          <span
            key={i}
            style={{
              color: isActive ? "#fff" : GOLD,
              opacity,
              transform: `scale(${scale})`,
              display: "inline-block",
              textShadow: isActive ? "0 0 24px rgba(201,169,110,0.8)" : "none",
              transition: "none",
            }}
          >
            {w.text}
          </span>
        );
      })}
    </div>
  );
};

// Sub-komponen untuk memutar audio satu kata (dipakai dalam Sequence)
const WordAudio: React.FC<{ src: string }> = ({ src }) => {
  return <Audio src={staticFile(src)} />;
};

const SceneView: React.FC<{ scene: SceneData; totalFrames: number }> = ({ scene, totalFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fadeIn = interpolate(frame, [0, fps * 0.6], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [totalFrames - fps * 0.4, totalFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const SceneComp = resolveSceneComponent(scene);
  const words = scene.words ?? [];

  // Hitung kata aktif berdasarkan frame saat ini
  let acc = 0;
  let activeIndex = -1;
  for (let i = 0; i < words.length; i++) {
    const durFrames = Math.max(1, Math.round(words[i].duration * fps));
    if (frame >= acc && frame < acc + durFrames) {
      activeIndex = i;
      break;
    }
    acc += durFrames;
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#000", opacity: fadeIn * fadeOut }}>
      <SceneComp />
      <AbsoluteFill style={{ backgroundColor: "rgba(0,0,0,0.35)" }} />

      <AbsoluteFill
        style={{
          justifyContent: "flex-end",
          alignItems: "center",
          paddingBottom: 220,
          paddingLeft: 80,
          paddingRight: 80,
        }}
      >
        <div
          style={{
            color: GOLD,
            fontSize: 30,
            fontFamily: "Georgia, serif",
            letterSpacing: 6,
            textTransform: "uppercase",
            marginBottom: 24,
            textAlign: "center",
          }}
        >
          {scene.visual}
        </div>
        <WordLine words={words} activeIndex={activeIndex} />
      </AbsoluteFill>

      {/* Audio per kata, diputar berurutan */}
      {words.reduce<{ seq: React.ReactNode[]; offset: number }>(
        (acc, w, i) => {
          const durFrames = Math.max(1, Math.round(w.duration * fps));
          acc.seq.push(
            <Sequence key={i} from={acc.offset} durationInFrames={durFrames}>
              <WordAudio src={w.audio} />
            </Sequence>
          );
          acc.offset += durFrames;
          return acc;
        },
        { seq: [], offset: 0 }
      ).seq}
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
        height: 6,
        width: `${progress * 100}%`,
        backgroundColor: GOLD,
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
        const dur = Math.max(
          1,
          Math.round(
            (scene.words && scene.words.length > 0
              ? scene.words.reduce((a, w) => a + w.duration, 0) + 0.35
              : scene.duration) * fps
          )
        );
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
