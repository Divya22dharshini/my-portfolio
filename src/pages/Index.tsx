import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import DeskScene from "@/components/DeskScene";
import DiaryView from "@/components/diary/DiaryView";

const Index = () => {
  const [diaryOpen, setDiaryOpen] = useState(false);

  return (
    <div className="w-full h-screen overflow-hidden">
      <AnimatePresence mode="wait">
        {!diaryOpen ? (
          <DeskScene key="desk" onOpenDiary={() => setDiaryOpen(true)} />
        ) : (
          <DiaryView key="diary" onClose={() => setDiaryOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Index;
