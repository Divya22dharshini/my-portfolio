import { ExternalLink, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const projects = [
  {
<<<<<<< HEAD
=======
    title: "Diary Design Studio - Portfolio Project",
    features: [
      "Role: Full-Stack Developer & UI Designer",
      "Design Approach: Skeuomorphic Stationery Design blending vintage textures with modern 3D animations.",
      "Immersive UI: Created a 'Desk Scene' environment using radial vignettes and multi-layered CSS oak wood grain.",
      "Tactile 3D Motion: Developed a natural 130° page-flip system with skew, depth, and brightness effects.",
      "Custom Detailing: Built hand-stitched leather borders, metallic binder rings, and interactive bookmark tabs."
    ],
    tags: ["React.js", "Framer Motion", "Tailwind CSS", "Lucide", "UI/UX Design"]
  },
  {
>>>>>>> 7f44df8c2e66c04b12f0440c476109aa03e0b10a
    title: "SIGNLY - Learning Tool for Deaf & Mute",
    features: [
      "Developed an inclusive web-based learning platform for deaf and mute students.",
      "Implemented sign language videos, visual modules, and interactive quizzes to improve accessibility."
    ],
    tags: ["React.js", "Next.js", "Firebase", "Gemini API", "Email.js", "JavaScript"],
    github: "https://github.com/Divya22dharshini/SIGNLY---learning-app"
  },
  {
    title: "AI Crosswalk Safety Monitor",
    features: [
      "Built a real-time object detection system using Python and Coligo AI to detect pedestrians at crosswalks.",
      "Integrated an ESP32 camera for video input and connected it to a Raspberry Pi for automated traffic alerts.",
      "Simulated a miniature traffic control setup with buzzer and signal control for safety automation."
    ],
    tags: ["Python", "Coligo AI", "Raspberry Pi", "OPCUA"],
    github: "https://github.com/Divya22dharshini/CROSSWALK_SAFETY_MONITOR"
  },
  {
    title: "Chat Application",
    features: [
      "Developed a real-time chat application in Python using socket programming, enabling multiple users to connect to a common server.",
      "Built room creation and joining features with unique room codes, along with a simple and user-friendly Python UI.",
      "Enabled room-specific messaging for easy group communication, useful for team chats and quick collaboration."
    ],
    tags: ["Python", "Flask"]
  },
  {
    title: "Focus Quest – Gamified EdTech MVP",
    features: [
      "Developed a gamified Pomodoro-based learning app to enhance focus and productivity.",
      "Designed an interactive UI with animations and engaging user experience.",
      "Built character customization and a focus-based RPG system with state management.",
      "Created a dashboard to track XP, levels, and progress using charts.",
      "Ensured security with input sanitization & XSS prevention, and integrated backend using Node.js, Express, and PostgreSQL."
    ],
    tags: ["React.js", "Tailwind CSS", "Node.js", "Express", "PostgreSQL"],
    github: "https://github.com/Divya22dharshini/FOCUS-QUEST"
  }
];

const ProjectsPage = () => {
  return (
    <motion.div className="flex flex-col gap-6 w-full" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      <div className="relative">
        <h2 className="text-xl font-display font-bold text-[hsl(16,40%,12%)] relative z-10 inline-block">
          Projects
        </h2>
        <svg viewBox="0 0 100 8" className="w-24 h-2 mt-1 opacity-50">
          <path d="M5 4 Q25 1 50 4 Q75 7 95 4" fill="none" stroke="hsl(38,80%,55%)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>

      <div className="flex flex-col gap-5">
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            className="p-5 rounded-2xl border-2 border-[hsl(30,30%,75%)] bg-white/60 shadow-[2px_2px_15px_rgba(0,0,0,0.03)] cursor-default relative overflow-hidden group"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.1 }}
            whileHover={{ y: -3, borderStyle: "solid", borderColor: "hsl(30,40%,60%)", backgroundColor: "rgba(255,255,255,0.8)", boxShadow: "0 8px 25px rgba(139,90,43,0.12)" }}
          >
            {/* Soft decorative background highlight */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[hsl(42,80%,90%)] to-transparent opacity-40 rounded-full blur-2xl group-hover:opacity-70 transition-opacity pointer-events-none" />

            <div className="flex justify-between items-start mb-3 relative z-10 w-full group/link">
              <h3 className="font-display font-bold text-[15px] text-[hsl(16,40%,16%)] leading-tight flex-1">
                {project.github ? (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="hover:text-[hsl(38,70%,45%)] transition-colors">
                    {project.title}
                  </a>
                ) : (
                  project.title
                )}
              </h3>
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} source code on GitHub`}>
                  <ExternalLink className="w-4 h-4 text-[hsl(38,70%,45%)] opacity-40 group-hover/link:opacity-100 transition-opacity cursor-pointer shrink-0 ml-3" />
                </a>
              )}
            </div>

            <ul className="flex flex-col gap-2 mb-4 relative z-10">
              {project.features.map((feature, featureIndex) => (
                <li key={featureIndex} className="flex gap-2 items-start text-[hsl(16,25%,28%)] font-body text-[11px] leading-relaxed">
                  <Sparkles className="w-3 h-3 text-[hsl(38,80%,55%)] mt-[2px] shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-1.5 relative z-10 border-t border-[hsl(30,30%,85%)] pt-3">
              {project.tags.map((tag) => (
                <span key={tag} className="px-2.5 py-1 text-[9px] font-body font-bold rounded-lg border border-[hsl(30,25%,75%)] text-[hsl(16,40%,25%)] shadow-sm uppercase tracking-wider bg-gradient-to-br from-[hsl(42,65%,94%)] to-[hsl(38,55%,88%)]">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default ProjectsPage;
