import { GraduationCap, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

const timeline = [
  {
    year: "2023 – Present",
    title: "M.Sc. Software Systems (Integrated)",
    subtitle: "Coimbatore Institute of Technology",
    detail: "CGPA: 7.87 (till Semester 5)",
    icon: GraduationCap,
  },
  {
    year: "2022 – 2023",
    title: "Class XII",
    subtitle: "Vidyavikasini Institutions",
    detail: "Aggregate: 84.6%",
    icon: BookOpen,
  },
];

const EducationPage = () => {
  return (
    <motion.div className="flex flex-col gap-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      <div>
        <h2 className="text-xl font-display font-bold text-[hsl(16,40%,12%)]">Education & Journey</h2>
        <svg viewBox="0 0 80 6" className="w-16 h-2 mt-2 opacity-40">
          <path d="M3 3 Q20 0 40 3 Q60 6 77 3" fill="none" stroke="hsl(38,80%,55%)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>

      <div className="relative">
        {/* Illustrated timeline line */}
        <div className="absolute left-[14px] top-3 bottom-3 w-[2px] rounded-full"
          style={{ background: 'linear-gradient(to bottom, hsl(38,80%,55%), hsl(30,30%,75%), transparent)' }}
        />

        <div className="flex flex-col gap-5">
          {timeline.map((item, i) => (
            <motion.div
              key={i}
              className="flex gap-4 items-start"
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.15 }}
            >
              <div className="relative z-10 w-7 h-7 rounded-full flex items-center justify-center shrink-0 border-2 border-[hsl(30,35%,65%)] shadow-md"
                style={{ background: 'linear-gradient(135deg, hsl(38,75%,60%), hsl(30,60%,50%))' }}
              >
                <item.icon className="w-3.5 h-3.5 text-white" />
              </div>
              <div className="pb-1">
                <p className="text-[10px] font-body text-[hsl(16,30%,30%)] tracking-wider uppercase font-semibold">
                  {item.year}
                </p>
                <p className="font-display font-semibold text-[hsl(16,40%,12%)] text-sm mt-0.5">
                  {item.title}
                </p>
                <p className="font-body text-xs text-[hsl(16,25%,28%)] mt-0.5 italic">
                  {item.subtitle}
                </p>
                <p className="font-body text-[10px] mt-1 inline-block px-2 py-0.5 rounded-full font-semibold"
                  style={{ background: 'linear-gradient(135deg, hsl(42,50%,90%), hsl(38,45%,85%))', color: 'hsl(16,30%,35%)' }}
                >
                  {item.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default EducationPage;
