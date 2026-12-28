import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneContainer } from "../components/SceneContainer";
import { SectionHeader } from "../components/SectionHeader";
import { COLORS, MONO_FONT } from "../components/Theme";
import { KPI_METRICS, TOP_PRODUCTS_DELIVERED } from "../data/projectData";

const ACCENT_MAP = {
  primary: { color: COLORS.primary, bg: COLORS.primaryLight },
  teal: { color: COLORS.teal, bg: COLORS.tealLight },
  amber: { color: COLORS.amber, bg: COLORS.amberLight },
  rose: { color: COLORS.rose, bg: COLORS.roseLight },
};

export const Scene2Analytics: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const maxSales = TOP_PRODUCTS_DELIVERED[0].sales;

  return (
    <SceneContainer>
      <SectionHeader
        eyebrow="Business Analytics"
        title="From Raw Orders to Executive Intelligence"
        subtitle="Cleaned 1,000 e-commerce transactions to surface revenue, profit, fulfillment & product leaders."
        rightBadge="Data Pipeline: main.py"
      />

      {/* KPI Cards Row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 24,
          marginBottom: 32,
        }}
      >
        {KPI_METRICS.map((kpi, idx) => {
          const cardProg = spring({
            frame: Math.max(0, frame - 10 - idx * 6),
            fps,
            config: { damping: 18, stiffness: 120 },
          });
          const countProg = interpolate(
            frame,
            [14 + idx * 6, 56 + idx * 6],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );
          const currentVal = kpi.value * countProg;
          const formatted =
            kpi.decimals && kpi.decimals > 0
              ? currentVal.toFixed(kpi.decimals)
              : Math.round(currentVal).toLocaleString("en-IN");

          const accent = ACCENT_MAP[kpi.accent || "primary"];

          return (
            <div
              key={kpi.label}
              style={{
                backgroundColor: COLORS.surface,
                borderRadius: 18,
                border: `1px solid ${COLORS.border}`,
                padding: "26px 28px",
                boxShadow: "0 4px 18px rgba(15, 23, 42, 0.04)",
                opacity: cardProg,
                transform: `translateY(${interpolate(cardProg, [0, 1], [18, 0])}px)`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 14,
                }}
              >
                <span
                  style={{
                    fontSize: 18,
                    fontWeight: 600,
                    color: COLORS.textSecondary,
                  }}
                >
                  {kpi.label}
                </span>
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    backgroundColor: accent.color,
                  }}
                />
              </div>

              <div
                style={{
                  fontSize: 40,
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  color: COLORS.text,
                  marginBottom: 8,
                }}
              >
                {kpi.prefix || ""}
                {formatted}
                {kpi.suffix || ""}
              </div>

              <div
                style={{
                  fontSize: 16,
                  fontWeight: 500,
                  color: COLORS.textMuted,
                }}
              >
                {kpi.sublabel}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom: Top 5 Products Chart + Order Status Breakdown */}
      <div
        style={{
          flex: 1,
          display: "grid",
          gridTemplateColumns: "1.45fr 0.75fr",
          gap: 28,
        }}
      >
        {/* Top 5 Products Bar Chart */}
        <div
          style={{
            backgroundColor: COLORS.surface,
            borderRadius: 20,
            border: `1px solid ${COLORS.border}`,
            padding: "28px 32px",
            boxShadow: "0 4px 18px rgba(15, 23, 42, 0.04)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 18,
            }}
          >
            <h3 style={{ margin: 0, fontSize: 24, fontWeight: 700 }}>
              Top 5 Products by Delivered Revenue
            </h3>
            <span
              style={{
                fontSize: 16,
                fontWeight: 600,
                color: COLORS.primary,
                backgroundColor: COLORS.primaryLight,
                padding: "5px 12px",
                borderRadius: 8,
              }}
            >
              646 Delivered Orders
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {TOP_PRODUCTS_DELIVERED.map((item, idx) => {
              const barProg = spring({
                frame: Math.max(0, frame - 34 - idx * 8),
                fps,
                config: { damping: 18, stiffness: 90 },
              });
              const widthPct = (item.sales / maxSales) * 100 * barProg;

              return (
                <div
                  key={item.name}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "230px 1fr 120px",
                    alignItems: "center",
                    gap: 18,
                  }}
                >
                  <div
                    style={{
                      fontSize: 19,
                      fontWeight: 600,
                      color: COLORS.text,
                    }}
                  >
                    {item.name}
                  </div>
                  <div
                    style={{
                      height: 28,
                      borderRadius: 8,
                      backgroundColor: COLORS.bgAlt,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: `${widthPct}%`,
                        borderRadius: 8,
                        backgroundColor:
                          idx === 0 ? COLORS.primary : "#60A5FA",
                      }}
                    />
                  </div>
                  <div
                    style={{
                      textAlign: "right",
                      fontFamily: MONO_FONT,
                      fontSize: 18,
                      fontWeight: 700,
                      color: COLORS.textSecondary,
                    }}
                  >
                    ₹{Math.round(item.sales * barProg).toLocaleString("en-IN")}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Order Status Summary Card */}
        <div
          style={{
            backgroundColor: COLORS.surface,
            borderRadius: 20,
            border: `1px solid ${COLORS.border}`,
            padding: "28px 32px",
            boxShadow: "0 4px 18px rgba(15, 23, 42, 0.04)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <h3 style={{ margin: 0, fontSize: 24, fontWeight: 700 }}>
              Order Status Breakdown
            </h3>
            <p
              style={{
                margin: "6px 0 0 0",
                fontSize: 17,
                color: COLORS.textMuted,
              }}
            >
              1,000 total unique orders
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {[
              { label: "Delivered", count: 646, pct: "64.6%", color: COLORS.teal },
              { label: "Cancelled", count: 186, pct: "18.6%", color: COLORS.rose },
              { label: "Returned", count: 168, pct: "16.8%", color: COLORS.amber },
            ].map((status, idx) => {
              const sProg = spring({
                frame: Math.max(0, frame - 42 - idx * 8),
                fps,
                config: { damping: 18, stiffness: 100 },
              });
              return (
                <div
                  key={status.label}
                  style={{
                    padding: "16px 18px",
                    borderRadius: 12,
                    backgroundColor: COLORS.bg,
                    border: `1px solid ${COLORS.border}`,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    opacity: sProg,
                    transform: `translateX(${interpolate(sProg, [0, 1], [14, 0])}px)`,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span
                      style={{
                        width: 12,
                        height: 12,
                        borderRadius: 4,
                        backgroundColor: status.color,
                      }}
                    />
                    <span style={{ fontSize: 20, fontWeight: 600 }}>
                      {status.label}
                    </span>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <span
                      style={{
                        fontFamily: MONO_FONT,
                        fontSize: 20,
                        fontWeight: 700,
                        color: COLORS.text,
                      }}
                    >
                      {status.count}
                    </span>
                    <span
                      style={{
                        marginLeft: 10,
                        fontSize: 16,
                        fontWeight: 600,
                        color: COLORS.textMuted,
                      }}
                    >
                      ({status.pct})
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </SceneContainer>
  );
};
