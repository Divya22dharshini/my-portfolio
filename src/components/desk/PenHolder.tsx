const PenHolder = () => {
  return (
    <div className="absolute bottom-[38%] right-[28%] w-[6%]">
      <svg viewBox="0 0 50 90" className="w-full h-auto">
        {/* Pens sticking out */}
        <line x1="18" y1="30" x2="15" y2="5" stroke="hsl(220, 40%, 30%)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="25" y1="28" x2="25" y2="0" stroke="hsl(0, 50%, 40%)" strokeWidth="2" strokeLinecap="round" />
        <line x1="32" y1="30" x2="35" y2="8" stroke="hsl(45, 50%, 40%)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="22" y1="32" x2="20" y2="10" stroke="hsl(130, 30%, 30%)" strokeWidth="2" strokeLinecap="round" />
        
        {/* Pen tips */}
        <circle cx="15" cy="4" r="1" fill="hsl(220, 30%, 20%)" />
        <polygon points="25,0 24,4 26,4" fill="hsl(0, 0%, 20%)" />
        <circle cx="35" cy="7" r="1" fill="hsl(45, 40%, 30%)" />
        
        {/* Holder cup */}
        <path d="M8 35 L5 80 L45 80 L42 35 Z" fill="hsl(25, 25%, 35%)" />
        <ellipse cx="25" cy="35" rx="17" ry="5" fill="hsl(25, 20%, 40%)" />
        <ellipse cx="25" cy="35" rx="14" ry="4" fill="hsl(25, 15%, 25%)" />
        
        {/* Holder shadow */}
        <ellipse cx="25" cy="82" rx="18" ry="3" fill="hsl(0, 0%, 0%)" opacity="0.1" />
      </svg>
    </div>
  );
};

export default PenHolder;
