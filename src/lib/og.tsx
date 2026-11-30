// ** React Imports
import { ImageResponse } from "next/og";

// ** Third-Party Imports
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// ** APIs, Custom Components, Hooks, Utils, etc.
import { palette, type PaletteKey } from "@/config/palette";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const font = (file: string) =>
  readFile(join(process.cwd(), "src/assets/fonts", file));

interface OgOptions {
  /** Path shown in the window title bar, e.g. `~/everyone/products` */
  path: string;
  title: string;
  subtitle?: string;
  family: PaletteKey;
  /** Short text on the icon tile, e.g. a product glyph */
  glyph?: string;
}

/**
 * Shared preview-image template: an Everyone OS window floating over the
 * brand orbs, with the page's palette family on the icon tile.
 */
export async function renderOg({
  path,
  title,
  subtitle,
  family,
  glyph,
}: OgOptions) {
  const [inter, mono] = await Promise.all([
    font("Inter.ttf"),
    font("JetBrainsMono.ttf"),
  ]);
  const sw = palette[family];

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: "#08090e",
        backgroundImage:
          "radial-gradient(circle at 82% 78%, rgba(37,88,252,0.75), transparent 45%), radial-gradient(circle at 95% 30%, rgba(140,46,250,0.55), transparent 40%), radial-gradient(circle at 60% 110%, rgba(110,70,255,0.6), transparent 45%)",
        padding: 56,
        fontFamily: "Inter",
        color: "#ecebf2",
      }}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          borderRadius: 28,
          background: "rgba(18,19,28,0.82)",
          border: "1px solid rgba(255,255,255,0.1)",
          boxShadow: "0 30px 80px -20px rgba(0,0,0,0.6)",
          overflow: "hidden",
        }}
      >
        {/* title bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            height: 64,
            padding: "0 28px",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            fontFamily: "JetBrains Mono",
            fontSize: 20,
            color: "#9696a6",
          }}
        >
          <div style={{ display: "flex", gap: 10 }}>
            {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
              <div
                key={c}
                style={{
                  width: 16,
                  height: 16,
                  borderRadius: 8,
                  background: c,
                }}
              />
            ))}
          </div>
          <div
            style={{
              display: "flex",
              flex: 1,
              justifyContent: "center",
              marginRight: 68,
            }}
          >
            {path}
          </div>
        </div>

        {/* body */}
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            gap: 48,
            padding: "0 64px",
          }}
        >
          <div
            style={{
              width: 148,
              height: 148,
              borderRadius: 42,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundImage: `linear-gradient(135deg, ${sw.light}, ${sw.deep})`,
              color: sw.ink,
              fontFamily: "JetBrains Mono",
              fontSize: 52,
              flexShrink: 0,
              boxShadow: "0 16px 40px -12px rgba(0,0,0,0.6)",
            }}
          >
            {glyph ?? "●"}
          </div>
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div
              style={{
                fontSize: title.length > 28 ? 64 : 80,
                fontWeight: 600,
                letterSpacing: "-0.03em",
                lineHeight: 1.05,
              }}
            >
              {title}
            </div>
            {subtitle && (
              <div
                style={{
                  marginTop: 20,
                  fontSize: 30,
                  color: "#b4b3c4",
                  lineHeight: 1.35,
                }}
              >
                {subtitle}
              </div>
            )}
          </div>
        </div>

        {/* footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 28px 24px",
            fontFamily: "JetBrains Mono",
            fontSize: 20,
            color: "#9696a6",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              color: "#ecebf2",
            }}
          >
            <div
              style={{
                width: 18,
                height: 18,
                borderRadius: 9,
                backgroundImage: "linear-gradient(135deg, #2558fc, #8c2efa)",
              }}
            />
            Everyone
          </div>
          <div>music is better when everyone builds it</div>
        </div>
      </div>
    </div>,
    {
      ...ogSize,
      fonts: [
        { name: "Inter", data: inter, weight: 600, style: "normal" },
        {
          name: "JetBrains Mono",
          data: mono,
          weight: 500,
          style: "normal",
        },
      ],
    }
  );
}
