import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneContainer } from "../components/SceneContainer";
import { SectionHeader } from "../components/SectionHeader";
import { COLORS, MONO_FONT } from "../components/Theme";
import { FEATURE_GROUPS, MODEL_METRICS } from "../data/projectData";

export const Scene3MachineLearning: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const forestAnim = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: { damping: 18, stiffness: 100 },
  });

  const trees = [
    { name: "Tree 1", pred: "0.74", depth: "lag_1 > 0" },
    { name: "Tree 2", pred: "0.82", depth: "rolling_7 >= 0.4" },
    { name: "Tree 200", pred: "0.79", depth: "month == 1" },
  ];

  return (
    <SceneContainer>
      <SectionHeader
        eyebrow="Machine Learning Pipeline"
        title="Time-Series Feature Engineering & Random Forest"
        subtitle={`Built ${MODEL_METRICS.datasetRows} daily product observations to train an ensemble of ${MODEL_METRICS.estimators} decision trees.`}
        rightBadge="Training: product_demand.py"
      />

      <div
        style={{
          flex: 1,
          display: "grid",
          gridTemplateColumns: "0.95fr 1.05fr",
          gap: 32,
          alignItems: "stretch",
        }}
      >
        {/* Left: Feature Engineering Cards */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 20,
          }}
        >
          {FEATURE_GROUPS.map((group, idx) => {
            const cardProg = spring({
              frame: Math.max(0, frame - 10 - idx * 12),
              fps,
              config: { damping: 18, stiffness: 110 },
            });

            return (
              <div
                key={group.title}
                style={{
                  flex: 1,
                  backgroundColor: COLORS.surface,
                  borderRadius: 18,
                  border: `1px solid ${COLORS.border}`,
                  padding: "24px 28px",
                  boxShadow: "0 4px 18px rgba(15, 23, 42, 0.04)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  opacity: cardProg,
                  transform: `translateX(${interpolate(cardProg, [0, 1], [-22, 0])}px)`,
                }}
              >
                <div
                  style={{
                    fontSize: 22,
                    fontWeight: 700,
                    color: COLORS.text,
                    marginBottom: 10,
                  }}
                >
                  {group.title}
                </div>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 10,
                    marginBottom: 12,
                  }}
                >
                  {group.items.map((item) => (
                    <span
                      key={item}
                      style={{
                        fontFamily: MONO_FONT,
                        fontSize: 16,
                        fontWeight: 600,
                        padding: "6px 12px",
                        borderRadius: 8,
                        backgroundColor: COLORS.primaryLight,
                        border: `1px solid ${COLORS.primaryBorder}`,
                        color: COLORS.primaryDark,
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div
                  style={{
                    fontSize: 17,
                    color: COLORS.textSecondary,
                  }}
                >
                  {group.description}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Animated Random Forest Regression Visualization */}
        <div
          style={{
            backgroundColor: COLORS.surface,
            borderRadius: 22,
            border: `1px solid ${COLORS.border}`,
            padding: "30px 34px",
            boxShadow: "0 8px 30px rgba(15, 23, 42, 0.05)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            opacity: forestAnim,
            transform: `translateY(${interpolate(forestAnim, [0, 1], [18, 0])}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <h3 style={{ margin: 0, fontSize: 26, fontWeight: 700 }}>
                Random Forest Regressor
              </h3>
              <p
                style={{
                  margin: "6px 0 0 0",
                  fontSize: 18,
                  color: COLORS.textMuted,
                }}
              >
                n_estimators = {MODEL_METRICS.estimators} · min_samples_leaf ={" "}
                {MODEL_METRICS.minSamplesLeaf}
              </p>
            </div>
            <div
              style={{
                padding: "8px 14px",
                borderRadius: 10,
                backgroundColor: COLORS.bgAlt,
                fontFamily: MONO_FONT,
                fontSize: 15,
                fontWeight: 600,
                color: COLORS.textSecondary,
              }}
            >
              Chronological 80 / 20 Split
            </div>
          </div>

          {/* 3 Representative Decision Trees */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 18,
              margin: "18px 0",
            }}
          >
            {trees.map((tree, idx) => {
              const tProg = spring({
                frame: Math.max(0, frame - 36 - idx * 14),
                fps,
                config: { damping: 16, stiffness: 100 },
              });
              return (
                <div
                  key={tree.name}
                  style={{
                    backgroundColor: COLORS.bg,
                    border: `1px solid ${COLORS.border}`,
                    borderRadius: 16,
                    padding: "18px 16px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    opacity: tProg,
                    transform: `scale(${interpolate(tProg, [0, 1], [0.92, 1])})`,
                  }}
                >
                  <div
                    style={{
                      fontSize: 17,
                      fontWeight: 700,
                      color: COLORS.primary,
                      marginBottom: 12,
                    }}
                  >
                    {tree.name}
                  </div>

                  {/* Mini SVG Decision Tree */}
                  <svg width="160" height="105" viewBox="0 0 160 105">
                    <line
                      x1="80"
                      y1="16"
                      x2="40"
                      y2="52"
                      stroke={COLORS.borderStrong}
                      strokeWidth="2.5"
                    />
                    <line
                      x1="80"
                      y1="16"
                      x2="120"
                      y2="52"
                      stroke={COLORS.primary}
                      strokeWidth="2.5"
                    />
                    <line
                      x1="120"
                      y1="52"
                      x2="96"
                      y2="88"
                      stroke={COLORS.primary}
                      strokeWidth="2.5"
                    />
                    <line
                      x1="120"
                      y1="52"
                      x2="144"
                      y2="88"
                      stroke={COLORS.borderStrong}
                      strokeWidth="2.5"
                    />
                    <circle cx="80" cy="16" r="10" fill={COLORS.primary} />
                    <circle cx="40" cy="52" r="8" fill={COLORS.borderStrong} />
                    <circle cx="120" cy="52" r="9" fill={COLORS.primary} />
                    <circle cx="96" cy="88" r="8" fill={COLORS.teal} />
                    <circle cx="144" cy="88" r="7" fill={COLORS.borderStrong} />
                  </svg>

                  <div
                    style={{
                      marginTop: 8,
                      fontFamily: MONO_FONT,
                      fontSize: 14,
                      color: COLORS.textMuted,
                    }}
                  >
                    {tree.depth}
                  </div>
                  <div
                    style={{
                      marginTop: 8,
                      padding: "4px 12px",
                      borderRadius: 999,
                      backgroundColor: COLORS.tealLight,
                      color: COLORS.teal,
                      fontFamily: MONO_FONT,
                      fontSize: 15,
                      fontWeight: 700,
                    }}
                  >
                    ŷ = {tree.pred}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Ensemble Aggregation Box */}
          {(() => {
            const aggProg = spring({
              frame: Math.max(0, frame - 84),
              fps,
              config: { damping: 18, stiffness: 100 },
            });
            return (
              <div
                style={{
                  padding: "20px 24px",
                  borderRadius: 16,
                  backgroundColor: COLORS.primaryLight,
                  border: `1px solid ${COLORS.primaryBorder}`,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  opacity: aggProg,
                  transform: `translateY(${interpolate(aggProg, [0, 1], [12, 0])}px)`,
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: 20,
                      fontWeight: 700,
                      color: COLORS.primaryDark,
                    }}
                  >
                    Ensemble Average Prediction
                  </div>
                  <div
                    style={{
                      fontSize: 17,
                      color: COLORS.textSecondary,
                      marginTop: 4,
                    }}
                  >
                    Multiple decision trees combine their predictions to reduce
                    variance and stabilize daily forecasts.
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: 20,
                    fontWeight: 700,
                    color: COLORS.primary,
                    backgroundColor: COLORS.surface,
                    padding: "10px 18px",
                    borderRadius: 12,
                    border: `1px solid ${COLORS.primaryBorder}`,
                    whiteSpace: "nowrap",
                    marginLeft: 20,
                  }}
                >
                  ŷ = (1 / 200) Σ Tᵢ(x)
                </div>
              </div>
            );
          })()}
        </div>
      </div>
    </SceneContainer>
  );
};
