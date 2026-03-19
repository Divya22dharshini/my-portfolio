import { Sparkles, Briefcase, Zap, FileImage } from "lucide-react";
import { motion } from "framer-motion";

const certificates = [
  { 
    title: "AI PROMPT CRAFT", 
    type: "AI Prompting Workshop",
    icon: Sparkles
  },
  { 
    title: "MVP TO AI APPS", 
    type: "Two Weeks Internship",
    icon: Briefcase
  },
  { 
    title: "BUILD2BREAK", 
    type: "24 hr Hackathon",
    icon: Zap
  },
  { 
    title: "SUSTAINNOVATE", 
    type: "Poster Presentation",
    icon: FileImage
  },
];

const CertificatesPage = () => {
  return (
    <motion.div className="flex flex-col gap-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      <div className="relative">
        <h2 className="text-xl font-display font-bold text-[hsl(16,40%,12%)] relative z-10 inline-block">
          Achievements & Certificates
        </h2>
        <svg viewBox="0 0 100 8" className="w-24 h-2 mt-1 opacity-50">
          <path d="M5 4 Q25 1 50 4 Q75 7 95 4" fill="none" stroke="hsl(38,80%,55%)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>

      <div className="flex flex-col gap-4">
        {certificates.map((cert, i) => (
          <motion.div
            key={cert.title}
            className="flex items-center gap-4 p-4 rounded-xl border border-[hsl(30,30%,70%)] shadow-sm cursor-default"
            style={{ background: 'linear-gradient(135deg, hsl(42,55%,94%), hsl(38,45%,90%))' }}
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 + i * 0.1 }}
            whileHover={{ scale: 1.02, boxShadow: '0 6px 15px rgba(139,90,43,0.1)' }}
          >
            <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 border border-white/60 shadow-sm"
              style={{ background: 'linear-gradient(135deg, hsl(38,70%,60%), hsl(30,55%,50%))' }}
            >
              <cert.icon className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <p className="font-display font-bold text-[13px] text-[hsl(16,40%,16%)] tracking-wide">{cert.title}</p>
              <p className="font-body text-[11px] font-semibold text-[hsl(16,30%,32%)] mt-0.5">
                {cert.type}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default CertificatesPage;
