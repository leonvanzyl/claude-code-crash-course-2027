import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as loadSourceSerif } from "@remotion/google-fonts/SourceSerif4";

// Tokens mirror docs/DESIGN.md (section 2: Colour). Don't add new ones here.
export const colors = {
  coal: "#0A0A0A",
  char: "#1A1A1A",
  slate: "#151515",
  line: "rgba(255,255,255,.08)",
  bone: "#F4F1EC",
  ash: "#A29D96",
  ember: "#F47B20",
  ink: "#151515",
} as const;

export const display = loadPlayfair("normal", {
  weights: ["400", "500"],
  subsets: ["latin"],
}).fontFamily;

export const text = loadSourceSerif("normal", {
  weights: ["400", "600"],
  subsets: ["latin"],
}).fontFamily;

// Same feTurbulence noise the website uses on .textured surfaces.
export const noise =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .6 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

// Footage grade: keep the room dark so plates and drinks carry the frame.
export const grade = "brightness(.86) contrast(1.06) saturate(.95)";

// Motion: the site's rise easing, cubic-bezier(.2,.7,.2,1).
export const RISE = [0.2, 0.7, 0.2, 1] as const;
