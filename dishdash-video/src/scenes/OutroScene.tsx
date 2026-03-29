import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  spring,
  useVideoConfig,
} from "remotion";

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Background pulse
  const pulse = Math.sin(frame * 0.08) * 0.5 + 0.5;

  // Main CTA
  const ctaScale = spring({
    frame: frame - 10,
    fps,
    config: { damping: 10, stiffness: 60 },
  });
  const ctaOpacity = interpolate(frame, [5, 25], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Logo
  const logoOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });
  const logoScale = spring({
    frame: frame - 5,
    fps,
    config: { damping: 12, stiffness: 80 },
  });

  // URL text
  const urlOpacity = interpolate(frame, [35, 50], [0, 1], {
    extrapolateRight: "clamp",
  });
  const urlY = spring({
    frame: frame - 35,
    fps,
    config: { damping: 15, stiffness: 60 },
  });

  // Tagline
  const taglineOpacity = interpolate(frame, [50, 65], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, #1a1a2e 0%, #16213e 40%, #0f3460 100%)`,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Animated gradient orb */}
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(196,120,67,${0.12 + pulse * 0.08}) 0%, transparent 70%)`,
          filter: "blur(80px)",
        }}
      />

      {/* Content */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
        }}
      >
        {/* Logo */}
        <div
          style={{
            opacity: logoOpacity,
            transform: `scale(${logoScale})`,
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: 20,
              background: "linear-gradient(135deg, #c47843 0%, #e8a87c 100%)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontSize: 42,
              boxShadow: "0 15px 50px rgba(196,120,67,0.4)",
            }}
          >
            🍛
          </div>
          <span
            style={{
              fontSize: 64,
              fontWeight: 800,
              color: "#c47843",
              letterSpacing: -1,
            }}
          >
            DishDash
          </span>
        </div>

        {/* CTA */}
        <div
          style={{
            opacity: ctaOpacity,
            transform: `scale(${ctaScale})`,
          }}
        >
          <div
            style={{
              fontSize: 44,
              fontWeight: 700,
              color: "white",
              textAlign: "center",
              lineHeight: 1.3,
            }}
          >
            Start your culinary journey
            <br />
            <span style={{ color: "#e8a87c" }}>today</span>
          </div>
        </div>

        {/* URL / CTA button */}
        <div
          style={{
            opacity: urlOpacity,
            transform: `translateY(${interpolate(urlY, [0, 1], [20, 0])}px)`,
            marginTop: 16,
          }}
        >
          <div
            style={{
              padding: "16px 48px",
              borderRadius: 40,
              background: "linear-gradient(135deg, #c47843 0%, #e8a87c 100%)",
              fontSize: 20,
              fontWeight: 700,
              color: "white",
              boxShadow: "0 10px 40px rgba(196,120,67,0.4)",
              letterSpacing: 1,
            }}
          >
            Try DishDash Free
          </div>
        </div>

        {/* Tagline */}
        <div
          style={{
            opacity: taglineOpacity,
            marginTop: 8,
          }}
        >
          <div
            style={{
              fontSize: 16,
              color: "rgba(255,255,255,0.4)",
              letterSpacing: 3,
              textTransform: "uppercase",
            }}
          >
            dishdash-seven.vercel.app
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
