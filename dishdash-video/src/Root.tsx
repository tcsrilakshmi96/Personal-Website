import { Composition } from "remotion";
import { DishDashVideo } from "./DishDashVideo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="DishDashVideo"
        component={DishDashVideo}
        durationInFrames={750}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
