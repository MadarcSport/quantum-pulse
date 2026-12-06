"use client";

import { usePathname } from "next/navigation";
import CanvaApp2 from "../canva/CanvaApp2";

const HIDDEN_CANVAS_PATHS = ["/privacy", "/terms", "/sign-in", "/sign-up", "/immersive"];

export function PersistentHeroCanvas() {
  const pathname = usePathname();
  const shouldHideCanvas = HIDDEN_CANVAS_PATHS.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );

  if (shouldHideCanvas) {
    return null;
  }

  return (
    <section
      aria-label="Interactive quantum navigation canvas"
      style={{
        background: "#030c21",
        padding: "32px 20px 0",
      }}
    >
      <div
        style={{
          margin: "0 auto",
          maxWidth: 1120,
          overflow: "hidden",
          borderRadius: 24,
          border: "1px solid rgba(148, 163, 184, 0.2)",
          boxShadow: "0 24px 80px rgba(2, 6, 23, 0.45)",
          background: "rgba(15, 23, 42, 0.78)",
        }}
      >
        <CanvaApp2
          style={{ width: "100%" }}
          canvasStyle={{
            width: "100%",
            minHeight: 240,
            height: "clamp(240px, 32vw, 360px)",
          }}
        />
      </div>
    </section>
  );
}
