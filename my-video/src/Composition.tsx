import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { SCENES, VIDEO_CONFIG, COLORS } from "./components/Theme";
import { Scene1Intro } from "./scenes/Scene1Intro";
import { Scene2Analytics } from "./scenes/Scene2Analytics";
import { Scene3MachineLearning } from "./scenes/Scene3MachineLearning";
import { Scene4Forecast } from "./scenes/Scene4Forecast";
import { Scene5Dashboard } from "./scenes/Scene5Dashboard";
import { Scene6Closing } from "./scenes/Scene6Closing";

export const EcommerceShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const progressPct = interpolate(
    frame,
    [0, VIDEO_CONFIG.durationInFrames - 1],
    [0, 100],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      <Sequence from={SCENES.intro.from} durationInFrames={SCENES.intro.duration}>
        <Scene1Intro />
      </Sequence>

      <Sequence
        from={SCENES.analytics.from}
        durationInFrames={SCENES.analytics.duration}
      >
        <Scene2Analytics />
      </Sequence>

      <Sequence from={SCENES.ml.from} durationInFrames={SCENES.ml.duration}>
        <Scene3MachineLearning />
      </Sequence>

      <Sequence
        from={SCENES.forecast.from}
        durationInFrames={SCENES.forecast.duration}
      >
        <Scene4Forecast />
      </Sequence>

      <Sequence
        from={SCENES.dashboard.from}
        durationInFrames={SCENES.dashboard.duration}
      >
        <Scene5Dashboard />
      </Sequence>

      <Sequence
        from={SCENES.closing.from}
        durationInFrames={SCENES.closing.duration}
      >
        <Scene6Closing />
      </Sequence>

      {/* Subtle bottom progress bar */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 5,
          backgroundColor: COLORS.border,
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progressPct}%`,
            backgroundColor: COLORS.primary,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
