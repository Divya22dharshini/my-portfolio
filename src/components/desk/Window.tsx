const Window = () => {
  return (
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[70%] h-[55%]">
      {/* Window frame */}
      <div className="w-full h-full rounded-t-lg border-[6px] border-[hsl(30,30%,35%)] bg-[hsl(200,30%,15%)] relative overflow-hidden">
        {/* Window panes grid */}
        <div className="absolute inset-0 grid grid-cols-3 grid-rows-2 gap-[4px] p-[2px]">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="relative bg-[hsl(200,35%,18%)] border-[3px] border-[hsl(30,25%,38%)] rounded-sm overflow-hidden">
              {/* Night sky gradient */}
              <div className="absolute inset-0 bg-gradient-to-b from-[hsl(220,40%,12%)] to-[hsl(200,30%,20%)]" />
              {/* Trees/foliage */}
              <div className="absolute bottom-0 left-0 right-0 h-[70%]">
                <svg viewBox="0 0 100 70" className="w-full h-full" preserveAspectRatio="none">
                  <ellipse cx="20" cy="60" rx="25" ry="35" fill="hsl(140, 35%, 22%)" />
                  <ellipse cx="50" cy="55" rx="30" ry="40" fill="hsl(145, 30%, 18%)" />
                  <ellipse cx="80" cy="60" rx="25" ry="35" fill="hsl(135, 35%, 20%)" />
                  <ellipse cx="35" cy="50" rx="20" ry="30" fill="hsl(140, 40%, 25%)" />
                  <ellipse cx="65" cy="52" rx="22" ry="32" fill="hsl(138, 38%, 22%)" />
                </svg>
              </div>
              {/* Stars */}
              {i < 3 && (
                <>
                  <div className="absolute w-1 h-1 bg-white/60 rounded-full" style={{ top: `${15 + i * 8}%`, left: `${20 + i * 25}%` }} />
                  <div className="absolute w-0.5 h-0.5 bg-white/40 rounded-full" style={{ top: `${25 + i * 5}%`, left: `${50 - i * 10}%` }} />
                </>
              )}
            </div>
          ))}
        </div>
        {/* Rain effect */}
        <div className="absolute inset-0 pointer-events-none opacity-30">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-px bg-gradient-to-b from-transparent via-blue-300/50 to-transparent animate-pulse"
              style={{
                left: `${5 + (i * 4.7) % 90}%`,
                top: `${(i * 13) % 60}%`,
                height: `${8 + (i % 4) * 3}%`,
                animationDelay: `${i * 0.15}s`,
                animationDuration: `${1 + (i % 3) * 0.5}s`,
              }}
            />
          ))}
        </div>
      </div>
      {/* Window sill */}
      <div className="w-[102%] -ml-[1%] h-3 bg-gradient-to-b from-[hsl(30,25%,40%)] to-[hsl(30,20%,32%)] rounded-b-sm shadow-md" />
    </div>
  );
};

export default Window;
