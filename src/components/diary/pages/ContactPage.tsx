import { Mail, Phone, Linkedin, Github, Send } from "lucide-react";
import { motion } from "framer-motion";

const contactLinks = [
  { icon: Mail, label: "divyadharshinii.2218@gmail.com", href: "mailto:divyadharshinii.2218@gmail.com" },
  { icon: Phone, label: "+91 99940 13716", href: "tel:+919994013716" },
  { icon: Linkedin, label: "LinkedIn / divyadharshini-s", href: "https://www.linkedin.com/in/divyadharshini-s-a7480031b" },
  { icon: Github, label: "GitHub / Divya22dharshini", href: "https://github.com/Divya22dharshini" },
];

const ContactPage = () => {
  return (
    <motion.div className="flex flex-col gap-5 items-center text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      <div>
        <h2 className="text-xl font-display font-bold text-[hsl(16,40%,12%)]">Let's Connect</h2>
        <svg viewBox="0 0 80 6" className="w-16 h-2 mt-2 mx-auto opacity-40">
          <path d="M3 3 Q20 0 40 3 Q60 6 77 3" fill="none" stroke="hsl(38,80%,55%)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>

      <p className="font-body text-xs text-[hsl(16,30%,32%)] max-w-[240px] leading-relaxed italic">
        I'd love to hear from you! Whether it's a project, collaboration, or just a chat about code and design.
      </p>

      <div className="flex flex-col gap-2.5 w-full max-w-[280px]">
        {contactLinks.map((link, i) => (
          <motion.a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-3 rounded-xl border border-[hsl(30,30%,75%)] shadow-sm bg-white/50 group"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.1 }}
            whileHover={{ y: -2, backgroundColor: "rgba(255,255,255,0.8)", boxShadow: '0 6px 15px rgba(139,90,43,0.1)' }}
          >
            <div className="w-8 h-8 rounded-full flex items-center justify-center border border-[hsl(30,35%,65%)] shadow-sm"
              style={{ background: 'linear-gradient(135deg, hsl(38,70%,58%), hsl(30,55%,48%))' }}
            >
              <link.icon className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-body text-[11px] font-bold text-[hsl(16,40%,22%)]">{link.label}</span>
          </motion.a>
        ))}
      </div>

      <motion.a
        href="mailto:divyadharshinii.2218@gmail.com"
        className="mt-1 flex items-center gap-2 px-5 py-2.5 rounded-full font-body text-xs font-semibold text-white shadow-lg border border-[hsl(30,40%,40%)]"
        style={{ background: 'linear-gradient(135deg, hsl(16,30%,30%), hsl(16,25%,38%))' }}
        whileHover={{ scale: 1.05, boxShadow: '0 8px 25px rgba(80,40,20,0.3)' }}
        whileTap={{ scale: 0.95 }}
      >
        <Send className="w-3.5 h-3.5" />
        Send Message
      </motion.a>
    </motion.div>
  );
};

export default ContactPage;
