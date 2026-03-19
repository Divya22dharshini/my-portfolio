interface PlantProps {
  side: "left" | "right";
}

const Plant = ({ side }: PlantProps) => {
  if (side === "left") {
    return (
      <div className="absolute bottom-[40%] left-[1%] w-[10%]">
        <svg viewBox="0 0 80 120" className="w-full h-auto">
          {/* Pot */}
          <path d="M25 85 L20 115 L60 115 L55 85 Z" fill="hsl(16, 50%, 40%)" />
          <ellipse cx="40" cy="85" rx="17" ry="4" fill="hsl(16, 45%, 45%)" />
          <path d="M22 110 L20 115 L60 115 L58 110 Z" fill="hsl(16, 45%, 35%)" />
          
          {/* Soil */}
          <ellipse cx="40" cy="86" rx="14" ry="3" fill="hsl(20, 30%, 25%)" />
          
          {/* Stems and leaves */}
          <path d="M40 85 Q38 60 30 40" stroke="hsl(130, 35%, 30%)" strokeWidth="2" fill="none" />
          <path d="M40 85 Q42 55 50 35" stroke="hsl(130, 35%, 30%)" strokeWidth="2" fill="none" />
          <path d="M40 85 Q36 65 25 55" stroke="hsl(130, 35%, 30%)" strokeWidth="1.5" fill="none" />
          
          {/* Leaves */}
          <ellipse cx="28" cy="38" rx="12" ry="6" fill="hsl(135, 40%, 32%)" transform="rotate(-30, 28, 38)" />
          <ellipse cx="52" cy="33" rx="11" ry="5" fill="hsl(140, 45%, 35%)" transform="rotate(25, 52, 33)" />
          <ellipse cx="22" cy="53" rx="10" ry="5" fill="hsl(130, 38%, 30%)" transform="rotate(-45, 22, 53)" />
          <ellipse cx="45" cy="50" rx="9" ry="4" fill="hsl(138, 42%, 33%)" transform="rotate(15, 45, 50)" />
          <ellipse cx="35" cy="28" rx="8" ry="4" fill="hsl(142, 40%, 36%)" transform="rotate(-10, 35, 28)" />
        </svg>
      </div>
    );
  }

  return (
    <div className="absolute bottom-[38%] right-[18%] w-[8%]">
      <svg viewBox="0 0 60 90" className="w-full h-auto">
        {/* Small white pot */}
        <path d="M15 55 L12 82 L48 82 L45 55 Z" fill="hsl(0, 0%, 90%)" />
        <ellipse cx="30" cy="55" rx="16" ry="4" fill="hsl(0, 0%, 95%)" />
        <line x1="14" y1="75" x2="46" y2="75" stroke="hsl(0, 0%, 85%)" strokeWidth="1" />
        
        {/* Small plant */}
        <path d="M30 55 Q28 40 22 30" stroke="hsl(130, 35%, 32%)" strokeWidth="1.5" fill="none" />
        <path d="M30 55 Q32 38 38 28" stroke="hsl(130, 35%, 32%)" strokeWidth="1.5" fill="none" />
        <path d="M30 55 Q30 42 30 25" stroke="hsl(130, 35%, 32%)" strokeWidth="1.5" fill="none" />
        
        <ellipse cx="20" cy="28" rx="8" ry="5" fill="hsl(135, 45%, 35%)" transform="rotate(-35, 20, 28)" />
        <ellipse cx="40" cy="26" rx="7" ry="4" fill="hsl(140, 40%, 38%)" transform="rotate(30, 40, 26)" />
        <ellipse cx="30" cy="22" rx="6" ry="4" fill="hsl(138, 42%, 33%)" transform="rotate(5, 30, 22)" />
      </svg>
    </div>
  );
};

export default Plant;
