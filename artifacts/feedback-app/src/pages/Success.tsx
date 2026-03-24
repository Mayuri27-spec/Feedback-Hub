import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { CheckCircle2, RefreshCw } from 'lucide-react';
import { translations, Language } from '@/lib/translations';

interface SuccessProps {
  language: Language;
  onReset: () => void;
}

export default function Success({ language, onReset }: SuccessProps) {
  const t = translations[language];

  useEffect(() => {
    // Trigger confetti burst on mount
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
      });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
      className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 sm:p-12 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.2)] border border-white/40 max-w-lg w-full mx-auto text-center relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-400 to-teal-500" />
      
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", bounce: 0.5 }}
        className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner"
      >
        <CheckCircle2 className="w-12 h-12 text-emerald-500" strokeWidth={2.5} />
      </motion.div>

      <h2 className="text-3xl font-display font-bold text-gray-900 mb-4 tracking-tight">
        {t.successTitle}
      </h2>
      <p className="text-lg text-gray-600 mb-10 leading-relaxed">
        {t.successMessage}
      </p>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onReset}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-secondary text-secondary-foreground font-semibold hover:bg-secondary/80 transition-colors shadow-sm"
      >
        <RefreshCw className="w-4 h-4" />
        {t.submitAnother}
      </motion.button>
    </motion.div>
  );
}
