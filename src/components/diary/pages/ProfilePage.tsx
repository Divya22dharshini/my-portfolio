import { motion } from "framer-motion";

const ProfilePage = () => {
  return (
    <motion.div
      className="flex flex-col items-center text-center gap-5 pt-2"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Profile image with illustrated border */}
      <div className="relative">
        <div className="w-40 h-40 rounded-full border-[3px] border-[hsl(30,30%,70%)] shadow-lg overflow-hidden">
          <img
            src="/profile.jpg"
            alt="Divyadharshini S"
            className="w-full h-full object-cover object-top"
          />
        </div>
        {/* Decorative rings */}
        <div className="absolute -inset-2 rounded-full border border-dashed border-[hsl(38,60%,65%)] opacity-40" />
        <motion.div
          className="absolute -top-2 -right-2 w-7 h-7"
          animate={{ rotate: [0, 15, -15, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <svg viewBox="0 0 20 20"><path d="M10 1L12 7L18 8L13 12L14 18L10 15L6 18L7 12L2 8L8 7Z" fill="hsl(38,80%,55%)" stroke="hsl(30,40%,40%)" strokeWidth="0.5" /></svg>
        </motion.div>
      </div>

      <div>
        <h1 className="text-2xl font-display font-bold text-[hsl(16,40%,12%)]">
          DIVYADHARSHINI S
        </h1>
        <p className="text-[hsl(16,30%,28%)] font-body text-xs font-semibold mt-1 tracking-[0.2em] uppercase">
          M.Sc.Software Systems
        </p>
      </div>

      {/* Hand-drawn divider */}
      <svg viewBox="0 0 100 8" className="w-20 h-2 opacity-40">
        <path d="M5 4 Q25 1 50 4 Q75 7 95 4" fill="none" stroke="hsl(38,80%,55%)" strokeWidth="1.5" strokeLinecap="round" />
      </svg>

      <p className="text-[hsl(16,20%,22%)] font-body text-xs leading-relaxed max-w-[260px] italic">
        I am a motivated Software Systems student with a strong eagerness to learn and grow. I am adaptable, open to new challenges, and always ready to take on responsibilities while delivering quality work.
        I also have a growing interest in design, where I enjoy creating simple and user-friendly experiences. With a problem-solving mindset and good communication skills, I aim to contribute effectively in team environments.
        I am driven to continuously improve my technical, creative, and professional skills, and look forward to opportunities where I can learn and make an impact.
      </p>


    </motion.div>
  );
};

export default ProfilePage;
