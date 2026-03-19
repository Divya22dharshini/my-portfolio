import { useMemo } from "react";

type CoffeeSteamProps = {
  className?: string;
};

const CoffeeSteam = ({ className }: CoffeeSteamProps) => {
  const wisps = useMemo(
    () =>
      Array.from({ length: 5 }).map((_, i) => ({
        id: i,
        left: 15 + i * 14 + (i % 2 ? 6 : -2),
        delay: i * 0.55,
        duration: 2.8 + (i % 3) * 0.5,
        scale: 0.9 + (i % 2) * 0.15,
      })),
    [],
  );

  return (
    <div className={className} aria-hidden="true">
      <div className="relative w-full h-full pointer-events-none">
        {wisps.map((w) => (
          <span
            key={w.id}
            className="steam-wisp"
            style={{
              left: `${w.left}%`,
              animationDelay: `${w.delay}s`,
              animationDuration: `${w.duration}s`,
              transform: `translateX(-50%) scale(${w.scale})`,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default CoffeeSteam;

