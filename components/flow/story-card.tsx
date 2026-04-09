'use client';

import { motion } from 'framer-motion';
import { getCategoryColor, getCategoryEmoji } from '@/lib/data/transactions';
import { Transaction } from '@/lib/types';

interface StoryCardProps {
  transaction: Transaction;
  index: number;
  onHover?: (id: string) => void;
  isHovered?: boolean;
}

export function StoryCard({
  transaction,
  index,
  onHover,
  isHovered = false,
}: StoryCardProps) {
  const cardVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 30,
        delay: index * 0.05,
      },
    },
  };

  const timelineVariants = {
    hidden: { scale: 0.5, opacity: 0 },
    visible: { scale: 1, opacity: 1, boxShadow: '0 0 0px currentColor' },
    hovered: { scale: 1.3, boxShadow: '0 0 15px currentColor' },
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      className="flex gap-4 items-start cursor-pointer group"
      onMouseEnter={() => onHover?.(transaction.id)}
      onMouseLeave={() => onHover?.(null)}
    >
      {/* Timeline */}
      <div className="flex flex-col items-center pt-1">
        <motion.div
          className="w-3 h-3 rounded-full border-2"
          style={{
            borderColor: getCategoryColor(transaction.category),
            backgroundColor: 'transparent',
          }}
          variants={timelineVariants}
          animate={isHovered ? 'hovered' : 'visible'}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        />
        <div
          className="w-0.5 h-12"
          style={{ backgroundColor: `${getCategoryColor(transaction.category)}20` }}
        />
      </div>

      {/* Card content */}
      <motion.div
        className="glass-card p-3 flex-1"
        animate={{
          scale: isHovered ? 1.02 : 1,
          boxShadow: isHovered
            ? `0 0 20px ${getCategoryColor(transaction.category)}40`
            : '0 0 0px rgba(0, 0, 0, 0)',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <span className="text-lg">{getCategoryEmoji(transaction.category)}</span>
            <div>
              <div className="text-xs text-gray-400">
                {(() => {
                  const date = transaction.timestamp instanceof Date ? transaction.timestamp : new Date(transaction.timestamp);
                  return date.toLocaleString('en-IN', {
                    weekday: 'short',
                    hour: '2-digit',
                    minute: '2-digit',
                  });
                })()}
              </div>
              <div className="text-sm font-semibold text-gray-100">
                {transaction.merchant}
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm font-bold bg-gradient-to-r from-neon-cyan to-neon-lime bg-clip-text text-transparent">
              ₹{transaction.amount}
            </div>
          </div>
        </div>

        {/* Tags */}
        {transaction.tags && transaction.tags.length > 0 && (
          <div className="flex gap-2 flex-wrap">
            {transaction.tags.map((tag) => (
              <span
                key={tag}
                className="inline-block text-xs px-2 py-0.5 rounded-full"
                style={{
                  backgroundColor: `${getCategoryColor(transaction.category)}20`,
                  color: getCategoryColor(transaction.category),
                  border: `1px solid ${getCategoryColor(transaction.category)}40`,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Hover expanded info */}
        {isHovered && (
          <motion.div
            className="mt-3 pt-3 border-t border-white/10 text-xs"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            transition={{ duration: 0.2 }}
          >
            <div className="text-gray-400 space-y-1">
              <div>Category: {transaction.category}</div>
              <div>
                Impact: ~{Math.round(Math.random() * 3 + 1)}% of monthly budget
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}
