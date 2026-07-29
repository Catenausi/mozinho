import { motion, AnimatePresence } from "motion/react";
import { useState, useRef } from "react";

export function Invitation({ onAccept }: { key?: string, onAccept: () => void }) {
  const [noPos, setNoPos] = useState<{ x: number, y: number } | null>(null);
  const [showToast, setShowToast] = useState(false);
  const noBtnRef = useRef<HTMLButtonElement>(null);

  const moveNoButton = () => {
    if (!showToast) {
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);
    }

    const btnWidth = 120;
    const btnHeight = 50;
    
    const maxX = window.innerWidth - btnWidth;
    const maxY = window.innerHeight - btnHeight;
    
    let newX = Math.random() * maxX;
    let newY = Math.random() * maxY;

    // Constrain within safe padding
    newX = Math.max(20, Math.min(newX, maxX - 20));
    newY = Math.max(20, Math.min(newY, maxY - 20));

    setNoPos({ x: newX, y: newY });
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4 w-full"
    >
      <div className="bg-white/10 backdrop-blur-md border border-white/20 p-10 rounded-[24px] shadow-[0_25px_50px_rgba(0,0,0,0.3)] flex flex-col items-center max-w-[600px] w-full text-center">
        <motion.h1 
           className="font-['Great_Vibes'] text-[3.5rem] text-white font-normal mb-4 leading-[1.2] drop-shadow-[2px_2px_4px_rgba(0,0,0,0.2)]"
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.3, duration: 0.8 }}
        >
          João, vulgo mozinho:<br/>
          você quer sair comigo?
        </motion.h1>

        <div className="flex flex-row gap-[20px] mt-[20px] relative w-full justify-center h-[50px] items-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onAccept}
            className="px-[35px] py-[12px] bg-white text-[#5B0A1A] rounded-[50px] font-['Poppins'] font-semibold text-[1.1rem] shadow-[0_4px_15px_rgba(0,0,0,0.2)] transition-all hover:shadow-[0_6px_20px_rgba(255,255,255,0.3)] z-20 cursor-pointer flex items-center gap-2"
          >
            💖 Sim
          </motion.button>
          
          {/* Placeholder to keep layout stable when 'Não' button goes fixed */}
          {noPos && <div className="w-[120px] h-[50px] invisible" />}

          <motion.button
            ref={noBtnRef}
            onMouseEnter={moveNoButton}
            onClick={moveNoButton}
            onFocus={moveNoButton}
            animate={noPos ? { x: noPos.x, y: noPos.y } : { x: 0, y: 0 }}
            style={noPos ? { position: 'fixed', left: 0, top: 0, margin: 0, zIndex: 50 } : { position: 'relative' }}
            transition={{ type: "spring", stiffness: 150, damping: 15 }}
            className="px-[35px] py-[12px] bg-white/20 text-white border border-white/40 rounded-[50px] font-['Poppins'] font-semibold text-[1.1rem] whitespace-nowrap cursor-pointer flex items-center gap-2"
          >
            🙈 Não
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            className="fixed bottom-10 text-[#FFC0CB] font-['Poppins'] px-6 py-3 text-[0.75rem] z-50 pointer-events-none"
          >
            Essa opção não está disponível 😂
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
