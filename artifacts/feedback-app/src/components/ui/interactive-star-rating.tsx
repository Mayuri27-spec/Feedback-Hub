import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface InteractiveStarRatingProps {
  value: number;
  onChange: (value: number) => void;
}

export function InteractiveStarRating({ value, onChange }: InteractiveStarRatingProps) {
  const [hoverValue, setHoverValue] = useState<number | null>(null);

  return (
    <div 
      className="flex items-center justify-center gap-2"
      onMouseLeave={() => setHoverValue(null)}
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const isFilled = (hoverValue ?? value) >= star;
        
        return (
          <motion.button
            key={star}
            type="button"
            onClick={() => onChange(star)}
            onMouseEnter={() => setHoverValue(star)}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            className={`
              relative p-1 rounded-full transition-colors duration-200
              focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-white
              ${isFilled ? 'text-amber-400' : 'text-slate-300'}
            `}
          >
            <Star
              className={`w-10 h-10 sm:w-12 sm:h-12 transition-all duration-300 ${
                isFilled ? 'fill-current' : 'fill-transparent'
              }`}
            />
            
            {/* Subtle glow effect for filled stars */}
            <AnimatePresence>
              {isFilled && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  className="absolute inset-0 bg-amber-400/20 blur-md rounded-full -z-10"
                />
              )}
            </AnimatePresence>
          </motion.button>
        );
      })}
    </div>
  );
}
