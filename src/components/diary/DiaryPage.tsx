import { ReactNode } from "react";
import vintagePaper from "@/assets/vintage-paper.png";

interface DiaryPageProps {
  children: ReactNode;
  side: "left" | "right";
}

const DiaryPage = ({ children, side }: DiaryPageProps) => {
  return (
    <div
      className={`w-full h-full relative overflow-hidden ${
        side === "left" ? "rounded-l-lg" : "rounded-r-lg"
      }`}
      style={{
        border: '3px solid hsl(25,30%,25%)',
        borderLeft: side === "right" ? 'none' : undefined,
        borderRight: side === "left" ? 'none' : undefined,
      }}
    >
      {/* Vintage paper background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${vintagePaper})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Warm overlay for cohesion */}
      <div className="absolute inset-0 opacity-20" style={{
        background: 'radial-gradient(ellipse at center, transparent 30%, hsl(30,50%,25%) 100%)',
      }} />

      {/* Faint ruled lines for notebook feel */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.06]"
        style={{
          backgroundImage: 'repeating-linear-gradient(transparent, transparent 30px, hsl(25,40%,30%) 30px, hsl(25,40%,30%) 31px)',
          backgroundPosition: '0 55px',
        }}
      />

      {/* Red margin line */}
      {side === "left" && (
        <div className="absolute top-0 right-8 w-[2px] h-full pointer-events-none"
          style={{ background: 'hsl(0,40%,55%)', opacity: 0.2 }}
        />
      )}
      {side === "right" && (
        <div className="absolute top-0 left-8 w-[2px] h-full pointer-events-none"
          style={{ background: 'hsl(0,40%,55%)', opacity: 0.2 }}
        />
      )}

      {/* Content */}
      <div className="relative z-10 p-5 md:p-7 h-full overflow-y-auto">{children}</div>
    </div>
  );
};

export default DiaryPage;
