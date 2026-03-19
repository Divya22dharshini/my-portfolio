const DeskBooks = () => {
  return (
    <>
      {/* Stack of books on left side */}
      <div className="absolute bottom-[38%] left-[8%] w-[14%]">
        <svg viewBox="0 0 100 60" className="w-full h-auto">
          {/* Book 3 (bottom) */}
          <rect x="5" y="40" width="90" height="16" rx="1" fill="hsl(140, 30%, 28%)" />
          <rect x="5" y="40" width="4" height="16" fill="hsl(140, 25%, 22%)" />
          <line x1="20" y1="46" x2="70" y2="46" stroke="hsl(45, 50%, 60%)" strokeWidth="0.8" opacity="0.5" />
          
          {/* Book 2 */}
          <rect x="10" y="24" width="80" height="16" rx="1" fill="hsl(350, 35%, 35%)" />
          <rect x="10" y="24" width="4" height="16" fill="hsl(350, 30%, 28%)" />
          <line x1="25" y1="31" x2="65" y2="31" stroke="hsl(45, 50%, 65%)" strokeWidth="0.8" opacity="0.5" />
          
          {/* Book 1 (top) */}
          <rect x="8" y="8" width="75" height="16" rx="1" fill="hsl(30, 40%, 38%)" />
          <rect x="8" y="8" width="4" height="16" fill="hsl(30, 35%, 30%)" />
          <line x1="22" y1="15" x2="58" y2="15" stroke="hsl(45, 50%, 65%)" strokeWidth="0.8" opacity="0.5" />
        </svg>
      </div>

      {/* Books standing on right side */}
      <div className="absolute bottom-[38%] right-[6%] w-[16%]">
        <svg viewBox="0 0 120 80" className="w-full h-auto">
          <rect x="5" y="5" width="16" height="70" rx="1" fill="hsl(200, 30%, 32%)" />
          <rect x="5" y="5" width="16" height="4" fill="hsl(200, 25%, 28%)" />
          
          <rect x="24" y="10" width="14" height="65" rx="1" fill="hsl(45, 45%, 42%)" />
          <rect x="24" y="10" width="14" height="4" fill="hsl(45, 40%, 36%)" />
          
          <rect x="41" y="3" width="18" height="72" rx="1" fill="hsl(16, 40%, 32%)" />
          <rect x="41" y="3" width="18" height="4" fill="hsl(16, 35%, 26%)" />
          
          <rect x="62" y="8" width="13" height="67" rx="1" fill="hsl(140, 30%, 30%)" />
          <rect x="62" y="8" width="13" height="4" fill="hsl(140, 25%, 25%)" />
          
          <rect x="78" y="15" width="15" height="60" rx="1" fill="hsl(270, 20%, 35%)" />
          <rect x="78" y="15" width="15" height="4" fill="hsl(270, 18%, 28%)" />

          {/* Leaning book */}
          <rect x="96" y="20" width="14" height="58" rx="1" fill="hsl(350, 30%, 38%)" transform="rotate(12, 103, 50)" />
        </svg>
      </div>
    </>
  );
};

export default DeskBooks;
