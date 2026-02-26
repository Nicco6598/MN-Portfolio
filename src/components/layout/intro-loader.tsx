"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function IntroLoader() {
  const [visible, setVisible] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 1400;
    const steps = 55;
    const stepTime = duration / steps;
    let current = 0;

    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 4) + 1;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setTimeout(() => setVisible(false), 280);
      }
      setCount(current);
    }, stepTime);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col bg-void"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] } }}
          aria-hidden="true"
        >
          {/* Scan line */}
          <motion.div
            className="absolute left-0 right-0 h-px pointer-events-none"
            style={{ background: "linear-gradient(90deg, transparent, #00FFEA44, transparent)" }}
            initial={{ top: 0 }}
            animate={{ top: "100%" }}
            transition={{ duration: 1.6, ease: "linear" }}
          />

          {/* Top left */}
          <div className="absolute top-8 left-8">
            <span className="text-label text-ash/40">CHAIN_STATE</span>
          </div>

          {/* Top right */}
          <div className="absolute top-8 right-8">
            <span className="text-label text-ash/30">INITIALIZING</span>
          </div>

          {/* Bottom left — main counter */}
          <div className="absolute bottom-8 left-8 space-y-2">
            <div className="text-label text-ash/40">BLOCK_HEIGHT</div>
            <div
              className="text-frost leading-none font-bold"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "clamp(4rem, 12vw, 9rem)",
              }}
            >
              {String(count).padStart(3, "0")}
            </div>
            <div className="w-64 h-0.5 bg-surface overflow-hidden mt-2">
              <div
                className="h-full bg-cyan transition-none"
                style={{ width: `${count}%` }}
              />
            </div>
          </div>

          {/* Bottom right */}
          <div className="absolute bottom-8 right-8 text-right space-y-0.5">
            <p className="text-label text-ash/40">MARCO NICCOLINI</p>
            <p className="text-label text-ash/25">WEB & BLOCKCHAIN ENGINEER</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
