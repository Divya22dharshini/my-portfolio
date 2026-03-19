import { useMemo } from "react";

type LampDustProps = {
  visible: boolean;
  className?: string;
};

const LampDust = ({ visible, className }: LampDustProps) => {
  const particles = useMemo(
    () =>
      Array.from({ length: 18 }).map((_, i) => {
        const band = i % 6;
        return {
          id: i,
          left: 20 + band * 12 + (i % 2 ? 4 : -3),
          top: 10 + (Math.floor(i / 6) * 26 + (i % 3) * 6),
          size: 1 + (i % 3) * 0.9,
          delay: i * 0.22,
          duration: 4.5 + (i % 5) * 0.7,
          drift: 10 + (i % 4) * 6,
          alpha: 0.22 + (i % 4) * 0.07,
        };
      }),
    [],
  );

  return (
    <div
      className={[
        "pointer-events-none transition-opacity duration-500",
        visible ? "opacity-100" : "opacity-0",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      aria-hidden="true"
    >
      <div className="relative w-full h-full">
        {particles.map((p) => (
          <span
            key={p.id}
            className="lamp-dust"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              opacity: p.alpha,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
              ["--drift" as any]: `${p.drift}px`,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default LampDust;

