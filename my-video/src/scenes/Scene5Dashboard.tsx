import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneContainer } from "../components/SceneContainer";
import { SectionHeader } from "../components/SectionHeader";
import { COLORS } from "../components/Theme";
import { DASHBOARD_PAGES } from "../data/projectData";

export const Scene5Dashboard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const perPage = durationInFrames / DASHBOARD_PAGES.length; // ~82.5 frames each
  const activeIdx = Math.min(
    DASHBOARD_PAGES.length - 1,
    Math.floor(frame / perPage)
  );
  const localFrame = frame - activeIdx * perPage;

  const slideProg = spring({
    frame: localFrame,
    fps,
    config: { damping: 20, stiffness: 120 },
  });

  const subtleZoom = interpolate(localFrame, [0, perPage], [1.0, 1.035], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const activePage = DASHBOARD_PAGES[activeIdx];

  return (
    <SceneContainer padding={56}>
      <SectionHeader
        eyebrow="Interactive Dashboard"
        title="Streamlit Application Showcase"
        subtitle={activePage.subtitle}
        rightBadge="app.py · Streamlit + Plotly"
      />

      {/* Page Navigation Pills */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 14,
          marginBottom: 22,
        }}
      >
        {DASHBOARD_PAGES.map((p, idx) => {
          const isActive = idx === activeIdx;
          return (
            <div
              key={p.title}
              style={{
                padding: "12px 18px",
                borderRadius: 12,
                backgroundColor: isActive ? COLORS.primary : COLORS.surface,
                border: `1px solid ${isActive ? COLORS.primary : COLORS.border}`,
                color: isActive ? "#FFFFFF" : COLORS.textSecondary,
                fontSize: 18,
                fontWeight: isActive ? 700 : 600,
                textAlign: "center",
                boxShadow: isActive
                  ? "0 8px 20px rgba(37, 99, 235, 0.22)"
                  : "0 2px 6px rgba(15, 23, 42, 0.03)",
              }}
            >
              {p.title}
            </div>
          );
        })}
      </div>

      {/* Browser Mockup Frame with Actual Screenshot */}
      <div
        style={{
          flex: 1,
          backgroundColor: COLORS.surface,
          borderRadius: 20,
          border: `1px solid ${COLORS.borderStrong}`,
          boxShadow: "0 24px 60px rgba(15, 23, 42, 0.12)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Minimal Browser Chrome */}
        <div
          style={{
            height: 40,
            backgroundColor: COLORS.bgAlt,
            borderBottom: `1px solid ${COLORS.border}`,
            display: "flex",
            alignItems: "center",
            padding: "0 18px",
            gap: 8,
          }}
        >
          <span
            style={{
              width: 11,
              height: 11,
              borderRadius: "50%",
              backgroundColor: "#FCA5A5",
            }}
          />
          <span
            style={{
              width: 11,
              height: 11,
              borderRadius: "50%",
              backgroundColor: "#FCD34D",
            }}
          />
          <span
            style={{
              width: 11,
              height: 11,
              borderRadius: "50%",
              backgroundColor: "#6EE7B7",
            }}
          />
          <div
            style={{
              marginLeft: 16,
              padding: "4px 16px",
              borderRadius: 6,
              backgroundColor: COLORS.surface,
              border: `1px solid ${COLORS.border}`,
              fontSize: 14,
              color: COLORS.textMuted,
              fontWeight: 500,
            }}
          >
            localhost:8501 — {activePage.title}
          </div>
        </div>

        {/* Screenshot Container */}
        <div
          style={{
            flex: 1,
            position: "relative",
            overflow: "hidden",
            backgroundColor: "#FFFFFF",
          }}
        >
          <Img
            src={staticFile(activePage.screenshot)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "top center",
              opacity: slideProg,
              transform: `scale(${subtleZoom}) translateY(${interpolate(
                slideProg,
                [0, 1],
                [12, 0]
              )}px)`,
            }}
          />
        </div>
      </div>
    </SceneContainer>
  );
};
