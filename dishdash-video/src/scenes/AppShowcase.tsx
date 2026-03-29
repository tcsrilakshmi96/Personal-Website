import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  spring,
  useVideoConfig,
} from "remotion";

const PhoneMockup: React.FC<{ frame: number; fps: number }> = ({
  frame,
  fps,
}) => {
  // Card swipe animation (happens around frame 120-150 within this scene)
  const swipeProgress = interpolate(frame, [120, 150], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cardRotation = interpolate(swipeProgress, [0, 1], [0, -15]);
  const cardX = interpolate(swipeProgress, [0, 1], [0, -300]);
  const cardOpacity = interpolate(swipeProgress, [0, 0.8, 1], [1, 1, 0]);

  // Second card appears
  const card2Opacity = interpolate(frame, [145, 165], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const card2Scale = spring({
    frame: frame - 145,
    fps,
    config: { damping: 12, stiffness: 80 },
  });

  // Tap animation on checkmark
  const tapScale = interpolate(
    frame,
    [100, 105, 110, 115],
    [1, 0.85, 1.1, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        width: 340,
        height: 700,
        borderRadius: 40,
        backgroundColor: "#faf5f0",
        boxShadow: "0 30px 80px rgba(0,0,0,0.5), 0 0 0 3px rgba(255,255,255,0.1)",
        overflow: "hidden",
        position: "relative",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Status bar */}
      <div
        style={{
          height: 44,
          backgroundColor: "#faf5f0",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 20px",
        }}
      >
        <div
          style={{
            width: 80,
            height: 24,
            borderRadius: 12,
            backgroundColor: "#1a1a2e",
          }}
        />
      </div>

      {/* Header */}
      <div
        style={{
          padding: "8px 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span
          style={{
            fontSize: 26,
            fontWeight: 800,
            color: "#c47843",
            fontStyle: "italic",
          }}
        >
          DishDash
        </span>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <div
            style={{
              padding: "4px 12px",
              borderRadius: 16,
              border: "1.5px solid #c47843",
              fontSize: 11,
              color: "#c47843",
              fontWeight: 600,
            }}
          >
            Today's Plan
          </div>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 14,
              backgroundColor: "#f0d5c0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 14,
            }}
          >
            👤
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div
        style={{
          display: "flex",
          padding: "6px 20px",
          gap: 8,
        }}
      >
        <div
          style={{
            padding: "6px 16px",
            fontSize: 13,
            color: "#666",
            fontWeight: 500,
          }}
        >
          🍳 Breakfast
        </div>
        <div
          style={{
            padding: "6px 16px",
            fontSize: 13,
            color: "#333",
            fontWeight: 600,
            backgroundColor: "white",
            borderRadius: 20,
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
          }}
        >
          🍽 Lunch & Dinner
        </div>
      </div>

      {/* Food card - first */}
      <div
        style={{
          margin: "10px 16px",
          borderRadius: 16,
          overflow: "hidden",
          backgroundColor: "white",
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          flex: 1,
          position: "relative",
          transform: `translateX(${cardX}px) rotate(${cardRotation}deg)`,
          opacity: cardOpacity,
        }}
      >
        {/* Food image placeholder */}
        <div
          style={{
            height: 200,
            background:
              "linear-gradient(135deg, #d4956b 0%, #a0724e 50%, #8B6914 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
        >
          <span style={{ fontSize: 80, filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.3))" }}>🍛</span>
          <div
            style={{
              position: "absolute",
              bottom: 10,
              left: 10,
              display: "flex",
              gap: 6,
            }}
          >
            <span
              style={{
                fontSize: 10,
                backgroundColor: "rgba(255,255,255,0.9)",
                padding: "3px 8px",
                borderRadius: 10,
                fontWeight: 600,
              }}
            >
              ⏱ 40 MIN
            </span>
            <span
              style={{
                fontSize: 10,
                backgroundColor: "rgba(255,255,255,0.9)",
                padding: "3px 8px",
                borderRadius: 10,
                fontWeight: 600,
              }}
            >
              PUNJABI
            </span>
          </div>
        </div>

        <div style={{ padding: "12px 16px" }}>
          <div style={{ fontSize: 18, fontWeight: 700, color: "#1a1a2e" }}>
            Kadhai Paneer with Roti
          </div>
          <div
            style={{
              fontSize: 12,
              color: "#888",
              marginTop: 4,
              lineHeight: 1.4,
            }}
          >
            Paneer and peppers tossed in a smoky, coarsely ground kadhai masala...
          </div>

          {/* Nutrition row */}
          <div
            style={{
              display: "flex",
              gap: 8,
              marginTop: 12,
            }}
          >
            {[
              { label: "CALORIES", value: "390" },
              { label: "PROTEIN", value: "17g" },
              { label: "CARBS", value: "20g" },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  flex: 1,
                  padding: "8px 6px",
                  borderRadius: 10,
                  border: "1.5px solid #f0d5c0",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontSize: 8,
                    color: "#999",
                    letterSpacing: 1,
                    fontWeight: 600,
                  }}
                >
                  {item.label}
                </div>
                <div
                  style={{ fontSize: 16, fontWeight: 700, color: "#1a1a2e" }}
                >
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Second card (underneath, appears after swipe) */}
      {frame > 140 && (
        <div
          style={{
            position: "absolute",
            top: 130,
            left: 16,
            right: 16,
            borderRadius: 16,
            overflow: "hidden",
            backgroundColor: "white",
            boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
            height: 360,
            opacity: card2Opacity,
            transform: `scale(${card2Scale})`,
          }}
        >
          <div
            style={{
              height: 200,
              background:
                "linear-gradient(135deg, #2d5016 0%, #4a7c28 50%, #6b9b37 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
            }}
          >
            <span style={{ fontSize: 80, filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.3))" }}>🥗</span>
            <div
              style={{
                position: "absolute",
                bottom: 10,
                left: 10,
                display: "flex",
                gap: 6,
              }}
            >
              <span
                style={{
                  fontSize: 10,
                  backgroundColor: "rgba(255,255,255,0.9)",
                  padding: "3px 8px",
                  borderRadius: 10,
                  fontWeight: 600,
                }}
              >
                ⏱ 25 MIN
              </span>
              <span
                style={{
                  fontSize: 10,
                  backgroundColor: "rgba(255,255,255,0.9)",
                  padding: "3px 8px",
                  borderRadius: 10,
                  fontWeight: 600,
                }}
              >
                SOUTH INDIAN
              </span>
            </div>
          </div>
          <div style={{ padding: "12px 16px" }}>
            <div style={{ fontSize: 18, fontWeight: 700, color: "#1a1a2e" }}>
              Quinoa Pongal Bowl
            </div>
            <div
              style={{
                fontSize: 12,
                color: "#888",
                marginTop: 4,
                lineHeight: 1.4,
              }}
            >
              A healthy twist on classic pongal with quinoa, lentils, and fresh
              curry leaves...
            </div>
          </div>
        </div>
      )}

      {/* Action buttons */}
      <div
        style={{
          padding: "10px 30px 6px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              border: "2px solid #ddd",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 20,
            }}
          >
            ↑
          </div>
          <div
            style={{
              fontSize: 9,
              color: "#999",
              marginTop: 4,
              fontWeight: 600,
            }}
          >
            SKIP
          </div>
        </div>

        {/* Progress bar */}
        <div
          style={{
            width: 80,
            height: 4,
            backgroundColor: "#eee",
            borderRadius: 2,
          }}
        >
          <div
            style={{
              width: "40%",
              height: "100%",
              backgroundColor: "#c47843",
              borderRadius: 2,
            }}
          />
        </div>

        <div style={{ textAlign: "center" }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              backgroundColor: "#c47843",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              color: "white",
              transform: `scale(${tapScale})`,
              boxShadow: "0 4px 15px rgba(196,120,67,0.4)",
            }}
          >
            ✓
          </div>
          <div
            style={{
              fontSize: 9,
              color: "#c47843",
              marginTop: 4,
              fontWeight: 600,
            }}
          >
            SELECT
          </div>
        </div>
      </div>

      {/* Bottom nav */}
      <div
        style={{
          padding: "8px 16px 16px",
          display: "flex",
          justifyContent: "space-around",
          borderTop: "1px solid #f0e8e0",
        }}
      >
        {[
          { icon: "🍴", label: "Discover", active: true },
          { icon: "📋", label: "Pantry", active: false },
          { icon: "📸", label: "Log", active: false },
          { icon: "💬", label: "Feedback", active: false },
        ].map((item) => (
          <div
            key={item.label}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 2,
            }}
          >
            <span style={{ fontSize: 18 }}>{item.icon}</span>
            <span
              style={{
                fontSize: 9,
                color: item.active ? "#c47843" : "#999",
                fontWeight: item.active ? 700 : 400,
              }}
            >
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const AppShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phone slides in from bottom
  const phoneY = spring({
    frame: frame - 5,
    fps,
    config: { damping: 14, stiffness: 50 },
  });
  const phoneTranslateY = interpolate(phoneY, [0, 1], [600, 0]);

  // Phone subtle float
  const floatY = Math.sin(frame * 0.04) * 8;

  // Left text animations
  const titleOpacity = interpolate(frame, [30, 50], [0, 1], {
    extrapolateRight: "clamp",
  });
  const titleX = spring({
    frame: frame - 30,
    fps,
    config: { damping: 15, stiffness: 60 },
  });

  const desc1Opacity = interpolate(frame, [55, 75], [0, 1], {
    extrapolateRight: "clamp",
  });
  const desc1X = spring({
    frame: frame - 55,
    fps,
    config: { damping: 15, stiffness: 60 },
  });

  const desc2Opacity = interpolate(frame, [75, 95], [0, 1], {
    extrapolateRight: "clamp",
  });
  const desc2X = spring({
    frame: frame - 75,
    fps,
    config: { damping: 15, stiffness: 60 },
  });

  // "Swipe right" annotation
  const swipeAnnotationOpacity = interpolate(
    frame,
    [100, 115, 155, 170],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Exit
  const exitOpacity = interpolate(frame, [240, 270], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(150deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 100,
        padding: "0 120px",
        opacity: exitOpacity,
      }}
    >
      {/* Left side - text */}
      <div style={{ flex: 1, maxWidth: 600 }}>
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateX(${interpolate(titleX, [0, 1], [-60, 0])}px)`,
          }}
        >
          <div
            style={{
              fontSize: 14,
              color: "#c47843",
              fontWeight: 600,
              letterSpacing: 4,
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            Discover Recipes
          </div>
          <div
            style={{
              fontSize: 52,
              fontWeight: 800,
              color: "white",
              lineHeight: 1.15,
              marginBottom: 24,
            }}
          >
            Swipe through
            <br />
            <span style={{ color: "#e8a87c" }}>delicious meals</span>
            <br />
            tailored to you
          </div>
        </div>

        <div
          style={{
            opacity: desc1Opacity,
            transform: `translateX(${interpolate(desc1X, [0, 1], [-40, 0])}px)`,
          }}
        >
          <div
            style={{
              fontSize: 20,
              color: "rgba(255,255,255,0.6)",
              lineHeight: 1.6,
              marginBottom: 30,
            }}
          >
            Browse curated Indian recipes with a simple swipe. Track nutrition,
            plan your meals, and cook with confidence.
          </div>
        </div>

        <div
          style={{
            opacity: desc2Opacity,
            transform: `translateX(${interpolate(desc2X, [0, 1], [-40, 0])}px)`,
            display: "flex",
            gap: 16,
          }}
        >
          {["500+ Recipes", "Meal Planning", "Nutrition Tracking"].map(
            (tag) => (
              <div
                key={tag}
                style={{
                  padding: "10px 20px",
                  borderRadius: 25,
                  border: "1.5px solid rgba(196,120,67,0.4)",
                  color: "#e8a87c",
                  fontSize: 14,
                  fontWeight: 600,
                }}
              >
                {tag}
              </div>
            )
          )}
        </div>
      </div>

      {/* Right side - phone mockup */}
      <div
        style={{
          transform: `translateY(${phoneTranslateY + floatY}px)`,
          position: "relative",
        }}
      >
        <PhoneMockup frame={frame} fps={fps} />

        {/* Swipe annotation */}
        <div
          style={{
            position: "absolute",
            top: "40%",
            right: -160,
            opacity: swipeAnnotationOpacity,
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div
            style={{
              fontSize: 16,
              color: "rgba(255,255,255,0.7)",
              fontWeight: 500,
            }}
          >
            Swipe to discover →
          </div>
        </div>

        {/* Glow behind phone */}
        <div
          style={{
            position: "absolute",
            width: 500,
            height: 500,
            top: "20%",
            left: "-30%",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(196,120,67,0.15) 0%, transparent 70%)",
            filter: "blur(60px)",
            zIndex: -1,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
