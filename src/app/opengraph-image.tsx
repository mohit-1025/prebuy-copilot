import { ImageResponse } from "next/og";

export const alt = "PreBuy Copilot — smarter inventory buys";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#10243a",
          color: "#ffffff",
          padding: 64,
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 54,
                height: 54,
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "center",
                gap: 5,
                paddingBottom: 12,
                borderRadius: 14,
                backgroundColor: "#35d3b1",
              }}
            >
              {[16, 23, 30, 37].map((height) => (
                <span
                  key={height}
                  style={{
                    display: "flex",
                    width: 5,
                    height,
                    borderRadius: 3,
                    backgroundColor: "#10243a",
                  }}
                />
              ))}
            </div>
            <div style={{ display: "flex", fontSize: 29, fontWeight: 700 }}>
              PreBuy<span style={{ color: "#35d3b1", marginLeft: 8 }}>Copilot</span>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 18,
              fontWeight: 600,
              letterSpacing: 2,
              color: "#b7c4d1",
            }}
          >
            TBO HACKATHON 2026
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1.08 }}>
            Buy the right inventory.
          </div>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1.08 }}>
            At the<span style={{ color: "#35d3b1", marginLeft: 18 }}>right time.</span>
          </div>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1.08 }}>
            Within budget.
          </div>
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          {["Demand forecast", "Budget optimizer", "Supplier risk control"].map((label) => (
            <div
              key={label}
              style={{
                display: "flex",
                borderRadius: 999,
                border: "1px solid rgba(53, 211, 177, 0.35)",
                backgroundColor: "rgba(53, 211, 177, 0.08)",
                padding: "12px 22px",
                color: "#d9f8f0",
                fontSize: 21,
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
