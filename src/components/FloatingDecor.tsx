import { useMemo } from "react";
import { useIsMobile } from "@/hooks/use-mobile";

const SYMBOLS = [
  "∑", "π", "∫", "∆", "Σ", "√", "θ", "λ", "∞", "φ",
  "E=mc²", "H₂O", "01001", "F=ma", "a²+b²=c²", "CO₂", "πr²",
  "⚛", "🧬", "⚙", "🔬", "🚀", "🧪", "💻", "🧮",
];

type Item = { ch: string; top: number; delay: number; dur: number; size: number; color: string };

const COLORS = ["#00E5FF", "#B24BF3", "#00E676", "#FF9100", "#90CAF9"];

function build(seed: number): Item[] {
  const rand = (i: number) => {
    const x = Math.sin(seed * 9999 + i * 37.13) * 10000;
    return x - Math.floor(x);
  };
  return Array.from({ length: 22 }, (_, i) => ({
    ch: SYMBOLS[Math.floor(rand(i) * SYMBOLS.length)],
    top: rand(i + 1) * 100,
    delay: rand(i + 2) * 6,
    dur: 5 + rand(i + 3) * 6,
    size: 14 + Math.floor(rand(i + 4) * 22),
    color: COLORS[Math.floor(rand(i + 5) * COLORS.length)],
  }));
}

function Column({ side, seed }: { side: "left" | "right"; seed: number }) {
  const items = useMemo(() => build(seed), [seed]);
  return (
    <div
      className="pointer-events-none absolute top-0 bottom-0 z-0 w-[7rem] sm:w-[9rem] md:w-[11rem] overflow-hidden hidden md:block"
      style={{ [side]: 0 } as React.CSSProperties}
      aria-hidden
    >
      {items.map((it, i) => (
        <span
          key={i}
          className="floaty absolute font-mono font-semibold select-none"
          style={{
            top: `${it.top}%`,
            [side === "left" ? "left" : "right"]: `${10 + ((i * 13) % 70)}px`,
            fontSize: `${it.size}px`,
            color: it.color,
            animationDelay: `${it.delay}s`,
            animationDuration: `${it.dur}s`,
            textShadow: `0 0 12px ${it.color}`,
            opacity: 0.55,
          } as React.CSSProperties}
        >
          {it.ch}
        </span>
      ))}
    </div>
  );
}

export function FloatingDecor() {
  return (
    <>
      <Column side="left" seed={1} />
      <Column side="right" seed={2} />
    </>
  );
}

export function Starfield() {
  const isMobile = useIsMobile();
  const count = isMobile ? 25 : 80;
  const stars = useMemo(() => {
    const rand = (i: number) => {
      const x = Math.sin(i * 12.9898) * 43758.5453;
      return x - Math.floor(x);
    };
    return Array.from({ length: count }, (_, i) => ({
      left: rand(i + 1) * 100,
      delay: rand(i + 2) * 20,
      dur: 18 + rand(i + 3) * 22,
      size: 1 + rand(i + 4) * 2,
      opacity: 0.3 + rand(i + 5) * 0.6,
    }));
  }, [count]);
      delay: rand(i + 2) * 20,
      dur: 18 + rand(i + 3) * 22,
      size: 1 + rand(i + 4) * 2,
      opacity: 0.3 + rand(i + 5) * 0.6,
    }));
  }, []);
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      {stars.map((s, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-white"
          style={{
            left: `${s.left}%`,
            bottom: `-10px`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            opacity: s.opacity,
            animation: `drift ${s.dur}s linear ${s.delay}s infinite`,
            boxShadow: "0 0 6px rgba(255,255,255,0.8)",
          }}
        />
      ))}
    </div>
  );
}
