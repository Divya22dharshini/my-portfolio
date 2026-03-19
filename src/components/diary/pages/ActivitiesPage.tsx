import { Star, MapPin } from "lucide-react";
import { motion } from "framer-motion";

const activities = [
  { 
    title: "IEEE PAPER PRESENTATION", 
    org: "KPRIET, Cbe", 
    description: "Presentation of AI Crosswalk Safety Monitor Project" 
  },
  { 
    title: "COLIGO AI DESIGN CHALLENGE", 
    org: "CIT, Cbe", 
    description: "Finalist — Implemented a real-time pedestrian crosswalk detection system" 
  },
  { 
    title: "ANOKHA , BUILD2BREAK", 
    org: "Amrita, Cbe", 
    description: "Build2Break Hackathon – Designed and deployed Focus Quest, a gamified Pomodoro-based EdTech platform (Special Mentions)" 
  },
];

const ActivitiesPage = () => {
  return (
    <motion.div className="flex flex-col gap-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      <div className="relative">
        <h2 className="text-xl font-display font-bold text-[hsl(16,40%,12%)] relative z-10 inline-block">Co-Curricular Activities</h2>
        <svg viewBox="0 0 100 8" className="w-24 h-2 mt-1 opacity-50">
          <path d="M5 4 Q25 1 50 4 Q75 7 95 4" fill="none" stroke="hsl(38,80%,55%)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>

      <div className="flex flex-col gap-4">
        {activities.map((activity, i) => (
          <motion.div
            key={activity.title}
            className="flex gap-4 p-4 rounded-xl border border-[hsl(30,30%,75%)] shadow-sm bg-white/50"
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 + i * 0.1 }}
            whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.8)", boxShadow: "0 6px 15px rgba(139,90,43,0.08)" }}
          >
            <div className="mt-1 w-9 h-9 rounded-full flex items-center justify-center shrink-0 border border-[hsl(30,35%,65%)] shadow-sm"
              style={{ background: 'linear-gradient(135deg, hsl(38,70%,60%), hsl(30,55%,50%))' }}
            >
              <Star className="w-4 h-4 text-white" />
            </div>
            
            <div className="flex flex-col">
              <p className="font-display font-bold text-sm text-[hsl(16,40%,16%)] leading-tight">{activity.title}</p>
              
              <div className="flex items-center gap-1 mt-1 text-[hsl(38,75%,40%)]">
                <MapPin className="w-3 h-3" />
                <p className="font-body text-[10px] tracking-wider uppercase font-bold">{activity.org}</p>
              </div>
              
              <p className="font-body text-[11px] text-[hsl(16,30%,32%)] mt-2 leading-relaxed">{activity.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default ActivitiesPage;
