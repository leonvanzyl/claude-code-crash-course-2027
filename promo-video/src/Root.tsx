import { Composition, Folder } from "remotion";
import { OakPromo, PROMO_DURATION } from "./OakPromo";
import { EndCard } from "./scenes/EndCard";
import { TitleScene } from "./scenes/TitleScene";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="OakPromo"
        component={OakPromo}
        durationInFrames={PROMO_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Folder name="OakPromo-Scenes">
        <Composition
          id="Title"
          component={TitleScene}
          durationInFrames={75}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="EndCard"
          component={EndCard}
          durationInFrames={153}
          fps={30}
          width={1920}
          height={1080}
        />
      </Folder>
    </>
  );
};
