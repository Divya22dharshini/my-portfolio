const DeskSurface = () => {
  return (
    <>
      {/* Wall behind */}
      <div className="absolute inset-0 bg-gradient-to-b from-[hsl(25,20%,22%)] to-[hsl(25,18%,28%)]" />
      
      {/* Desk surface */}
      <div className="absolute bottom-0 left-0 right-0 h-[45%]">
        {/* Desk top surface */}
        <div className="absolute inset-0 bg-gradient-to-b from-[hsl(30,35%,45%)] via-[hsl(30,30%,40%)] to-[hsl(30,25%,35%)]" />
        
        {/* Wood grain lines */}
        <div className="absolute inset-0 opacity-[0.08]">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-full h-px"
              style={{
                top: `${10 + i * 12}%`,
                background: `linear-gradient(90deg, transparent 0%, hsl(25, 20%, 30%) ${20 + (i % 3) * 10}%, transparent ${60 + (i % 4) * 10}%, hsl(25, 15%, 28%) 80%, transparent 100%)`,
              }}
            />
          ))}
        </div>
        
        {/* Desk front edge */}
        <div className="absolute bottom-0 left-0 right-0 h-[8%] bg-gradient-to-b from-[hsl(30,25%,35%)] to-[hsl(30,20%,28%)] border-t border-[hsl(30,20%,42%)]" />
      </div>
    </>
  );
};

export default DeskSurface;
