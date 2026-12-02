import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { FlameIcon, PintIcon, SushiIcon } from "./icons";
import { BrollScene } from "./scenes/BrollScene";
import { EndCard } from "./scenes/EndCard";
import { TitleScene } from "./scenes/TitleScene";

// 75 + 90 + 90 + 90 + 153 - 4 × 12 (fades) = 450 frames = 15 s at 30 fps
export const PROMO_DURATION = 450;

export const OakPromo: React.FC = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence name="Title" durationInFrames={75}>
      <TitleScene />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: 12 })}
    />
    <TransitionSeries.Sequence name="The grill" durationInFrames={90}>
      <BrollScene
        src="broll/45718.mp4"
        trimBeforeSeconds={0.4}
        icon={<FlameIcon size={64} />}
        title="Steaks from the grill"
        description="From a 10 oz sirloin to a 32 oz tomahawk"
      />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: 12 })}
    />
    <TransitionSeries.Sequence name="The sushi bar" durationInFrames={90}>
      <BrollScene
        src="broll/45915.mp4"
        trimBeforeSeconds={0.4}
        icon={<SushiIcon size={64} />}
        title="Sushi rolled to order"
        description="Rolls, nigiri and sashimi, with vegan rolls too"
      />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: 12 })}
    />
    <TransitionSeries.Sequence name="The taps" durationInFrames={90}>
      <BrollScene
        src="broll/8710.mp4"
        trimBeforeSeconds={2}
        icon={<PintIcon size={64} />}
        title="Six beers of our own"
        description="From Harbour Pilsner to Barrel Porter"
      />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      presentation={fade()}
      timing={linearTiming({ durationInFrames: 12 })}
    />
    <TransitionSeries.Sequence name="End card" durationInFrames={153}>
      <EndCard />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);
