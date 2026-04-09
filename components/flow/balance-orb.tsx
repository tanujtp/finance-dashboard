'use client';

import { motion } from 'framer-motion';
import { getCategoryColor } from '@/lib/data/transactions';
import { TransactionCategory } from '@/lib/types';

interface BalanceOrbProps {
  balance: number;
  categorySpends: Array<{
    category: TransactionCategory;
    total: number;
  }>;
}

export function BalanceOrb({ balance, categorySpends }: BalanceOrbProps) {
  return (
    <motion.div
      className="flex flex-col items-center justify-center gap-4"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Outer glow ring */}
      <div className="relative w-48 h-48 flex items-center justify-center">
        {/* Animated background rings */}
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-neon-purple/30"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute inset-4 rounded-full border border-neon-cyan/20"
          animate={{ rotate: -360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        />

        {/* Main orb */}
        <motion.div
          className="relative w-40 h-40 rounded-full bg-gradient-to-br from-neon-purple/40 to-neon-cyan/20 backdrop-blur-sm border-2 border-neon-purple/50 flex items-center justify-center glow-pulse"
          whileHover={{ scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        >
          {/* Shimmer effect inside */}
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-to-t from-transparent via-white/5 to-transparent"
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 3, repeat: Infinity }}
          />

          {/* Text content */}
          <div className="relative z-10 text-center">
            <div className="text-sm font-light text-gray-300">Total Balance</div>
            <motion.div
              className="text-4xl font-bold bg-gradient-to-r from-neon-purple via-neon-cyan to-neon-lime bg-clip-text text-transparent"
              key={balance}
              animate={{ scale: 1 }}
              initial={{ scale: 1.2, opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              ₹{balance.toLocaleString()}
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Category legend */}
      <motion.div
        className="flex gap-3 justify-center flex-wrap"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        {categorySpends.slice(0, 4).map((spend) => (
          <motion.div
            key={spend.category}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full glass-card-dark"
            whileHover={{ scale: 1.05 }}
          >
            <div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: getCategoryColor(spend.category) }}
            />
            <span className="text-xs font-medium text-gray-300 capitalize">
              {spend.category}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
