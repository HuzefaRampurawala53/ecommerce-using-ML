import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "./Theme";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  rightBadge?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  rightBadge,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const eyebrowSpring = spring({ frame, fps, config: { damping: 18, stiffness: 120 } });
  const titleSpring = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 18, stiffness: 110 },
  });
  const subSpring = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 18, stiffness: 100 },
  });

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: 32,
      }}
    >
      <div>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "6px 14px",
            borderRadius: 999,
            backgroundColor: COLORS.primaryLight,
            border: `1px solid ${COLORS.primaryBorder}`,
            color: COLORS.primary,
            fontSize: 16,
            fontWeight: 600,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            marginBottom: 14,
            opacity: eyebrowSpring,
            transform: `translateY(${interpolate(eyebrowSpring, [0, 1], [10, 0])}px)`,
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
          {eyebrow}
        </div>

        <h2
          style={{
            margin: 0,
            fontSize: 52,
            fontWeight: 800,
            letterSpacing: "-0.025em",
            lineHeight: 1.12,
            color: COLORS.text,
            opacity: titleSpring,
            transform: `translateY(${interpolate(titleSpring, [0, 1], [14, 0])}px)`,
          }}
        >
          {title}
        </h2>

        {subtitle && (
          <p
            style={{
              margin: "10px 0 0 0",
              fontSize: 24,
              fontWeight: 400,
              color: COLORS.textSecondary,
              lineHeight: 1.4,
              opacity: subSpring,
              transform: `translateY(${interpolate(subSpring, [0, 1], [12, 0])}px)`,
            }}
          >
            {subtitle}
          </p>
        )}
      </div>

      {rightBadge && (
        <div
          style={{
            padding: "10px 18px",
            borderRadius: 12,
            backgroundColor: COLORS.surface,
            border: `1px solid ${COLORS.border}`,
            color: COLORS.textSecondary,
            fontSize: 18,
            fontWeight: 600,
            boxShadow: "0 2px 8px rgba(15, 23, 42, 0.04)",
            opacity: subSpring,
          }}
        >
          {rightBadge}
        </div>
      )}
    </div>
  );
};
