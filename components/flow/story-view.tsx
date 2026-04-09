'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Transaction, TransactionCategory } from '@/lib/types';
import { StoryCard } from './story-card';

interface StoryViewProps {
  transactions: Transaction[];
  category?: TransactionCategory;
  onClose?: () => void;
}

export function StoryView({ transactions, category, onClose }: StoryViewProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const filteredTransactions = category
    ? transactions.filter((t) => t.category === category)
    : transactions;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  };

  return (
    <motion.div
      className="glass-card p-6 rounded-xl max-h-96 overflow-y-auto"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-100">
          {category ? `${category} Transactions` : 'Transaction Timeline'}
        </h3>
        {onClose && (
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-200 transition-colors"
          >
            ✕
          </button>
        )}
      </div>

      <motion.div
        className="space-y-3"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {filteredTransactions.slice(0, 15).map((transaction, idx) => (
          <StoryCard
            key={transaction.id}
            transaction={transaction}
            index={idx}
            onHover={setHoveredId}
            isHovered={hoveredId === transaction.id}
          />
        ))}
      </motion.div>

      {filteredTransactions.length === 0 && (
        <motion.div
          className="text-center py-8 text-gray-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          No transactions found
        </motion.div>
      )}

      {filteredTransactions.length > 15 && (
        <motion.div
          className="mt-4 pt-4 border-t border-white/10 text-center text-sm text-gray-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          and {filteredTransactions.length - 15} more transactions...
        </motion.div>
      )}
    </motion.div>
  );
}
