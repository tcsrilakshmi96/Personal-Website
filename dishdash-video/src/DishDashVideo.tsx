import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { IntroScene } from "./scenes/IntroScene";
import { AppShowcase } from "./scenes/AppShowcase";
import { FeaturesScene } from "./scenes/FeaturesScene";
import { OutroScene } from "./scenes/OutroScene";

export const DishDashVideo: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#1a1a2e",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      {/* Lofi background music (Bonjour by Centz - Lo-Fi Library, free to use) */}
      <Audio src={staticFile("lofi-music.mp3")} volume={0.3} />

      {/* Scene 1: Intro - Logo & tagline (0-5s) */}
      <Sequence from={0} durationInFrames={150}>
        <IntroScene />
      </Sequence>

      {/* Scene 2: App showcase with phone mockup (5-14s) */}
      <Sequence from={150} durationInFrames={270}>
        <AppShowcase />
      </Sequence>

      {/* Scene 3: Feature highlights (14-21s) */}
      <Sequence from={420} durationInFrames={210}>
        <FeaturesScene />
      </Sequence>

      {/* Scene 4: Outro CTA (21-25s) */}
      <Sequence from={630} durationInFrames={120}>
        <OutroScene />
      </Sequence>
    </AbsoluteFill>
  );
};
