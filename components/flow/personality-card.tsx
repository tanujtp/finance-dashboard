'use client';

import { motion } from 'framer-motion';
import { FinancialPersonality } from '@/lib/types';

interface PersonalityCardProps {
  personality: FinancialPersonality | null;
  isLoading?: boolean;
}

export function PersonalityCard({ personality, isLoading = false }: PersonalityCardProps) {
  if (isLoading || !personality) {
    return (
      <div className="flex items-center gap-4">
        <motion.div
          className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-2xl"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          ?
        </motion.div>
        <div className="flex-1">
          <div className="h-4 w-24 bg-white/10 rounded animate-pulse mb-2" />
          <div className="h-3 w-32 bg-white/5 rounded animate-pulse" />
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="space-y-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      {/* Header */}
      <div className="flex items-center gap-4">
        <motion.div
          className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 flex items-center justify-center text-3xl"
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ type: 'spring', stiffness: 400 }}
        >
          {personality.emoji}
        </motion.div>
        <div className="flex-1">
          <h4 className="font-bold text-white">{personality.displayName}</h4>
          <p className="text-xs text-gray-500">{Math.round(personality.confidence * 100)}% match</p>
        </div>
      </div>

      {/* Description */}
      {personality.description && (
        <p className="text-sm text-gray-400 leading-relaxed">
          {personality.description}
        </p>
      )}

      {/* Traits as tags */}
      <div className="flex flex-wrap gap-2">
        {personality.traits.slice(0, 3).map((trait, idx) => (
          <motion.span
            key={idx}
            className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
          >
            {typeof trait === 'string' ? trait : trait.description}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}
