'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

interface BalanceDisplayProps {
  balance: number;
  totalSpent: number;
  monthlyBudget?: number;
}

export function BalanceDisplay({ balance, totalSpent, monthlyBudget = 100000 }: BalanceDisplayProps) {
  const [showDetails, setShowDetails] = useState(false);
  const remaining = balance - totalSpent;
  const percentageUsed = Math.round((totalSpent / monthlyBudget) * 100);
  const daysLeft = 30 - new Date().getDate();
  const dailyAverage = totalSpent / new Date().getDate();

  return (
    <motion.div
      className="relative overflow-hidden rounded-2xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/20 via-neon-cyan/10 to-neon-lime/5" />
      <motion.div
        className="absolute top-0 right-0 w-96 h-96 bg-neon-cyan/10 rounded-full blur-3xl"
        animate={{ x: [0, 50, 0], y: [0, -30, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      {/* Content */}
      <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 p-8 rounded-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-gray-400 text-sm mb-2">Your Balance</p>
            <motion.h2
              className="text-4xl font-bold text-white"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              ₹{balance.toLocaleString()}
            </motion.h2>
          </div>
          <motion.div
            className="text-5xl"
            animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            💰
          </motion.div>
        </div>

        {/* Main stats row */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <motion.div
            className="glass-card p-4 rounded-xl text-center"
            whileHover={{ scale: 1.05 }}
          >
            <div className="text-xs text-gray-400 mb-2">Spent This Month</div>
            <div className="text-xl font-bold text-neon-cyan">₹{totalSpent.toLocaleString()}</div>
            <div className="text-xs text-neon-cyan/60 mt-1">{percentageUsed}% used</div>
          </motion.div>

          <motion.div
            className="glass-card p-4 rounded-xl text-center"
            whileHover={{ scale: 1.05 }}
          >
            <div className="text-xs text-gray-400 mb-2">Remaining</div>
            <div className={`text-xl font-bold ${remaining > 10000 ? 'text-neon-lime' : 'text-neon-pink'}`}>
              ₹{remaining.toLocaleString()}
            </div>
            <div className="text-xs mt-1 text-gray-500">{remaining < 0 ? '⚠️ Over' : '✓ Safe'}</div>
          </motion.div>

          <motion.div
            className="glass-card p-4 rounded-xl text-center"
            whileHover={{ scale: 1.05 }}
          >
            <div className="text-xs text-gray-400 mb-2">Daily Avg</div>
            <div className="text-xl font-bold text-neon-purple">₹{Math.round(dailyAverage).toLocaleString()}</div>
            <div className="text-xs text-neon-purple/60 mt-1">{daysLeft} days left</div>
          </motion.div>
        </div>

        {/* Expandable insights */}
        <motion.button
          onClick={() => setShowDetails(!showDetails)}
          className="w-full py-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-sm text-gray-300 flex items-center justify-center gap-2"
          whileHover={{ backgroundColor: 'rgba(255,255,255,0.15)' }}
        >
          <span>{showDetails ? '✕' : '+'}</span>
          {showDetails ? 'Hide Details' : 'Show Budget Breakdown'}
        </motion.button>

        {/* Expandable details */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: showDetails ? 1 : 0, height: showDetails ? 'auto' : 0 }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          <div className="mt-6 pt-6 border-t border-white/10 space-y-3">
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-400">Monthly Budget</span>
              <span className="font-semibold text-gray-100">₹{monthlyBudget.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-400">Budget Usage</span>
              <div className="flex items-center gap-2">
                <div className="w-24 h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full ${percentageUsed > 80 ? 'bg-neon-pink' : percentageUsed > 60 ? 'bg-neon-purple' : 'bg-neon-lime'}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${percentageUsed}%` }}
                    transition={{ duration: 1 }}
                  />
                </div>
                <span className="text-xs font-bold">{percentageUsed}%</span>
              </div>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-400">Projected Final</span>
              <span className={`font-semibold ${percentageUsed > 80 ? 'text-neon-pink' : 'text-gray-100'}`}>
                ₹{Math.round((totalSpent / new Date().getDate()) * 30).toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between items-center text-sm pt-3 border-t border-white/5">
              <span className="text-gray-400">Smart Tip</span>
              <span className="text-xs text-neon-cyan italic">
                {percentageUsed > 80 
                  ? 'Slow down! You\'re running hot 🔥' 
                  : percentageUsed > 60 
                  ? 'Keep an eye on your spending 👀'
                  : 'You\'re crushing it! 🚀'}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
