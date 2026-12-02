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

export type BrollSceneProps = {
  src: string;
  trimBeforeSeconds: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  objectPosition?: string;
};

// A full-bleed B-roll shot with the site's floating panel as its caption.
export const BrollScene: React.FC<BrollSceneProps> = ({
  src,
  trimBeforeSeconds,
  title,
  description,
  icon,
  objectPosition = "50% 50%",
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  return (
    <AbsoluteFill name="B-roll scene" style={{ backgroundColor: colors.coal }}>
      <Video
        name="Footage"
        src={staticFile(src)}
        trimBefore={Math.round(trimBeforeSeconds * fps)}
        muted
        objectFit="cover"
        style={{
          width: "100%",
          height: "100%",
          objectPosition,
          filter: grade,
          scale: interpolate(frame, [0, durationInFrames], [1, 1.08], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />
      {/* Floating panel (DESIGN.md › Components), scaled for a 1920px frame */}
      <Interactive.Div
        name="Caption panel"
        style={{
          position: "absolute",
          left: 120,
          bottom: 110,
          display: "flex",
          gap: 32,
          alignItems: "flex-start",
          maxWidth: 1180,
          padding: "40px 52px 44px 44px",
          borderRadius: 32,
          backgroundColor: "rgba(21,21,21,.88)",
          backdropFilter: "blur(18px)",
          border: `2px solid ${colors.line}`,
          color: colors.bone,
          opacity: interpolate(frame, [10, 32], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(...RISE),
          }),
          translate: interpolate(frame, [10, 32], ["0px 40px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(...RISE),
          }),
        }}
      >
        <div style={{ marginTop: 14, flex: "none" }}>{icon}</div>
        <div>
          <div
            style={{
              fontFamily: display,
              fontSize: 84,
              fontWeight: 400,
              lineHeight: 1.08,
              letterSpacing: "-0.01em",
            }}
          >
            {title}
          </div>
          <div
            style={{
              marginTop: 14,
              fontFamily: text,
              fontSize: 44,
              lineHeight: 1.35,
              color: colors.ash,
            }}
          >
            {description}
          </div>
        </div>
      </Interactive.Div>
    </AbsoluteFill>
  );
};
