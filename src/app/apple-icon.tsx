// ** React Imports
import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon: the Everyone record on the dark desktop */
export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#08090e",
      }}
    >
      <div
        style={{
          width: 104,
          height: 104,
          borderRadius: 52,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundImage:
            "linear-gradient(135deg, #5b8cff, #2350e6 55%, #8c2efa)",
        }}
      >
        <div
          style={{
            width: 24,
            height: 24,
            borderRadius: 12,
            background: "#08090e",
          }}
        />
      </div>
    </div>,
    size
  );
}
