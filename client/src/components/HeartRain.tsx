import { useEffect, useRef } from "react";

interface HeartRainProps {
  emoji?: string;
  style?: "hearts" | "petals" | "stars" | "mixed";
  speed?: "slow" | "medium" | "fast";
  density?: "low" | "medium" | "high";
  color?: string;
}

const EMOJIS = {
  hearts: ["❤️", "💕", "💖", "💗", "💓", "🌹"],
  petals: ["🌸", "🌺", "🌼", "🌷", "💐", "🌹"],
  stars: ["⭐", "✨", "💫", "🌟", "⚡", "🔮"],
  mixed: ["❤️", "🌸", "✨", "💕", "🌺", "💫"],
};

const DENSITY_COUNT = { low: 8, medium: 15, high: 25 };
const SPEED_DURATION = { slow: [8, 14], medium: [5, 10], fast: [3, 6] };

export default function HeartRain({
  emoji,
  style = "hearts",
  speed = "medium",
  density = "medium",
}: HeartRainProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const count = DENSITY_COUNT[density];
    const [minDur, maxDur] = SPEED_DURATION[speed];
    const emojis = emoji ? [emoji] : EMOJIS[style];

    const particles: HTMLDivElement[] = [];

    const createParticle = () => {
      const el = document.createElement("div");
      el.style.cssText = `
        position: absolute;
        top: -60px;
        left: ${Math.random() * 100}%;
        font-size: ${Math.random() * 20 + 14}px;
        opacity: ${Math.random() * 0.6 + 0.4};
        pointer-events: none;
        user-select: none;
        z-index: 1;
        animation: heartFall ${Math.random() * (maxDur - minDur) + minDur}s linear ${Math.random() * 5}s infinite;
      `;
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      container.appendChild(el);
      particles.push(el);
    };

    for (let i = 0; i < count; i++) {
      createParticle();
    }

    return () => {
      particles.forEach((p) => p.remove());
    };
  }, [emoji, style, speed, density]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 overflow-hidden pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
