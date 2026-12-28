import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneContainer } from "../components/SceneContainer";
import { COLORS } from "../components/Theme";
import { TECH_STACK } from "../data/projectData";

export const Scene6Closing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleAnim = spring({ frame, fps, config: { damping: 18, stiffness: 110 } });
  const stackAnim = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 18, stiffness: 100 },
  });
  const taglineAnim = spring({
    frame: Math.max(0, frame - 28),
    fps,
    config: { damping: 18, stiffness: 95 },
  });

  return (
    <SceneContainer fadeInFrames={14} fadeOutFrames={12}>
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        <div
          style={{
            padding: "8px 20px",
            borderRadius: 999,
            backgroundColor: COLORS.primaryLight,
            border: `1px solid ${COLORS.primaryBorder}`,
            color: COLORS.primary,
            fontSize: 17,
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: 28,
            opacity: titleAnim,
          }}
        >
          End-to-End Analytics & Machine Learning
        </div>

        <h1
          style={{
            margin: 0,
            fontSize: 74,
            fontWeight: 800,
            letterSpacing: "-0.03em",
            lineHeight: 1.12,
            color: COLORS.text,
            maxWidth: 1200,
            opacity: titleAnim,
            transform: `translateY(${interpolate(titleAnim, [0, 1], [18, 0])}px)`,
          }}
        >
          E-Commerce Intelligence{" "}
          <span style={{ color: COLORS.primary }}>&amp; Sales Prediction</span>
        </h1>

        {/* Tech Stack Row */}
        <div
          style={{
            marginTop: 42,
            display: "flex",
            alignItems: "center",
            gap: 16,
            opacity: stackAnim,
            transform: `translateY(${interpolate(stackAnim, [0, 1], [14, 0])}px)`,
          }}
        >
          {TECH_STACK.map((tech, idx) => (
            <React.Fragment key={tech}>
              <span
                style={{
                  padding: "12px 24px",
                  borderRadius: 12,
                  backgroundColor: COLORS.surface,
                  border: `1px solid ${COLORS.border}`,
                  fontSize: 22,
                  fontWeight: 700,
                  color: COLORS.text,
                  boxShadow: "0 4px 14px rgba(15, 23, 42, 0.04)",
                }}
              >
                {tech}
              </span>
              {idx < TECH_STACK.length - 1 && (
                <span
                  style={{
                    color: COLORS.primary,
                    fontSize: 24,
                    fontWeight: 700,
                  }}
                >
                  |
                </span>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Closing Statement */}
        <div
          style={{
            marginTop: 54,
            padding: "18px 42px",
            borderRadius: 16,
            backgroundColor: COLORS.primary,
            color: "#FFFFFF",
            fontSize: 34,
            fontWeight: 800,
            letterSpacing: "-0.015em",
            boxShadow: "0 16px 36px rgba(37, 99, 235, 0.28)",
            opacity: taglineAnim,
            transform: `scale(${interpolate(taglineAnim, [0, 1], [0.94, 1])})`,
          }}
        >
          Data into Decisions.
        </div>
      </div>
    </SceneContainer>
  );
};
