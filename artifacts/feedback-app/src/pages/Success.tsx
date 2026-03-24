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
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: -20 }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
      className="bg-white rounded-[2rem] p-8 sm:p-12 shadow-2xl border border-slate-100 flex flex-col items-center justify-center text-center max-w-lg mx-auto w-full relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 via-blue-500 to-indigo-500" />
      
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
        className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6"
      >
        <CheckCircle2 className="w-12 h-12 text-green-600" />
      </motion.div>
      
      <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 mb-4">
        {t.successTitle}
      </h2>
      
      <p className="text-lg text-slate-600 mb-10">
        {t.successMessage}
      </p>

      <button
        onClick={onReset}
        className="group flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 transition-all duration-300 active:scale-95"
      >
        <RefreshCw className="w-5 h-5 transition-transform duration-500 group-hover:rotate-180" />
        <span>{t.submitAnotherBtn}</span>
      </button>
    </motion.div>
  );
}
