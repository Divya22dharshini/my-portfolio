import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import DiaryPage from "./DiaryPage";
import ProfilePage from "./pages/ProfilePage";
import EducationPage from "./pages/EducationPage";
import SkillsPage from "./pages/SkillsPage";
import InterestsPage from "./pages/InterestsPage";
import ProjectsPage from "./pages/ProjectsPage";
import CertificatesPage from "./pages/CertificatesPage";
import ActivitiesPage from "./pages/ActivitiesPage";
import ContactPage from "./pages/ContactPage";

const pages = [
  { label: "Profile", color: "hsl(30,45%,38%)" },
  { label: "Education", color: "hsl(25,40%,32%)" },
  { label: "Skills", color: "hsl(35,50%,42%)" },
  { label: "Interests", color: "hsl(20,35%,35%)" },
  { label: "Projects", color: "hsl(28,45%,30%)" },
  { label: "Certificates", color: "hsl(32,40%,40%)" },
  { label: "Activities", color: "hsl(22,38%,34%)" },
  { label: "Contact", color: "hsl(26,42%,36%)" },
];

const pageComponents = [
  <ProfilePage />,
  <EducationPage />,
  <SkillsPage />,
  <InterestsPage />,
  <ProjectsPage />,
  <CertificatesPage />,
  <ActivitiesPage />,
  <ContactPage />,
];

interface DiaryViewProps {
  onClose: () => void;
}

