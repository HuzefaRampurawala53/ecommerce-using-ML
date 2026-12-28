import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneContainer } from "../components/SceneContainer";
import { COLORS, MONO_FONT } from "../components/Theme";

export const Scene1Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeAnim = spring({ frame, fps, config: { damping: 18, stiffness: 120 } });
  const titleAnim = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 18, stiffness: 100 },
  });
  const subAnim = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 18, stiffness: 95 },
  });
  const cardAnim = spring({
    frame: Math.max(0, frame - 22),
    fps,
    config: { damping: 20, stiffness: 90 },
  });

  const barHeights = [38, 62, 54, 84, 72, 96, 88];
  const floatY = Math.sin(frame / 18) * 6;

  return (
    <SceneContainer fadeInFrames={10} fadeOutFrames={14}>
      <div
        style={{
          flex: 1,
          display: "grid",
          gridTemplateColumns: "1.2fr 0.8fr",
          alignItems: "center",
          gap: 64,
        }}
      >
        {/* Left: Editorial Typography */}
        <div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 18px",
              borderRadius: 999,
              backgroundColor: COLORS.primaryLight,
              border: `1px solid ${COLORS.primaryBorder}`,
              color: COLORS.primary,
              fontSize: 17,
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: 28,
              opacity: badgeAnim,
              transform: `translateY(${interpolate(badgeAnim, [0, 1], [12, 0])}px)`,
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                backgroundColor: COLORS.primary,
              }}
            />
            Analytics & Forecasting Platform
          </div>

          <h1
            style={{
              margin: 0,
              fontSize: 82,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.06,
              color: COLORS.text,
              opacity: titleAnim,
              transform: `translateY(${interpolate(titleAnim, [0, 1], [22, 0])}px)`,
            }}
          >
            E-Commerce{" "}
            <span style={{ color: COLORS.primary }}>Intelligence</span>
          </h1>

          <p
            style={{
              margin: "24px 0 0 0",
              fontSize: 30,
              fontWeight: 400,
              lineHeight: 1.45,
              color: COLORS.textSecondary,
              maxWidth: 760,
              opacity: subAnim,
              transform: `translateY(${interpolate(subAnim, [0, 1], [18, 0])}px)`,
            }}
          >
            Turning historical sales data into actionable business insights.
          </p>

          <div
            style={{
              marginTop: 44,
              display: "flex",
              gap: 18,
              opacity: subAnim,
              transform: `translateY(${interpolate(subAnim, [0, 1], [14, 0])}px)`,
            }}
          >
            {["1,000 Orders Analyzed", "15 Products Tracked", "7-Day ML Forecast"].map(
              (tag) => (
                <div
                  key={tag}
                  style={{
                    padding: "10px 18px",
                    borderRadius: 10,
                    backgroundColor: COLORS.surface,
                    border: `1px solid ${COLORS.border}`,
                    fontSize: 18,
                    fontWeight: 600,
                    color: COLORS.textSecondary,
                    boxShadow: "0 2px 10px rgba(15, 23, 42, 0.04)",
                  }}
                >
                  {tag}
                </div>
              )
            )}
          </div>
        </div>

        {/* Right: Minimal Geometric Analytics Preview Card */}
        <div
          style={{
            opacity: cardAnim,
            transform: `translateY(${interpolate(cardAnim, [0, 1], [24, 0]) + floatY}px)`,
          }}
        >
          <div
            style={{
              backgroundColor: COLORS.surface,
              borderRadius: 24,
              border: `1px solid ${COLORS.border}`,
              padding: 36,
              boxShadow: "0 24px 60px rgba(15, 23, 42, 0.08)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 28,
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: 15,
                    fontWeight: 600,
                    color: COLORS.textMuted,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                  }}
                >
                  2025 Sales Pipeline
                </div>
                <div
                  style={{
                    fontSize: 34,
                    fontWeight: 800,
                    color: COLORS.text,
                    marginTop: 4,
                  }}
                >
                  ₹909,831
                </div>
              </div>
              <div
                style={{
                  padding: "6px 14px",
                  borderRadius: 999,
                  backgroundColor: COLORS.tealLight,
                  color: COLORS.teal,
                  fontFamily: MONO_FONT,
                  fontSize: 16,
                  fontWeight: 700,
                }}
              >
                27.2% Margin
              </div>
            </div>

            {/* Animated geometric bar motif */}
            <div
              style={{
                height: 210,
                display: "flex",
                alignItems: "flex-end",
                gap: 16,
                padding: "16px 8px 0 8px",
                borderBottom: `1px solid ${COLORS.border}`,
              }}
            >
              {barHeights.map((h, idx) => {
                const barProg = spring({
                  frame: Math.max(0, frame - 26 - idx * 4),
                  fps,
                  config: { damping: 16, stiffness: 110 },
                });
                const isHighlight = idx === 5;
                return (
                  <div
                    key={idx}
                    style={{
                      flex: 1,
                      height: `${h * barProg}%`,
                      borderRadius: "10px 10px 0 0",
                      backgroundColor: isHighlight
                        ? COLORS.primary
                        : COLORS.primaryBorder,
                    }}
                  />
                );
              })}
            </div>

            <div
              style={{
                marginTop: 20,
                display: "flex",
                justifyContent: "space-between",
                fontSize: 16,
                color: COLORS.textMuted,
                fontWeight: 500,
              }}
            >
              <span>Data Cleaning</span>
              <span>EDA Insights</span>
              <span style={{ color: COLORS.primary, fontWeight: 700 }}>
                Demand Forecast
              </span>
            </div>
          </div>
        </div>
      </div>
    </SceneContainer>
  );
};
