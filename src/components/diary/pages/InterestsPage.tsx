import { Monitor, BarChart, Brain, Cpu, Layout } from "lucide-react";
import { motion } from "framer-motion";

const interests = [
  { name: "UI & UX", icon: Layout },
  { name: "Web Development", icon: Monitor },
  { name: "Data Analysis", icon: BarChart },
  { name: "Machine Learning", icon: Brain },
  { name: "IoT & Automation", icon: Cpu }

];

const InterestsPage = () => {
  return (
    <motion.div className="flex flex-col gap-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      <div>
        <h2 className="text-xl font-display font-bold text-[hsl(16,40%,12%)]">Interests</h2>
        <svg viewBox="0 0 80 6" className="w-16 h-2 mt-2 opacity-40">
          <path d="M3 3 Q20 0 40 3 Q60 6 77 3" fill="none" stroke="hsl(38,80%,55%)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {interests.map((interest, i) => {
          const isLastOdd = i === interests.length - 1 && interests.length % 2 !== 0;
          return (
            <motion.div
              key={interest.name}
              className={`flex flex-col items-center gap-2 p-3 rounded-xl border border-[hsl(30,30%,75%)] shadow-sm ${isLastOdd ? "col-span-2 w-[calc(50%-6px)] mx-auto" : ""
                }`}
              style={{ background: 'linear-gradient(135deg, hsl(42,55%,93%), hsl(38,45%,89%))' }}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15 + i * 0.07 }}
              whileHover={{ scale: 1.05, y: -2 }}
            >
              <div className="w-9 h-9 rounded-full flex items-center justify-center border border-[hsl(30,35%,72%)]"
                style={{ background: 'linear-gradient(135deg, hsl(38,70%,62%), hsl(30,55%,52%))' }}
              >
                <interest.icon className="w-4 h-4 text-white" />
              </div>
              <span className="font-body text-[10px] text-[hsl(16,35%,22%)] font-semibold text-center leading-tight">
                {interest.name}
              </span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default InterestsPage;
