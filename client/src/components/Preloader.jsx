import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  const finish = () => {
    setProgress(100);
    setDone(true);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setDone(true), 200);
          return 100;
        }
        return prev + 12;
      });
    }, 80);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (done) {
      const timer = setTimeout(onComplete, 300);
      return () => clearTimeout(timer);
    }
  }, [done, onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[9999] bg-navy flex flex-col items-center justify-center px-6"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
            <h1 className="font-display text-4xl md:text-5xl font-bold gold-gradient-text mb-2">
              Navodya Abeywickrama
            </h1>
            <p className="text-gray-400 text-base">Loading portfolio…</p>
          </motion.div>

          <div className="w-full max-w-xs h-2 bg-white/10 rounded-full overflow-hidden mb-4">
            <div
              className="h-full bg-gold rounded-full transition-all duration-200"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>

          <button
            type="button"
            onClick={finish}
            className="mt-2 px-5 py-2.5 text-sm font-medium text-gold border border-gold/40 rounded-full hover:bg-gold/10 transition-colors"
          >
            Skip — Enter Site
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
