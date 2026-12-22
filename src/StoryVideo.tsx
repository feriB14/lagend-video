import React from "react";
import {
  AbsoluteFill,
  Sequence,
  Audio,
  interpolate,
  Easing,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { StoryData, SceneData, WordData } from "./types";
import { resolveSceneComponent, SceneSpeedProvider } from "./scenes";

const GOLD = "#ffd166";
const FB_BLUE = "#1877F2";
const HANDLE = "@fb.com/akang.verri";

const TitleCard: React.FC<{ title: string; kicker?: string; hook?: string }> = ({
  title,
  kicker,
  hook,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const intro = interpolate(frame, [0, fps * 0.7], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const lineGrow = interpolate(frame, [fps * 0.3, fps * 1.4], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const tracking = interpolate(frame, [0, fps * 1.6], [14, 6], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const maskReveal = interpolate(frame, [fps * 0.2, fps * 1.3], [100, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const hookOpacity = interpolate(frame, [fps * 1.2, fps * 2], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 40%, #1b1730 0%, #07060f 75%)",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <AbsoluteFill style={{ opacity: 0.25 }}>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          {Array.from({ length: 18 }).map((_, i) => (
            <line key={`v${i}`} x1={540} y1={960} x2={-400 + i * 120} y2={1920} stroke={GOLD} strokeWidth="1" opacity="0.18" />
          ))}
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={`h${i}`} x1={0} y1={1080 + i * 90} x2={1080} y2={1080 + i * 90} stroke={GOLD} strokeWidth="1" opacity="0.14" />
          ))}
        </svg>
      </AbsoluteFill>

      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,209,102,0.14) 0%, transparent 70%)",
          top: "32%",
        }}
      />

      <div style={{ textAlign: "center", padding: "0 80px", opacity: intro }}>
        {kicker ? (
          <div
            style={{
              color: GOLD,
              fontSize: 22,
              letterSpacing: 10,
              textTransform: "uppercase",
              fontWeight: 600,
              marginBottom: 26,
              fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
            }}
          >
            {kicker}
          </div>
        ) : null}

        <div style={{ overflow: "hidden" }}>
          <div
            style={{
              transform: `translateY(${maskReveal}%)`,
              color: "#f7f4ee",
              fontSize: 96,
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: tracking,
              fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
              textShadow: "0 8px 60px rgba(0,0,0,0.65)",
            }}
          >
            {title}
          </div>
        </div>

        <div
          style={{
            height: 2,
            width: 380 * lineGrow,
            background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)`,
            margin: "34px auto 0 auto",
          }}
        />

        {hook ? (
          <div
            style={{
              marginTop: 42,
              color: "#e9e2f5",
              fontSize: 38,
              lineHeight: 1.4,
              fontWeight: 500,
              fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
              opacity: hookOpacity,
              maxWidth: 860,
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            {hook}
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

const CtaCard: React.FC<{ cta: string }> = ({ cta }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = interpolate(frame, [0, fps * 0.5], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 50%, #1b1730 0%, #07060f 80%)",
        justifyContent: "center",
        alignItems: "center",
        padding: "0 80px",
        opacity,
      }}
    >
      <div
        style={{
          color: GOLD,
          fontSize: 24,
          letterSpacing: 10,
          textTransform: "uppercase",
          fontWeight: 700,
          marginBottom: 28,
          fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
        }}
      >
        TERIMA KASIH
      </div>
      <div
        style={{
          color: "#f7f4ee",
          fontSize: 58,
          fontWeight: 800,
          textAlign: "center",
          lineHeight: 1.3,
          fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
          maxWidth: 880,
        }}
      >
        {cta}
      </div>
      <div
        style={{
          marginTop: 38,
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "10px 18px",
          backgroundColor: "rgba(255, 255, 255, 0.06)",
          borderRadius: 999,
          border: `2px solid ${FB_BLUE}`,
        }}
      >
        <svg width="26" height="26" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="12" fill={FB_BLUE} />
          <path
            d="M13.5 7.5h1.8V5.2c-.3 0-1.2-.1-2.2-.1-2.1 0-3.6 1.3-3.6 3.7V10H8v2.5h1.5V19h2.7v-6.5h2.2l.3-2.5h-2.5V9.1c0-.9.3-1.6 1.3-1.6z"
            fill="#fff"
          />
        </svg>
        <span
          style={{
            color: "#f2ecff",
            fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: 1,
          }}
        >
          {HANDLE}
        </span>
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
        fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
        fontSize: 48,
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

  const fadeInEnd = Math.min(fps * 0.8, totalFrames * 0.25);
  const fadeOutStart = Math.max(totalFrames - fps * 0.9, totalFrames * 0.7);

  const fadeIn = interpolate(frame, [0, fadeInEnd], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const fadeOut = interpolate(frame, [fadeOutStart, totalFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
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
      <SceneSpeedProvider durationSec={scene.duration}>
        <SceneComp />
      </SceneSpeedProvider>

      <AbsoluteFill
        style={{
          background:
            "linear-gradient(to top, rgba(12, 8, 24, 0.88) 0%, rgba(12, 8, 24, 0.45) 28%, transparent 55%)",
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
            fontSize: 26,
            fontWeight: 800,
            fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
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

      <Audio src={staticFile(`audio/scene-${scene.id}.mp3`)} />
    </AbsoluteFill>
  );
};

const TransitionVeil: React.FC<{ switchFrames: number[]; fps: number }> = ({ switchFrames, fps }) => {
  const frame = useCurrentFrame();
  let opacity = 0;
  for (const sf of switchFrames) {
    const dist = Math.abs(frame - sf);
    const range = fps * 0.45;
    if (dist < range) {
      const o = interpolate(dist, [0, range], [0.55, 0], {
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.quad),
      });
      opacity = Math.max(opacity, o);
    }
  }
  return <AbsoluteFill style={{ backgroundColor: "#000", opacity, pointerEvents: "none" }} />;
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
        zIndex: 5,
      }}
    />
  );
};

const Watermark: React.FC = () => {
  return (
    <div
      style={{
        position: "absolute",
        right: 34,
        bottom: 26,
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "8px 14px 8px 10px",
        backgroundColor: "rgba(10, 8, 20, 0.55)",
        borderRadius: 999,
        backdropFilter: "blur(4px)",
        pointerEvents: "none",
        zIndex: 20,
      }}
    >
      <svg width="22" height="22" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="12" fill={FB_BLUE} />
        <path
          d="M13.5 7.5h1.8V5.2c-.3 0-1.2-.1-2.2-.1-2.1 0-3.6 1.3-3.6 3.7V10H8v2.5h1.5V19h2.7v-6.5h2.2l.3-2.5h-2.5V9.1c0-.9.3-1.6 1.3-1.6z"
          fill="#fff"
        />
      </svg>
      <span
        style={{
          color: "#f2ecff",
          fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: 1,
          textShadow: "0 2px 6px rgba(0,0,0,0.8)",
        }}
      >
        {HANDLE}
      </span>
    </div>
  );
};

export const StoryVideo: React.FC<{ story: StoryData }> = ({ story }) => {
  const { fps } = useVideoConfig();

  const hookDurationSec = (story as any).hookDuration as number | undefined;
  const ctaDurationSec = (story as any).ctaDuration as number | undefined;

  const titleDuration = Math.round(
    story.hook
      ? Math.max(fps * 3, (hookDurationSec ?? 0) * fps + fps * 1.2)
      : fps * 3
  );

  const ctaDuration = story.cta
    ? Math.round((ctaDurationSec ?? 3) * fps + fps * 1.5)
    : 0;

  let offset = titleDuration;
  const switchFrames: number[] = [titleDuration];

  const seqs = story.scenes.map((scene) => {
    const from = offset;
    const dur = Math.max(1, Math.round(scene.duration * fps));
    offset += dur;
    switchFrames.push(offset);
    return (
      <Sequence key={scene.id} from={from} durationInFrames={dur}>
        <SceneView scene={scene} totalFrames={dur} />
      </Sequence>
    );
  });

  const ctaFrom = offset;
  if (story.cta) {
    offset += ctaDuration;
    switchFrames.push(offset);
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Sequence from={0} durationInFrames={titleDuration}>
        <TitleCard title={story.title} kicker={story.kicker} hook={story.hook} />
        {story.hook ? <Audio src={staticFile("audio/hook.mp3")} /> : null}
      </Sequence>

      {seqs}

      {story.cta ? (
        <Sequence from={ctaFrom} durationInFrames={ctaDuration}>
          <CtaCard cta={story.cta} />
          <Audio src={staticFile("audio/cta.mp3")} />
        </Sequence>
      ) : null}

      <TransitionVeil switchFrames={switchFrames} fps={fps} />
      <ProgressBar />
      <Watermark />
    </AbsoluteFill>
  );
};
