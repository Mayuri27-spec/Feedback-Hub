import React from 'react';
import { motion } from 'framer-motion';

type BehaviorOption = "Excellent" | "Good" | "Average" | "Poor";

interface BehaviorSelectorProps {
  value: BehaviorOption | undefined;
  onChange: (value: BehaviorOption) => void;
  labels: Record<BehaviorOption, string>;
}

const options: { value: BehaviorOption; emoji: string; color: string }[] = [
  { value: "Excellent", emoji: "🤩", color: "border-emerald-500 bg-emerald-50 text-emerald-700" },
  { value: "Good", emoji: "🙂", color: "border-green-500 bg-green-50 text-green-700" },
  { value: "Average", emoji: "😐", color: "border-yellow-500 bg-yellow-50 text-yellow-700" },
  { value: "Poor", emoji: "😞", color: "border-red-500 bg-red-50 text-red-700" },
];

export function BehaviorSelector({ value, onChange, labels }: BehaviorSelectorProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {options.map((opt) => {
        const isSelected = value === opt.value;
        return (
          <motion.button
            key={opt.value}
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onChange(opt.value)}
            className={`
              relative flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all duration-200
              focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/20
              ${isSelected 
                ? `${opt.color} shadow-md` 
                : 'border-border bg-card text-muted-foreground hover:bg-secondary/50 hover:border-border/80'}
            `}
          >
            <span className="text-3xl mb-2 block">{opt.emoji}</span>
            <span className={`text-sm font-medium ${isSelected ? 'font-bold' : ''}`}>
              {labels[opt.value]}
            </span>
            {isSelected && (
              <motion.div 
                layoutId="behavior-outline"
                className="absolute inset-[-2px] border-2 border-primary rounded-xl pointer-events-none"
                initial={false}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            )}
          </motion.button>
        );
      })}
    </div>
  );
}
