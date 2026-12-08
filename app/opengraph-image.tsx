import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/lib/seo";

export const alt = `${SITE_NAME} — Senior Software Engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Link-preview card: name and role on the left, the avatar (cyan backdrop baked in) on the right.
export default async function OpengraphImage() {
  const avatar = await readFile(join(process.cwd(), "public/avatar.jpg"));
  const src = `data:image/jpeg;base64,${avatar.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#000", color: "#f4f5f8" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 64px", flex: 1 }}>
          <div style={{ fontSize: 30, color: "#3ddcf2", fontWeight: 600 }}>Senior Software Engineer · Pune, India</div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 112, fontWeight: 800, lineHeight: 0.92, marginTop: 20, letterSpacing: -4 }}>
            <span>MUSKAN</span>
            <span style={{ color: "#3ddcf2" }}>DAWAR</span>
          </div>
          <div style={{ fontSize: 30, marginTop: 28, color: "rgba(244,245,248,0.72)", maxWidth: 600 }}>
            Fast React &amp; Next.js products and LLM-powered features.
          </div>
        </div>
        <img src={src} width={504} height={630} alt="" style={{ objectFit: "cover" }} />
      </div>
    ),
    size,
  );
}
