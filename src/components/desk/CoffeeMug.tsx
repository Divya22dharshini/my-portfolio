const CoffeeMug = () => {
  return (
    <div className="absolute bottom-[38%] left-[35%] w-[5%]">
      <svg viewBox="0 0 50 60" className="w-full h-auto">
        {/* Steam */}
        <path d="M20 8 Q18 4 20 0" stroke="hsl(0, 0%, 80%)" strokeWidth="1" fill="none" opacity="0.4" className="animate-pulse" />
        <path d="M28 10 Q30 5 28 1" stroke="hsl(0, 0%, 80%)" strokeWidth="1" fill="none" opacity="0.3" className="animate-pulse" style={{ animationDelay: '0.5s' }} />
        
        {/* Mug body */}
        <rect x="10" y="15" width="28" height="35" rx="3" fill="hsl(0, 0%, 92%)" />
        <rect x="10" y="15" width="28" height="35" rx="3" stroke="hsl(0, 0%, 82%)" strokeWidth="1" fill="none" />
        
        {/* Coffee inside */}
        <ellipse cx="24" cy="18" rx="12" ry="3" fill="hsl(20, 40%, 18%)" />
        
        {/* Handle */}
        <path d="M38 22 Q48 22 48 33 Q48 44 38 44" stroke="hsl(0, 0%, 82%)" strokeWidth="3" fill="none" />
        
        {/* Mug highlight */}
        <rect x="14" y="20" width="3" height="20" rx="1" fill="hsl(0, 0%, 98%)" opacity="0.3" />
      </svg>
    </div>
  );
};

export default CoffeeMug;
