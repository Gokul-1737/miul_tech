import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "miul_tech — AI Tools, Prompts, Open Source & PDF Resources";
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function OpenGraphImage() {
  const svgBuffer = await readFile(
    join(process.cwd(), "public", "miul Logo Maroon.svg"),
  );
  const dataUri = `data:image/svg+xml;base64,${svgBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FFFFFF",
          padding: "64px 72px",
          border: "1px solid #E5E7EB",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={dataUri}
            alt="miul"
            width={260}
            height={85}
            style={{ objectFit: "contain" }}
          />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              backgroundColor: "#F8FAFC",
              border: "1px solid #E5E7EB",
              borderRadius: 8,
              padding: "10px 18px",
              fontSize: 20,
              color: "#64748B",
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                backgroundColor: "#84CC16",
              }}
            />
            <span>THE AI DISCOVERY PLATFORM</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 56,
              fontWeight: 700,
              lineHeight: 1.12,
              color: "#111827",
              letterSpacing: "-0.03em",
            }}
          >
            Find the right AI tools. Do more with less.
          </div>
          <div
            style={{
              fontSize: 26,
              lineHeight: 1.45,
              color: "#64748B",
            }}
          >
            Curated AI platforms, practical copyable prompts, open-source repositories, and PDF resources.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            borderTop: "1px solid #E5E7EB",
            paddingTop: 24,
            fontSize: 20,
            color: "#2563EB",
          }}
        >
          <span>AI Tools</span>
          <span style={{ color: "#CBD5E1" }}>·</span>
          <span>Prompts</span>
          <span style={{ color: "#CBD5E1" }}>·</span>
          <span>GitHub Resources</span>
          <span style={{ color: "#CBD5E1" }}>·</span>
          <span>PDF Tools</span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
