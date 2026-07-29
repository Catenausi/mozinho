import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { FloatingHearts } from "./components/FloatingHearts";
import { Invitation } from "./components/Invitation";
import { Schedule } from "./components/Schedule";

export default function App() {
  const [step, setStep] = useState<1 | 2>(1);

  return (
    <div className="min-h-screen w-full overflow-hidden bg-gradient-to-br from-[#5B0A1A] via-[#6F1024] to-[#7B1129] relative flex items-center justify-center selection:bg-pink-500/30">
      <FloatingHearts />
      
      <AnimatePresence mode="wait">
        {step === 1 && <Invitation key="step1" onAccept={() => setStep(2)} />}
        {step === 2 && <Schedule key="step2" />}
      </AnimatePresence>
    </div>
  );
}
