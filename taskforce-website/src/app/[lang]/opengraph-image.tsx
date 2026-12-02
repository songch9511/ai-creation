import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { socialImageAlt } from "@/lib/seo";
import { copy } from "@/lib/site";

// Link preview in the site's own look (2026-09-29, after slite.com): cream canvas, the headline with
// the drawn loop around "promised", and the hero scene below it, a meeting note with the Mac
// launcher over it and the same highlighter on the line and on the task.
// No "Real AI Manager" here: a preview is seen without the proof next to it (BRAND.md).
export const alt = socialImageAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const ink = "#1d1d1f";
const warmGray = "#67625b";
const appGray = "#636366";
const marker = "#fbe49a";
const windowShadow = "0 1px 3px rgba(40, 30, 15, 0.08), 0 28px 64px -28px rgba(40, 30, 15, 0.3)";
const floatShadow = "0 1px 2px rgba(40, 30, 15, 0.08), 0 20px 48px -12px rgba(40, 30, 15, 0.32)";

export default async function Image() {
  const font = (weight: number) =>
    readFile(join(process.cwd(), `node_modules/@fontsource/ibm-plex-sans-kr/files/ibm-plex-sans-kr-latin-${weight}-normal.woff`));
  const [regular, medium, semibold, notion] = await Promise.all([
    font(400), font(500), font(600),
    readFile(join(process.cwd(), "public/brand/sources/notion.svg")),
  ]);
  const notionIcon = `data:image/svg+xml;base64,${notion.toString("base64")}`;
  const [lead, word, end] = splitLastWord(copy.headline);

  const sourceIcon = (px: number) => (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: px, height: px, borderRadius: 5, border: "1px solid #e0e0e0", background: "#ffffff" }}>
      <img src={notionIcon} width={px} height={px} alt="" />
    </div>
  );
  const todoMark = <div style={{ width: 18, height: 18, borderRadius: 9, border: `1.5px solid ${appGray}` }} />;

  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", position: "relative", background: "#fcf9f4", color: ink, fontFamily: "IBM Plex Sans KR", overflow: "hidden" }}>
      {/* Logo and platforms */}
      <div style={{ position: "absolute", top: 44, left: 64, right: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <svg width="38" height="27" viewBox="0 0 72.025 51.025">
            <path fill={ink} d="M72.0125 0.0125H44.8125C27.1425 0.0125 12.8125 14.3425 12.8125 32.0125V36.7125H20.8125V32.0125C20.8125 18.7525 31.5525 8.0125 44.8125 8.0125H72.0125V0.0125Z" />
            <path fill={ink} d="M0.0125 51.0125H27.2125C44.8825 51.0125 59.2125 36.6825 59.2125 19.0125V14.3125H51.2125V19.0125C51.2125 32.2725 40.4725 43.0125 27.2125 43.0125H0.0125V51.0125Z" />
          </svg>
          <span style={{ fontSize: 28, fontWeight: 600, letterSpacing: -0.3 }}>Taskforce</span>
        </div>
        <span style={{ fontSize: 20, color: warmGray }}>{copy.platforms}</span>
      </div>

      {/* Headline with the drawn loop */}
      <div style={{ display: "flex", alignItems: "baseline", marginTop: 104, fontSize: 70, fontWeight: 500, lineHeight: 1.1, letterSpacing: -1.8 }}>
        <span>{lead}</span>
        <span style={{ display: "flex", position: "relative", marginLeft: 18 }}>
          <svg
            viewBox="0 0 300 100" preserveAspectRatio="none"
            style={{ position: "absolute", left: "-6%", top: "-8%", width: "106%", height: "122%", transform: "rotate(-2.5deg)" }}
          >
            <path
              d="M36 72C8 60 8 30 58 17C112 4 216 5 264 20C296 31 294 66 256 80C202 98 92 98 46 87C16 79 4 60 22 41C34 29 60 22 90 18"
              fill="none" stroke="#d4bb98" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"
            />
          </svg>
          <span>{word}</span>
        </span>
        <span>{end}</span>
      </div>
      <div style={{ display: "flex", marginTop: 18, fontSize: 25, lineHeight: 1.4, color: warmGray, letterSpacing: -0.2 }}>
        Finds what you committed to in meeting notes, Slack, and email.
      </div>

      {/* Meeting note */}
      <div style={{ position: "absolute", top: 318, left: 150, width: 640, height: 360, display: "flex", flexDirection: "column", borderRadius: 16, background: "#ffffff", boxShadow: windowShadow, overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, height: 42, padding: "0 16px", borderBottom: "1px solid #efedea", background: "#fbfaf8", fontSize: 14, color: appGray }}>
          <div style={{ display: "flex", gap: 7 }}>
            {[0, 1, 2].map((dot) => <div key={dot} style={{ width: 11, height: 11, borderRadius: 6, background: "#e3dfd9" }} />)}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {sourceIcon(18)}
            <span>Meeting notes</span>
            <span style={{ color: "#c7c7cc" }}>/</span>
            <span style={{ color: ink }}>Weekly sync</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", padding: "30px 48px", color: "#37352f" }}>
          <span style={{ fontSize: 30, fontWeight: 600, color: ink, letterSpacing: -0.6 }}>Weekly sync</span>
          <span style={{ marginTop: 6, fontSize: 15, color: appGray }}>Sep 22 · Alex, Jamie, You</span>
          <span style={{ marginTop: 22, fontSize: 17, fontWeight: 600, color: ink }}>Notes</span>
          {[
            <span key="pilot">Pilot results are in. Alex wants a proposal for phase two.</span>,
            <span key="you" style={{ display: "flex" }}>
              <span style={{ fontWeight: 600, marginRight: 6 }}>You:</span>
              <span style={{ background: marker, borderRadius: 3, padding: "0 3px" }}>I’ll send the proposal by Friday.</span>
            </span>,
            <span key="jamie" style={{ display: "flex" }}>
              <span style={{ fontWeight: 600, marginRight: 6 }}>Jamie:</span>
              <span>Can your legal team join the review?</span>
            </span>,
          ].map((line, index) => (
            <div key={line.key} style={{ display: "flex", alignItems: "center", marginTop: index === 0 ? 10 : 8, fontSize: 16 }}>
              <div style={{ width: 5, height: 5, marginRight: 12, borderRadius: 3, background: "#37352f" }} />
              {line}
            </div>
          ))}
        </div>
      </div>

      {/* Mac launcher over the note */}
      <div style={{ position: "absolute", top: 404, left: 628, width: 452, display: "flex", flexDirection: "column", padding: 8, borderRadius: 18, background: "#ffffff", boxShadow: floatShadow }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, height: 46, padding: "0 12px", borderBottom: "1px solid #ececee", color: "#6e6e73", fontSize: 18 }}>
          <svg width="18" height="18" viewBox="0 0 20 20">
            <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="#6e6e73" strokeWidth="1.8" />
            <path d="m12.5 12.5 4 4" stroke="#6e6e73" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <span>Search</span>
        </div>
        <span style={{ padding: "8px 12px 4px", fontSize: 12, fontWeight: 600, color: "#6e6e73" }}>To Do</span>
        <div style={{ display: "flex", flexDirection: "column", padding: "0 12px 12px", borderRadius: 10, background: "#edf1f7" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, height: 40 }}>
            {todoMark}
            <span style={{ flexGrow: 1, fontSize: 15 }}>Send the proposal to Alex</span>
            <span style={{ fontSize: 13, color: appGray }}>Fri</span>
          </div>
          <div style={{ display: "flex", gap: 12, paddingLeft: 30 }}>
            {sourceIcon(20)}
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <span style={{ fontSize: 15, background: marker, borderRadius: 3, padding: "0 3px" }}>“I’ll send the proposal by Friday.”</span>
              <span style={{ fontSize: 13, color: appGray }}>Sep 22 · Weekly sync</span>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, height: 40, padding: "0 12px" }}>
          {todoMark}
          <span style={{ flexGrow: 1, fontSize: 15 }}>Share feedback on the contract</span>
          <span style={{ fontSize: 13, color: appGray }}>Wed</span>
        </div>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "IBM Plex Sans KR", data: regular, style: "normal", weight: 400 },
        { name: "IBM Plex Sans KR", data: medium, style: "normal", weight: 500 },
        { name: "IBM Plex Sans KR", data: semibold, style: "normal", weight: 600 },
      ],
    },
  );
}

// "Never miss what you promised." -> ["Never miss what you", "promised", "."]
function splitLastWord(text: string): [string, string, string] {
  const [, lead, word, end] = text.match(/^(.*)\s(\S+?)(\W*)$/)!;
  return [lead, word, end];
}
