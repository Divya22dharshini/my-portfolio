const DeskLamp = () => {
  return (
    <div className="absolute bottom-[42%] left-[22%] w-[12%] z-10">
      {/* Lamp glow */}
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-32 h-32 bg-[hsl(var(--warm-glow))] rounded-full opacity-15 blur-xl pointer-events-none" />
      
      <svg viewBox="0 0 120 160" className="w-full h-auto drop-shadow-lg">
        {/* Lamp shade */}
        <path d="M30 20 L50 0 L70 0 L90 20 Z" fill="hsl(45, 30%, 25%)" stroke="hsl(45, 20%, 18%)" strokeWidth="1.5" />
        <path d="M35 20 L50 5 L70 5 L85 20 Z" fill="hsl(45, 40%, 55%)" opacity="0.3" />
        {/* Inner glow */}
        <ellipse cx="60" cy="22" rx="25" ry="5" fill="hsl(38, 80%, 60%)" opacity="0.6" />
        
        {/* Arm */}
        <line x1="60" y1="20" x2="55" y2="80" stroke="hsl(0, 0%, 25%)" strokeWidth="3" strokeLinecap="round" />
        <line x1="55" y1="80" x2="60" y2="130" stroke="hsl(0, 0%, 25%)" strokeWidth="3" strokeLinecap="round" />
        {/* Joint */}
        <circle cx="55" cy="80" r="3" fill="hsl(0, 0%, 35%)" />
        
        {/* Base */}
        <ellipse cx="60" cy="140" rx="22" ry="6" fill="hsl(0, 0%, 20%)" />
        <ellipse cx="60" cy="138" rx="18" ry="4" fill="hsl(0, 0%, 30%)" />
      </svg>
    </div>
  );
};

export default DeskLamp;
