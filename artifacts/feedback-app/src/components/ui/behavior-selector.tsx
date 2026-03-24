import React from 'react';
import { motion } from 'framer-motion';

type BehaviorType = 'Excellent' | 'Good' | 'Average' | 'Poor';

interface BehaviorOption {
  value: BehaviorType;
  emoji: string;
}

const options: BehaviorOption[] = [
  { value: 'Excellent', emoji: '😍' },
  { value: 'Good', emoji: '🙂' },
  { value: 'Average', emoji: '😐' },
  { value: 'Poor', emoji: '😞' },
];

interface BehaviorSelectorProps {
  value?: BehaviorType;
  onChange: (value: BehaviorType) => void;
  labels: Record<BehaviorType, string>;
}

export function BehaviorSelector({ value, onChange, labels }: BehaviorSelectorProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {options.map((option) => {
        const isSelected = value === option.value;
        
        return (
          <motion.button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className={`
              flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all duration-300
              ${isSelected 
                ? 'border-primary bg-primary/5 text-primary shadow-sm' 
                : 'border-slate-100 bg-white hover:border-primary/30 hover:bg-slate-50 text-slate-600'
              }
            `}
          >
            <span className="text-3xl sm:text-4xl mb-2 filter drop-shadow-sm">
              {option.emoji}
            </span>
            <span className={`text-sm font-medium ${isSelected ? 'text-primary font-semibold' : ''}`}>
              {labels[option.value]}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
