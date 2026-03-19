import { motion } from "framer-motion";

interface OpenDiaryProps {
  onClick: () => void;
}

const OpenDiary = ({ onClick }: OpenDiaryProps) => {
  return (
    <motion.button
      onClick={onClick}
      className="absolute bottom-[32%] left-[38%] w-[24%] z-10 cursor-pointer group"
      whileHover={{ scale: 1.04, y: -3 }}
      whileTap={{ scale: 0.97 }}
      aria-label="Open diary to explore portfolio"
    >
      {/* Glow on hover */}
      <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-[0_0_50px_15px_hsl(38,80%,60%,0.2)]" />
      
      <svg viewBox="0 0 240 140" className="w-full h-auto drop-shadow-xl">
        {/* Open book - left page */}
        <path d="M10 15 Q10 5 120 10 L120 130 Q10 125 10 15 Z" fill="hsl(43, 100%, 97%)" stroke="hsl(30, 20%, 75%)" strokeWidth="0.5" />
        {/* Left page lines */}
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={`l${i}`} x1="25" y1={25 + i * 12} x2="110" y2={22 + i * 12} stroke="hsl(200, 20%, 75%)" strokeWidth="0.3" opacity="0.5" />
        ))}
        {/* Left page text scribbles */}
        {Array.from({ length: 6 }).map((_, i) => (
          <line key={`tl${i}`} x1="25" y1={25 + i * 12} x2={55 + (i % 3) * 20} y2={25 + i * 12} stroke="hsl(220, 15%, 40%)" strokeWidth="0.5" opacity="0.3" />
        ))}
        
        {/* Open book - right page */}
        <path d="M120 10 Q230 5 230 15 L230 130 Q120 125 120 130 Z" fill="hsl(40, 80%, 96%)" stroke="hsl(30, 20%, 75%)" strokeWidth="0.5" />
        {/* Right page lines */}
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={`r${i}`} x1="130" y1={22 + i * 12} x2="215" y2={25 + i * 12} stroke="hsl(200, 20%, 75%)" strokeWidth="0.3" opacity="0.5" />
        ))}
        
        {/* Spine/center fold */}
        <line x1="120" y1="8" x2="120" y2="132" stroke="hsl(30, 20%, 70%)" strokeWidth="1" />
        <line x1="119" y1="8" x2="119" y2="132" stroke="hsl(30, 15%, 80%)" strokeWidth="0.5" opacity="0.5" />
        
        {/* Book cover visible underneath */}
        <path d="M6 12 Q6 2 120 8 L120 132 Q6 128 6 12 Z" fill="none" stroke="hsl(350, 35%, 35%)" strokeWidth="2" />
        <path d="M120 8 Q234 2 234 12 L234 132 Q120 128 120 132 Z" fill="none" stroke="hsl(350, 35%, 35%)" strokeWidth="2" />
        
        {/* Ribbon bookmark */}
        <path d="M115 8 L115 -5 L110 2 L105 -5 L105 8" fill="hsl(350, 50%, 45%)" />
      </svg>
    </motion.button>
  );
};

export default OpenDiary;
