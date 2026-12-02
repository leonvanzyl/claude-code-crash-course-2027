import { Video } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { colors, display, grade, RISE, text } from "../theme";

// Opening: the fire, then the name.
export const TitleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  return (
    <AbsoluteFill name="Title scene" style={{ backgroundColor: colors.coal }}>
      <Video
        name="Fire"
        src={staticFile("broll/22834.mp4")}
        trimBefore={4 * fps}
        muted
        objectFit="cover"
        style={{
          width: "100%",
          height: "100%",
          filter: `${grade} brightness(.8)`,
          scale: interpolate(frame, [0, durationInFrames], [1.45, 1.52], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: "21% 0px",
        }}
      />
      <AbsoluteFill
        style={{
          padding: "0 160px",
          justifyContent: "center",
          fontFamily: display,
          color: colors.bone,
        }}
      >
        <Interactive.Div
          name="Wordmark"
          style={{
            fontSize: 176,
            fontWeight: 400,
            lineHeight: 1.02,
            letterSpacing: "-0.01em",
            opacity: interpolate(frame, [8, 30], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(...RISE),
            }),
            translate: interpolate(frame, [8, 30], ["0px 40px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(...RISE),
            }),
          }}
        >
          Oak &amp; Barrel
        </Interactive.Div>
        <Interactive.Div
          name="Tagline"
          style={{
            marginTop: 28,
            maxWidth: 900,
            fontFamily: text,
            fontSize: 46,
            lineHeight: 1.4,
            color: colors.bone,
            opacity: interpolate(frame, [18, 40], [0, 0.82], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(...RISE),
            }),
            translate: interpolate(frame, [18, 40], ["0px 40px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(...RISE),
            }),
          }}
        >
          A family kitchen and taproom on Barrel Lane, Riverside.
        </Interactive.Div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
