import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import deskImage from "@/assets/desk-scene-illustrated.jpg";
import WindowAtmosphere from "@/components/desk/WindowAtmosphere";
import CoffeeSteam from "@/components/desk/CoffeeSteam";
import LampDust from "@/components/desk/LampDust";

interface DeskSceneProps {
  onOpenDiary: () => void;
}

const DeskScene = ({ onOpenDiary }: DeskSceneProps) => {
  const [lampOn, setLampOn] = useState(true);
  const [hintSeen, setHintSeen] = useState(false);

  const hintText = useMemo(() => {
    if (lampOn) return "Click the lamp to turn it off";
    return "Click the lamp to turn it on";
  }, [lampOn]);

  return (
    <motion.div
      className="relative w-full h-screen overflow-hidden cursor-default"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Background illustration */}
      <img
        src={deskImage}
        alt="Cozy study desk with diary, lamp, plants and books on a rainy night"
        className="w-full h-full object-cover"
      />

      {/* Window atmosphere (rain) */}
      <div className="absolute top-[7%] left-1/2 -translate-x-1/2 w-[42%] h-[30%] z-[3]">
        <WindowAtmosphere className="rounded-md overflow-hidden" />
      </div>

      {/* Coffee steam (mug) */}
      <CoffeeSteam className="absolute bottom-[38.5%] left-[63.2%] w-[7%] h-[12%] z-[6]" />

      {/* Welcome title */}
      <motion.div
        className="absolute top-[12.7%] left-1/6 -translate-x-1/2 z-[15] pointer-events-none w-full px-6"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
      >
        <div className="text-center font-display text-3xl md:text-4xl tracking-wide text-[hsl(40,70%,92%)] drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
          Welcome to my portfolio
        </div>
      </motion.div>

      {/* Lamp dust particles (only visible when lamp is on) */}
      <LampDust visible={lampOn} className="absolute bottom-[56%] left-[16%] w-[22%] h-[22%] z-[6]" />

      {/* Lamp toggle hotspot */}
      <button
        type="button"
        onClick={() => {
          setLampOn((v) => !v);
          setHintSeen(true);
        }}
        className="absolute bottom-[52%] left-[15%] w-[20%] h-[30%] z-[12] cursor-pointer bg-transparent"
        aria-label={lampOn ? "Turn lamp off" : "Turn lamp on"}
      />

      {/* Room darkening when lamp is off */}
      <div
        className={[
          "absolute inset-0 z-[8] pointer-events-none transition-opacity duration-700",
          lampOn ? "opacity-0" : "opacity-85",
        ].join(" ")}
        style={{
          background:
            "radial-gradient(70% 60% at 25% 45%, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.70) 55%, rgba(0,0,0,0.92) 100%)",
        }}
      />

      {/* Lamp-on bloom */}
      <div
        className={[
          "absolute inset-0 z-[7] pointer-events-none transition-opacity duration-700",
          lampOn ? "opacity-100" : "opacity-0",
        ].join(" ")}
        style={{
          background:
            "radial-gradient(40% 35% at 22% 40%, rgba(255, 200, 120, 0.25) 0%, rgba(255, 200, 120, 0.10) 35%, rgba(255, 200, 120, 0) 70%)",
        }}
      />

      {/* Clickable diary area - positioned over the open diary in the illustration */}
      <motion.button
        onClick={onOpenDiary}
        className="absolute top-[73%] left-[37%] w-[25%] h-[10%] -translate-x-1/2 -translate-y-1/2 rounded-sm cursor-pointer z-10 group"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        aria-label="Open diary to explore portfolio"
      >
        {/* Page flip / flutter overlay */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-x-[8%] bottom-[8%] top-[10%] diary-flutter">
            <span className="diary-page diary-page-left" />
            <span className="diary-page diary-page-right" />
          </div>
        </div>
        {/* Hover glow effect */}
        <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-[0_0_50px_15px_rgba(255,200,100,0.35)]" />
        {/* Subtle pulsing border on hover */}
        <div className="absolute inset-0 rounded-lg border-2 border-[hsl(var(--warm-glow))] opacity-0 group-hover:opacity-60 transition-opacity duration-300" />
      </motion.button>

      {/* Lamp hint text */}
      <motion.div
        className="absolute bottom-24 left-[22%] -translate-x-1/2 z-[14] pointer-events-none"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: hintSeen ? 0 : 1, y: hintSeen ? 10 : 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="px-3 py-2 rounded-full bg-black/35 text-[hsl(40,70%,92%)] text-sm tracking-wide backdrop-blur-sm border border-white/10 shadow-lg hint-pulse">
          {hintText}
        </div>
      </motion.div>

      {/* Hint text */}
      <motion.p
        className="absolute bottom-10 left-1/2 -translate-x-1/2 font-display text-xl italic tracking-wide text-[hsl(40,70%,88%)] drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)] z-20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        <motion.span
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          Click the diary to explore
        </motion.span>
      </motion.p>
    </motion.div>
  );
};

export default DeskScene;
