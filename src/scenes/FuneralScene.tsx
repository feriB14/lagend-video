import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DARK, DARK2, CREAM, SkyDefs, KenBurns, useSceneSpeed } from "./shared";

export const FuneralScene: React.FC = () => {
  const frame = useCurrentFrame();
  const speed = useSceneSpeed();
  const smoke = (frame * speed * 1.5) % 160;
  const fire = 0.65 + Math.sin(frame * speed * 0.35) * 0.2;
  return (
    <AbsoluteFill>
      <KenBurns>
        <svg viewBox="0 0 1080 1920" width="100%" height="100%">
          <SkyDefs id="fnrSky" />
          <rect width="1080" height="1920" fill="url(#fnrSky)" />
          <circle cx="540" cy="380" r="115" fill="#fff8e7" opacity="0.8" />
          <rect x="0" y="1400" width="1080" height="520" fill={DARK2} />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={400 + i * 80} y={1260} width="44" height="150" fill={DARK} transform={`rotate(${i % 2 === 0 ? -12 : 12}, ${422 + i * 80}, 1320)`} />
          ))}
          <path d={`M470,1280 Q540,${1100 - Math.sin(frame * speed * 0.4) * 20} 610,1280 Z`} fill="#ffb703" opacity={fire} />
          {[0, 1, 2, 3].map((i) => (
            <circle
              key={i}
              cx={540 + Math.sin(frame * speed * 0.12 + i) * 32}
              cy={1060 - ((smoke + i * 45) % 420)}
              r={42 + i * 10}
              fill={CREAM}
              opacity={0.4 - i * 0.07}
            />
          ))}
          {[120, 960].map((x, i) => (
            <polygon key={i} points={`${x - 64},1560 ${x},900 ${x + 64},1560`} fill={DARK} />
          ))}
        </svg>
      </KenBurns>
    </AbsoluteFill>
  );
};
