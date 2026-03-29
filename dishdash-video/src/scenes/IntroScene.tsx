import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  spring,
  useVideoConfig,
} from "remotion";

export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Floating particles animation
  const particles = Array.from({ length: 20 }, (_, i) => ({
    x: (i * 137.5) % 100,
    y: ((i * 73.3) % 100),
    size: 3 + (i % 5) * 2,
    delay: i * 3,
    speed: 0.3 + (i % 4) * 0.15,
  }));

  // Logo scale spring
  const logoScale = spring({
    frame: frame - 15,
    fps,
    config: { damping: 12, stiffness: 80 },
  });

  // Logo opacity
  const logoOpacity = interpolate(frame, [10, 30], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Tagline slide up
  const taglineY = spring({
    frame: frame - 50,
    fps,
    config: { damping: 15, stiffness: 60 },
  });
  const taglineOpacity = interpolate(frame, [45, 65], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Subtitle
  const subtitleOpacity = interpolate(frame, [75, 95], [0, 1], {
    extrapolateRight: "clamp",
  });
  const subtitleY = spring({
    frame: frame - 80,
    fps,
    config: { damping: 15, stiffness: 60 },
  });

  // Background gradient rotation
  const gradientAngle = interpolate(frame, [0, 150], [0, 30]);

  // Exit fade
  const exitOpacity = interpolate(frame, [120, 150], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(${135 + gradientAngle}deg, #1a1a2e 0%, #16213e 40%, #0f3460 100%)`,
        justifyContent: "center",
        alignItems: "center",
        opacity: exitOpacity,
      }}
    >
      {/* Floating particles */}
      {particles.map((p, i) => {
        const particleOpacity = interpolate(
          frame,
          [p.delay, p.delay + 20],
          [0, 0.3],
          { extrapolateRight: "clamp" }
        );
        const particleY =
          p.y - ((frame - p.delay) * p.speed) % 120;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${p.x}%`,
              top: `${particleY}%`,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              backgroundColor: "rgba(255,255,255,0.15)",
              opacity: particleOpacity,
            }}
          />
        );
      })}

      {/* Glow effect behind logo */}
      <div
        style={{
          position: "absolute",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(196,120,67,0.25) 0%, transparent 70%)",
          filter: "blur(40px)",
          opacity: logoOpacity,
          transform: `scale(${logoScale})`,
        }}
      />

      {/* Logo */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
          transform: `scale(${logoScale})`,
          opacity: logoOpacity,
        }}
      >
        {/* App icon */}
        <div
          style={{
            width: 120,
            height: 120,
            borderRadius: 28,
            background: "linear-gradient(135deg, #c47843 0%, #e8a87c 100%)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            boxShadow: "0 20px 60px rgba(196,120,67,0.4)",
          }}
        >
          <span style={{ fontSize: 60 }}>🍛</span>
        </div>

        {/* Brand name */}
        <div
          style={{
            fontSize: 90,
            fontWeight: 800,
            color: "#c47843",
            letterSpacing: -2,
            textShadow: "0 4px 30px rgba(196,120,67,0.3)",
          }}
        >
          DishDash
        </div>
      </div>

      {/* Tagline */}
      <div
        style={{
          position: "absolute",
          top: "62%",
          opacity: taglineOpacity,
          transform: `translateY(${interpolate(taglineY, [0, 1], [40, 0])}px)`,
        }}
      >
        <div
          style={{
            fontSize: 36,
            color: "rgba(255,255,255,0.9)",
            fontWeight: 500,
            textAlign: "center",
            letterSpacing: 1,
          }}
        >
          Swipe. Cook. Enjoy.
        </div>
      </div>

      {/* Subtitle */}
      <div
        style={{
          position: "absolute",
          top: "70%",
          opacity: subtitleOpacity,
          transform: `translateY(${interpolate(subtitleY, [0, 1], [30, 0])}px)`,
        }}
      >
        <div
          style={{
            fontSize: 22,
            color: "rgba(255,255,255,0.5)",
            fontWeight: 400,
            textAlign: "center",
            letterSpacing: 3,
            textTransform: "uppercase",
          }}
        >
          Your personal recipe discovery app
        </div>
      </div>
    </AbsoluteFill>
  );
};
