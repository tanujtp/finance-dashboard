'use client';

import { motion } from 'framer-motion';
import { CategorySpend } from '@/lib/types';
import { getCategoryColor, getCategoryEmoji } from '@/lib/data/transactions';

interface CategoryCardProps {
  categorySpend: CategorySpend;
  totalSpend: number;
}

export function CategoryCard({ categorySpend, totalSpend }: CategoryCardProps) {
  const percentage = (categorySpend.total / totalSpend) * 100;

  // Animate fill based on percentage
  const fillVariants = {
    hidden: { scaleY: 0 },
    visible: {
      scaleY: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 20,
        delay: Math.random() * 0.3,
      },
    },
  };

  return (
    <motion.div
      className="glass-card p-4 rounded-lg space-y-3 cursor-pointer group"
      whileHover={{
        scale: 1.05,
        boxShadow: `0 0 20px ${getCategoryColor(categorySpend.category)}40`,
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{getCategoryEmoji(categorySpend.category)}</span>
          <h4 className="font-semibold text-gray-100 capitalize">
            {categorySpend.category}
          </h4>
        </div>
        <div className="text-right">
          <div className="text-sm font-bold text-neon-cyan">
            ₹{categorySpend.total.toLocaleString()}
          </div>
          <div className="text-xs text-gray-400">{categorySpend.percentage}%</div>
        </div>
      </div>

      {/* Fill visualization */}
      <div className="h-12 bg-white/5 rounded-lg overflow-hidden border border-white/10 flex items-end justify-center relative">
        <motion.div
          className="w-full rounded-md opacity-70"
          style={{
            backgroundColor: getCategoryColor(categorySpend.category),
            height: `${Math.max(10, percentage * 0.5)}%`,
          }}
          variants={fillVariants}
          initial="hidden"
          animate="visible"
        />
        <div className="absolute text-xs font-bold text-gray-100 z-10">
          {categorySpend.count}
        </div>
      </div>

      {/* Trend indicator */}
      <div className="flex items-center justify-between text-xs">
        <span className="text-gray-400">Trend</span>
        <motion.span
          className="font-bold flex items-center gap-1"
          animate={{
            color:
              categorySpend.trend === 'up'
                ? ['#ff006e', '#ff006e', '#ff006e']
                : ['#39ff14', '#39ff14', '#39ff14'],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {categorySpend.trend === 'up' ? '📈' : '📉'} {categorySpend.trendPercent}%
        </motion.span>
      </div>

      {/* Hover details */}
      <motion.div
        className="pt-2 border-t border-white/10 text-xs space-y-1 opacity-0 group-hover:opacity-100 transition-opacity"
        initial={{ opacity: 0, height: 0 }}
        whileHover={{ opacity: 1, height: 'auto' }}
      >
        <div className="text-gray-400">
          Avg per transaction: ₹{Math.round(categorySpend.total / categorySpend.count)}
        </div>
      </motion.div>
    </motion.div>
  );
}