const DiaryView = ({ onClose }: DiaryViewProps) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);

  const goToPage = (index: number) => {
    if (isFlipping) return;
    setIsFlipping(true);
    setDirection(index > currentPage ? 1 : -1);
    setCurrentPage(index);
    setTimeout(() => setIsFlipping(false), 800);
  };

  const nextPage = () => {
    if (currentPage < pages.length - 1) goToPage(currentPage + 1);
  };

  const prevPage = () => {
    if (currentPage > 0) goToPage(currentPage - 1);
  };

  // Scroll-based page turning
  const handleWheel = (e: React.WheelEvent) => {
    if (isFlipping) return;
    
    const deltaX = e.deltaX;
    const deltaY = e.deltaY;
    
    // Determine use of vertical or horizontal delta
    const delta = Math.abs(deltaX) > Math.abs(deltaY) ? deltaX : deltaY;
    
    if (delta > 40) {
      nextPage();
    } else if (delta < -40) {
      prevPage();
    }
  };

  const pageVariants = {
    enter: (dir: number) => ({
      rotateY: dir > 0 ? 130 : -130,
      skewY: dir > 0 ? 10 : -10,
      opacity: 0,
      scale: 0.85,
      z: -300,
      filter: "brightness(0.5) blur(1px)",
      boxShadow: "0 40px 100px rgba(0,0,0,0.5)",
    }),
    center: {
      rotateY: 0,
      skewY: 0,
      opacity: 1,
      scale: 1,
      z: 0,
      filter: "brightness(1) blur(0px)",
      boxShadow: "0 5px 20px rgba(0,0,0,0.2)",
    },
    exit: (dir: number) => ({
      rotateY: dir > 0 ? -130 : 130,
      skewY: dir > 0 ? -10 : 10,
      opacity: 0,
      scale: 0.85,
      z: -300,
      filter: "brightness(0.5) blur(1px)",
      boxShadow: "0 40px 100px rgba(0,0,0,0.5)",
    }),
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      onWheel={handleWheel}
    >
      {/* Wooden Plank Background Overlay */}
      <div 
        className="absolute inset-0 backdrop-blur-[1px]" 
        style={{
          background: `
            radial-gradient(circle at center, rgba(255,255,255,0.08) 0%, rgba(0,0,0,0.3) 100%),
            repeating-linear-gradient(
              to bottom,
              rgba(255,255,255,0.015) 0px,
              rgba(255,255,255,0.015) 1px,
              transparent 1px,
              transparent 3px
            ),
            repeating-linear-gradient(
              to bottom,
              rgba(0,0,0,0.03) 0px,
              rgba(0,0,0,0.03) 1px,
              transparent 1px,
              transparent 4px
            ),
            repeating-linear-gradient(
              90deg,
              hsl(30, 35%, 38%) 0px,
              hsl(30, 35%, 38%) 140px,
              hsl(30, 35%, 28%) 140px,
              hsl(30, 35%, 28%) 142px
            )
          `,
          boxShadow: 'inset 0 0 60px rgba(0,0,0,0.5)'
        }}
      />

      {/* Close button */}
      <motion.button
        onClick={onClose}
        className="absolute top-4 right-4 z-50 w-12 h-12 rounded-full flex items-center justify-center border-[3px] border-[hsl(25,30%,25%)]"
        style={{ background: 'hsl(42,55%,85%)' }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
        whileHover={{ scale: 1.1, rotate: 90 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Close diary"
      >
        <X className="w-5 h-5 text-[hsl(25,30%,20%)]" strokeWidth={3} />
      </motion.button>

      {/* Main notebook container */}
      <motion.div
        className="relative flex w-[94vw] max-w-5xl h-[85vh] max-h-[680px]"
        initial={{ scale: 0.2, rotateY: -180, opacity: 0 }}
        animate={{ scale: 1, rotateY: 0, opacity: 1 }}
        exit={{ scale: 0.2, rotateY: 180, opacity: 0 }}
        transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
        style={{ perspective: "1200px" }}
      >
        {/* Leather cover background - visible behind pages */}
        <div
          className="absolute -inset-3 rounded-2xl border-[4px] border-[hsl(16,35%,18%)]"
          style={{
            background: 'linear-gradient(135deg, hsl(16,40%,28%), hsl(16,35%,22%), hsl(16,30%,18%))',
            boxShadow: '0 20px 60px rgba(0,0,0,0.5), inset 0 2px 4px rgba(255,255,255,0.1)',
          }}
        />

        {/* Leather texture stitching around edges */}
        <div className="absolute -inset-1 rounded-xl border-2 border-dashed border-[hsl(30,30%,35%)] opacity-40 pointer-events-none" />

        {/* Left page */}
        <div className="hidden md:flex w-[45%] relative z-10">
          <DiaryPage side="left">
            <div className="flex flex-col h-full justify-between">
              {/* Header */}
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">⭐</span>
                  <p className="font-display text-sm text-[hsl(25,30%,35%)] tracking-[0.2em] uppercase font-bold">
                    Portfolio Diary
                  </p>
                </div>
                <div className="mt-2 h-[3px] w-20 rounded-full bg-[hsl(38,80%,55%)]" />
              </div>

              {/* Current page title */}
              <div className="flex-1 flex flex-col justify-center">
                <motion.div key={currentPage} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                  <h2 className="text-5xl font-display font-extrabold text-[hsl(25,35%,20%)] leading-tight" style={{ textShadow: '2px 2px 0 hsl(38,50%,80%)' }}>
                    {pages[currentPage].label}
                  </h2>
                  <div className="flex items-center gap-2 mt-3">
                    <div className="w-10 h-[3px] rounded-full bg-[hsl(38,80%,55%)]" />
                    <p className="font-body text-sm text-[hsl(25,20%,45%)] italic font-medium">
                      Page {currentPage + 1} of {pages.length}
                    </p>
                  </div>
                </motion.div>

                {/* Doodle */}
                <div className="mt-10 opacity-25">
                  <svg viewBox="0 0 140 50" className="w-32 h-auto">
                    <path d="M5 40 Q25 10 50 25 Q75 40 100 20 Q115 10 135 30" fill="none" stroke="hsl(25,30%,30%)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="50" cy="25" r="4" fill="hsl(38,80%,55%)" stroke="hsl(25,30%,30%)" strokeWidth="1.5" />
                    <circle cx="100" cy="20" r="3" fill="hsl(38,80%,55%)" stroke="hsl(25,30%,30%)" strokeWidth="1.5" />
                  </svg>
                </div>
              </div>

              {/* Page dots */}
              <div className="flex gap-2.5 items-center">
                {pages.map((page, i) => (
                  <motion.button
                    key={i}
                    onClick={() => goToPage(i)}
                    whileHover={{ scale: 1.4 }}
                    whileTap={{ scale: 0.8 }}
                    aria-label={`Go to page ${i + 1}`}
                  >
                    <div
                      className={`w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 ${
                        i === currentPage ? "border-[hsl(25,30%,25%)] scale-110" : "border-[hsl(30,20%,60%)]"
                      }`}
                      style={{ background: i === currentPage ? page.color : 'transparent' }}
                    />
                  </motion.button>
                ))}
              </div>
            </div>
          </DiaryPage>

          {/* Cartoon bookmark tabs on the right corner of the left page */}
          <div className="absolute top-4 right-0 flex flex-col gap-1 z-30">
            {pages.map((page, i) => (
              <motion.button
                key={page.label}
                onClick={() => goToPage(i)}
                className={`relative text-[8px] md:text-[10px] font-display font-bold py-1.5 px-2.5 md:px-4 rounded-l-lg whitespace-nowrap transition-all duration-200 border-[2.5px] border-[hsl(25,30%,20%)] border-r-0 ${
                  i === currentPage ? "-translate-x-2 shadow-lg" : "hover:-translate-x-1"
                }`}
                style={{
                  background: page.color,
                  color: 'white',
                  textShadow: '1px 1px 0 rgba(0,0,0,0.3)',
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label={`Go to ${page.label}`}
              >
                {page.label}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Ring binder spine */}
        <div className="relative z-20 w-8 md:w-10 shrink-0 flex flex-col items-center justify-center gap-0">
          {/* Metal spine bar */}
          <div className="absolute inset-y-0 w-3 rounded-full"
            style={{
              background: 'linear-gradient(90deg, hsl(0,0%,35%), hsl(0,0%,55%), hsl(0,0%,40%), hsl(0,0%,50%), hsl(0,0%,35%))',
              boxShadow: '2px 0 6px rgba(0,0,0,0.3), -2px 0 6px rgba(0,0,0,0.3)',
            }}
          />
          {/* Ring binders */}
          {[...Array(6)].map((_, i) => (
            <div key={i} className="relative z-10 my-3">
              {/* Ring */}
              <div
                className="w-8 h-8 md:w-10 md:h-10 rounded-full border-[3px] border-[hsl(0,0%,40%)]"
                style={{
                  background: 'linear-gradient(135deg, hsl(0,0%,60%), hsl(0,0%,45%), hsl(0,0%,55%))',
                  boxShadow: '1px 2px 4px rgba(0,0,0,0.4), inset 0 1px 2px rgba(255,255,255,0.3)',
                }}
              />
              {/* Ring highlight */}
              <div className="absolute top-1 left-1 w-2 h-2 rounded-full bg-white opacity-30" />
            </div>
          ))}
        </div>

        {/* Right page (dynamic content) */}
        <div className="flex-1 relative z-10 overflow-hidden" style={{ perspective: "1200px" }}>
          <AnimatePresence custom={direction} mode="wait">
            <motion.div
              key={currentPage}
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ 
                duration: 0.7, 
                ease: [0.22, 1, 0.36, 1], // expoOut
                rotateY: { duration: 0.8, ease: [0.12, 0, 0.39, 0] }, // easeInSine for beginning of flip
              }}
              className="absolute inset-0"
              style={{ transformOrigin: "left center" }}
            >
              <DiaryPage side="right">
                {/* Mobile page title */}
                <div className="md:hidden mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">⭐</span>
                    <p className="font-body text-xs text-[hsl(25,20%,45%)] tracking-[0.2em] uppercase font-bold">
                      Page {currentPage + 1} / {pages.length}
                    </p>
                  </div>
                </div>
                {pageComponents[currentPage]}
              </DiaryPage>
            </motion.div>
          </AnimatePresence>

          {/* Nav buttons - cartoonish */}
          <div className="absolute bottom-4 right-4 flex gap-2 z-20">
            <motion.button
              onClick={prevPage}
              disabled={currentPage === 0}
              className="w-10 h-10 rounded-full flex items-center justify-center disabled:opacity-20 border-[3px] border-[hsl(25,30%,25%)]"
              style={{ background: 'hsl(42,55%,85%)' }}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.85 }}
              aria-label="Previous page"
            >
              <ChevronLeft className="w-5 h-5 text-[hsl(25,30%,20%)]" strokeWidth={3} />
            </motion.button>
            <motion.button
              onClick={nextPage}
              disabled={currentPage === pages.length - 1}
              className="w-10 h-10 rounded-full flex items-center justify-center disabled:opacity-20 border-[3px] border-[hsl(25,30%,25%)]"
              style={{ background: 'hsl(42,55%,85%)' }}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.85 }}
              aria-label="Next page"
            >
              <ChevronRight className="w-5 h-5 text-[hsl(25,30%,20%)]" strokeWidth={3} />
            </motion.button>
          </div>
        </div>



        {/* Cartoon pen on the side */}
        <div className="absolute -right-6 bottom-8 z-20 hidden md:block">
          <svg viewBox="0 0 20 100" className="w-5 h-24 rotate-[15deg]">
            <rect x="6" y="0" width="8" height="70" rx="2" fill="hsl(0,0%,30%)" stroke="hsl(0,0%,20%)" strokeWidth="1.5" />
            <rect x="6" y="0" width="8" height="12" rx="2" fill="hsl(0,0%,50%)" stroke="hsl(0,0%,20%)" strokeWidth="1.5" />
            <polygon points="6,70 14,70 10,85" fill="hsl(40,60%,70%)" stroke="hsl(0,0%,20%)" strokeWidth="1.5" />
            <polygon points="9,82 11,82 10,90" fill="hsl(0,0%,15%)" />
          </svg>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default DiaryView;
