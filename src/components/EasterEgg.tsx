"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function EasterEgg() {
  const [keys, setKeys] = useState<string[]>([]);
  const [showBurst, setShowBurst] = useState(false);
  const [particles, setParticles] = useState<{x: number, y: number, scale: number, duration: number}[]>([]);

  useEffect(() => {
    // Generate particles only on client to avoid hydration mismatch
    const generatedParticles = Array.from({ length: 50 }).map(() => ({
      x: (Math.random() - 0.5) * window.innerWidth,
      y: (Math.random() - 0.5) * window.innerHeight,
      scale: Math.random() * 2 + 0.5,
      duration: 1.5 + Math.random(),
    }));
    const timeout = setTimeout(() => {
      setParticles(generatedParticles);
    }, 0);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      setKeys((prevKeys) => {
        const newKeys = [...prevKeys, key].slice(-2);
        if (newKeys.join("") === "ai") {
          setShowBurst(true);
          setTimeout(() => setShowBurst(false), 3000);
        }
        return newKeys;
      });
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  if (particles.length === 0) return null;

  return (
    <AnimatePresence>
      {showBurst && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 pointer-events-none z-[100] flex items-center justify-center"
        >
          {particles.map((p, i) => (
            <motion.div
              key={i}
              initial={{ 
                x: 0, 
                y: 0, 
                scale: 0,
                opacity: 1
              }}
              animate={{ 
                x: p.x,
                y: p.y,
                scale: p.scale,
                opacity: 0
              }}
              transition={{ 
                duration: p.duration,
                ease: "easeOut"
              }}
              className="absolute w-2 h-2 rounded-full bg-gradient-to-r from-primary to-secondary"
              style={{
                boxShadow: "0 0 10px rgba(124,58,237,0.8)"
              }}
            />
          ))}
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: [1, 1.5, 1.8], opacity: [0, 1, 0] }}
            transition={{ duration: 2 }}
            className="text-8xl md:text-[150px] font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary absolute"
            style={{ textShadow: "0 0 40px rgba(124,58,237,0.5)" }}
          >
            AI
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
