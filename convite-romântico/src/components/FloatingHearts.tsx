import { motion } from "motion/react";
import { useEffect, useState } from "react";

export function FloatingHearts() {
  const [hearts, setHearts] = useState<{ id: number; left: string; duration: number; delay: number; size: number }[]>([]);

  useEffect(() => {
    // Generate static initial hearts array to prevent re-renders changing them
    const newHearts = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      duration: 15 + Math.random() * 25,
      delay: Math.random() * 10,
      size: 12 + Math.random() * 20,
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute bottom-[-50px] text-[#FFC0CB]"
          style={{ left: heart.left, fontSize: heart.size }}
          animate={{
            y: ['0vh', '-120vh'],
            x: ['0px', '30px', '-30px', '0px'],
            opacity: [0, 0.6, 0.6, 0],
            rotate: [0, 180, 270, 360]
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          ❤
        </motion.div>
      ))}
    </div>
  );
}
