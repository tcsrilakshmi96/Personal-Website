import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  spring,
  useVideoConfig,
} from "remotion";

const FeatureCard: React.FC<{
  icon: string;
  title: string;
  description: string;
  delay: number;
  frame: number;
  fps: number;
  index: number;
}> = ({ icon, title, description, delay, frame, fps, index }) => {
  const cardScale = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, stiffness: 80 },
  });

  const cardOpacity = interpolate(frame, [delay, delay + 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtle float
  const floatY = Math.sin((frame - delay) * 0.05 + index) * 4;

  return (
    <div
      style={{
        width: 340,
        padding: "40px 32px",
        borderRadius: 24,
        backgroundColor: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.08)",
        backdropFilter: "blur(20px)",
        opacity: cardOpacity,
        transform: `scale(${cardScale}) translateY(${floatY}px)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: 16,
      }}
    >
      {/* Icon */}
      <div
        style={{
          width: 72,
          height: 72,
          borderRadius: 20,
          background: "linear-gradient(135deg, #c47843 0%, #e8a87c 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 36,
          boxShadow: "0 8px 30px rgba(196,120,67,0.3)",
        }}
      >
        {icon}
      </div>

      {/* Title */}
      <div
        style={{
          fontSize: 24,
          fontWeight: 700,
          color: "white",
        }}
      >
        {title}
      </div>

      {/* Description */}
      <div
        style={{
          fontSize: 15,
          color: "rgba(255,255,255,0.5)",
          lineHeight: 1.6,
        }}
      >
        {description}
      </div>
    </div>
  );
};

export const FeaturesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const features = [
    {
      icon: "🔀",
      title: "Swipe Discovery",
      description:
        "Discover new recipes with a fun, intuitive swipe interface inspired by your favorites",
    },
    {
      icon: "📊",
      title: "Nutrition Tracking",
      description:
        "See calories, protein, and carbs at a glance for every recipe you discover",
    },
    {
      icon: "📅",
      title: "Meal Planning",
      description:
        "Plan your weekly meals with one tap. Breakfast, lunch, and dinner sorted",
    },
    {
      icon: "🥘",
      title: "500+ Recipes",
      description:
        "Curated collection of authentic Indian recipes from every region and cuisine",
    },
  ];

  // Section title
  const titleOpacity = interpolate(frame, [5, 25], [0, 1], {
    extrapolateRight: "clamp",
  });
  const titleY = spring({
    frame: frame - 5,
    fps,
    config: { damping: 15, stiffness: 60 },
  });

  // Exit
  const exitOpacity = interpolate(frame, [180, 210], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(160deg, #0f3460 0%, #16213e 50%, #1a1a2e 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "60px 80px",
        opacity: exitOpacity,
      }}
    >
      {/* Section title */}
      <div
        style={{
          opacity: titleOpacity,
          transform: `translateY(${interpolate(titleY, [0, 1], [40, 0])}px)`,
          marginBottom: 60,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 14,
            color: "#c47843",
            fontWeight: 600,
            letterSpacing: 4,
            textTransform: "uppercase",
            marginBottom: 12,
          }}
        >
          Why DishDash?
        </div>
        <div
          style={{
            fontSize: 48,
            fontWeight: 800,
            color: "white",
            lineHeight: 1.2,
          }}
        >
          Everything you need to
          <br />
          <span style={{ color: "#e8a87c" }}>cook with joy</span>
        </div>
      </div>

      {/* Feature cards */}
      <div
        style={{
          display: "flex",
          gap: 24,
          justifyContent: "center",
        }}
      >
        {features.map((feature, i) => (
          <FeatureCard
            key={feature.title}
            {...feature}
            delay={30 + i * 20}
            frame={frame}
            fps={fps}
            index={i}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};
