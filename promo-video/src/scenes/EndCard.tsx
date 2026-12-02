import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { ArrowIcon, SteakArt } from "../icons";
import { colors, display, noise, RISE, text } from "../theme";

const LINES = ["Steak, sushi", "and a cold pint", "by the fire."];

// Closing card: the website hero in miniature — textured char, the hero
// headline with its ember last line, the plate, hours and the booking button.
export const EndCard: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill name="End card" style={{ backgroundColor: colors.char }}>
      <AbsoluteFill style={{ backgroundImage: noise, opacity: 0.07 }} />

      <Interactive.Div
        name="Wordmark"
        style={{
          position: "absolute",
          left: 160,
          top: 100,
          fontFamily: display,
          fontSize: 52,
          color: colors.bone,
        }}
      >
        Oak &amp; Barrel
      </Interactive.Div>

      {/* Plate with the site's steak illustration: rotates -8° → 0° and fades in over 900ms */}
      <Interactive.Div
        name="Plate"
        style={{
          position: "absolute",
          right: 120,
          top: 240,
          width: 600,
          height: 600,
          borderRadius: "50%",
          background:
            "radial-gradient(circle at 36% 28%, #2c2c2c 0%, #191919 42%, #0c0c0c 100%)",
          boxShadow:
            "0 88px 160px -52px #000, 0 0 0 2px rgba(255,255,255,.04), inset 0 2px 0 rgba(255,255,255,.1), inset 0 -40px 80px rgba(0,0,0,.6)",
          opacity: interpolate(frame, [6, 33], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(...RISE),
          }),
          rotate: interpolate(frame, [6, 33], ["-8deg", "0deg"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(...RISE),
          }),
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: "14%",
            borderRadius: "50%",
            background: "radial-gradient(circle at 42% 36%, #1e1e1e, #111 72%)",
            boxShadow:
              "inset 0 20px 48px rgba(0,0,0,.65), 0 2px 0 rgba(255,255,255,.06)",
          }}
        />
        <SteakArt
          style={{
            position: "absolute",
            left: "15%",
            top: "21%",
            width: "70%",
            height: "58%",
            filter: "drop-shadow(0 32px 36px rgba(0,0,0,.6))",
          }}
        />
      </Interactive.Div>

      <div
        style={{
          position: "absolute",
          left: 160,
          top: 220,
          fontFamily: display,
          fontSize: 150,
          fontWeight: 400,
          lineHeight: 1.04,
          letterSpacing: "-0.01em",
        }}
      >
        {LINES.map((line, i) => (
          <Interactive.Div
            key={line}
            name={`Headline line ${i + 1}`}
            style={{
              color: i === LINES.length - 1 ? colors.ember : colors.bone,
              // Lines rise and fade in, staggered ~80ms (DESIGN.md › Motion)
              opacity: interpolate(frame, [4 + i * 3, 26 + i * 3], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(...RISE),
              }),
              translate: interpolate(
                frame,
                [4 + i * 3, 26 + i * 3],
                ["0px 48px", "0px 0px"],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.bezier(...RISE),
                },
              ),
            }}
          >
            {line}
          </Interactive.Div>
        ))}
      </div>

      <Interactive.Div
        name="Hours and address"
        style={{
          position: "absolute",
          left: 160,
          top: 890,
          fontFamily: text,
          fontSize: 38,
          lineHeight: 1.4,
          color: colors.ash,
          opacity: interpolate(frame, [36, 58], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(...RISE),
          }),
        }}
      >
        Open Tuesday to Sunday, 12:00–22:00 · 1 Barrel Lane, Riverside
      </Interactive.Div>

      {/* Primary button: ember pill, ink label, coal circle with a white arrow */}
      <Interactive.Div
        name="Book a table button"
        style={{
          position: "absolute",
          left: 160,
          top: 740,
          display: "flex",
          alignItems: "center",
          gap: 28,
          height: 112,
          padding: "12px 12px 12px 48px",
          borderRadius: 999,
          backgroundColor: colors.ember,
          color: colors.ink,
          fontFamily: text,
          fontWeight: 600,
          fontSize: 40,
          opacity: interpolate(frame, [32, 54], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(...RISE),
          }),
          translate: interpolate(frame, [32, 54], ["0px 40px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(...RISE),
          }),
        }}
      >
        Book a table
        <div
          style={{
            width: 88,
            height: 88,
            borderRadius: "50%",
            backgroundColor: colors.coal,
            color: colors.bone,
            display: "grid",
            placeItems: "center",
          }}
        >
          <ArrowIcon size={40} />
        </div>
      </Interactive.Div>
    </AbsoluteFill>
  );
};
