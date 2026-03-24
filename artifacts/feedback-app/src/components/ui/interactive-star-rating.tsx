import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface InteractiveStarRatingProps {
  value: number;
  onChange: (value: number) => void;
}

const emojis = ["😞", "😐", "🙂", "😊", "🤩"];
const colors = [
  "text-red-500",
  "text-orange-500",
  "text-yellow-500",
  "text-green-500",
  "text-emerald-500"
];

export function InteractiveStarRating({ value, onChange }: InteractiveStarRatingProps) {
  const [hoverValue, setHoverValue] = useState(0);

  const displayValue = hoverValue || value;

  return (
    <div className="flex flex-col items-center space-y-4 py-2">
      <div className="flex items-center gap-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <motion.button
            key={star}
            type="button"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onChange(star)}
            onMouseEnter={() => setHoverValue(star)}
            onMouseLeave={() => setHoverValue(0)}
            className="focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/20 rounded-full p-1 transition-colors"
          >
            <Star
              className={`w-10 h-10 transition-all duration-300 ${
                star <= displayValue
                  ? `fill-current ${colors[displayValue - 1]}`
                  : "text-muted-foreground/30 fill-transparent"
              }`}
            />
          </motion.button>
        ))}
      </div>
      
      <div className="h-10 flex items-center justify-center">
        <AnimatePresence mode="wait">
          {displayValue > 0 && (
            <motion.div
              key={displayValue}
              initial={{ opacity: 0, y: 10, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.8 }}
              className="text-4xl"
            >
              {emojis[displayValue - 1]}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
