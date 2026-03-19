import { motion } from "framer-motion";
import { Code2, Globe, Brain, Database } from "lucide-react";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: ["Python", "C++", "C"],
    gradient: "linear-gradient(135deg, hsl(38,75%,85%), hsl(30,60%,75%))",
  },
  {
    title: "Web Development",
    icon: Globe,
    skills: ["HTML", "CSS", "JavaScript", "React.js", "Next.js", "Node.js"],
    gradient: "linear-gradient(135deg, hsl(42,85%,88%), hsl(35,70%,78%))",
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["MySQL"],
    gradient: "linear-gradient(135deg, hsl(180,45%,85%), hsl(170,35%,75%))",
  },
  {
    title: "Soft Skills",
    icon: Brain,
    skills: ["Team work", "Time management", "Leadership quality", "Communication skills", "Problem solving", "Critical thinking"],
    gradient: "linear-gradient(135deg, hsl(10,55%,85%), hsl(5,45%,75%))",
  },
];

const SkillsPage = () => {
  return (
    <motion.div className="flex flex-col gap-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      <div className="relative">
        <h2 className="text-xl font-display font-bold text-[hsl(16,40%,12%)] relative z-10 inline-block">
          My Skills
          <motion.div
            className="absolute -top-3 -right-6 w-6 h-6"
            animate={{ rotate: [0, 15, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <svg viewBox="0 0 20 20"><path d="M10 1L12 7L18 8L13 12L14 18L10 15L6 18L7 12L2 8L8 7Z" fill="hsl(38,80%,55%)" stroke="hsl(30,40%,40%)" strokeWidth="0.5" /></svg>
          </motion.div>
        </h2>
        <svg viewBox="0 0 100 8" className="w-24 h-2 mt-1 opacity-50">
          <path d="M5 4 Q25 1 50 4 Q75 7 95 4" fill="none" stroke="hsl(38,80%,55%)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>

      <div className="flex flex-col gap-6">
        {skillCategories.map((category, catIndex) => (
          <motion.div
            key={category.title}
            className="relative flex flex-col gap-3 p-4 rounded-xl border-2 border-dashed border-[hsl(30,30%,70%)] bg-white/40 shadow-[2px_2px_10px_rgba(0,0,0,0.02)]"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + catIndex * 0.1 }}
            whileHover={{ y: -2, borderStyle: "solid", borderColor: "hsl(30,40%,60%)", backgroundColor: "rgba(255,255,255,0.7)" }}
          >
            {/* Background glowing shape */}
            <div 
              className="absolute -right-2 -top-2 w-12 h-12 rounded-full opacity-40 blur-lg pointer-events-none"
              style={{ background: category.gradient }}
            />

            <div className="flex items-center gap-2 border-b border-[hsl(30,25%,80%)] pb-2 relative z-10">
               <div 
                  className="w-7 h-7 rounded-full flex items-center justify-center shadow-sm border border-white/60"
                  style={{ background: category.gradient }}
                >
                 <category.icon className="w-4 h-4 text-[hsl(16,40%,25%)]" />
               </div>
              <h3 className="font-display font-extrabold text-[hsl(16,40%,18%)] text-sm tracking-wide uppercase">
                {category.title}
              </h3>
            </div>

            <div className="flex flex-wrap gap-2 pt-1 relative z-10">
              {category.skills.map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + (catIndex * 0.1) + (i * 0.05) }}
                  whileHover={{ scale: 1.05, y: -2, boxShadow: "0px 4px 10px rgba(0,0,0,0.06)" }}
                  className="px-3 py-1.5 text-[11px] font-body font-bold rounded-lg border border-[hsl(30,25%,70%)] text-[hsl(16,45%,15%)] shadow-sm cursor-default"
                  style={{ background: 'linear-gradient(135deg, hsl(42,65%,94%), hsl(38,55%,86%))' }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default SkillsPage;
