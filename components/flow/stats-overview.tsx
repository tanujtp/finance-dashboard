'use client';

import { motion } from 'framer-motion';
import { CategorySpend, Transaction } from '@/lib/types';

interface StatsOverviewProps {
  transactions: Transaction[];
  categorySpends: CategorySpend[];
  totalBalance: number;
  totalSpent: number;
}

export function StatsOverview({
  transactions,
  categorySpends,
  totalBalance,
  totalSpent,
}: StatsOverviewProps) {
  const budgetRemaining = Math.max(0, 75000 - totalSpent);
  const daysInMonth = 30;
  const currentDay = new Date().getDate();
  const daysRemaining = Math.max(0, daysInMonth - currentDay);
  const avgDailySpend = totalSpent / currentDay;
  const projectedMonthlySpend = avgDailySpend * daysInMonth;

  // Weekend vs weekday analysis
  const weekendTxns = transactions.filter((t) => {
    const day = (t.timestamp instanceof Date ? t.timestamp : new Date(t.timestamp)).getDay();
    return day === 0 || day === 6;
  });
  const weekdayTxns = transactions.filter((t) => {
    const day = (t.timestamp instanceof Date ? t.timestamp : new Date(t.timestamp)).getDay();
    return day !== 0 && day !== 6;
  });

  const weekendSpend = weekendTxns.reduce((sum, t) => sum + t.amount, 0);
  const weekdaySpend = weekdayTxns.reduce((sum, t) => sum + t.amount, 0);
  const weekendMultiplier = weekdaySpend > 0 ? weekendSpend / weekdaySpend : 1;

  const topCategory = categorySpends[0];
  const highestTransaction = transactions.length > 0 
    ? transactions.reduce((prev, current) =>
        prev.amount > current.amount ? prev : current
      )
    : null;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 30,
      },
    },
  };

  const StatCard = ({
    icon,
    label,
    value,
    detail,
    trend,
    color = 'neon-cyan',
  }: {
    icon: string;
    label: string;
    value: string;
    detail?: string;
    trend?: 'up' | 'down';
    color?: string;
  }) => (
    <motion.div
      className="glass-card p-4 rounded-lg space-y-2"
      variants={cardVariants}
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs text-gray-400 mb-1">{label}</div>
          <div className={`text-2xl font-bold text-${color}`}>{value}</div>
          {detail && <div className="text-xs text-gray-500 mt-1">{detail}</div>}
        </div>
        <div className="text-2xl">{icon}</div>
      </div>
      {trend && (
        <div className={`text-xs font-semibold ${trend === 'up' ? 'text-neon-pink' : 'text-neon-lime'}`}>
          {trend === 'up' ? '↑' : '↓'} {trend}
        </div>
      )}
    </motion.div>
  );

  return (
    <motion.div
      className="space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Key Metrics */}
      <div>
        <h3 className="text-sm font-semibold text-gray-100 mb-3">Key Metrics</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <StatCard
            icon="💰"
            label="Available"
            value={`₹${budgetRemaining.toLocaleString()}`}
            detail={`of ₹75,000 budget`}
            color="neon-lime"
          />
          <StatCard
            icon="📊"
            label="Daily Average"
            value={`₹${Math.round(avgDailySpend).toLocaleString()}`}
            detail={`${currentDay} days tracked`}
            color="neon-cyan"
          />
          <StatCard
            icon="🎯"
            label="Projected"
            value={`₹${Math.round(projectedMonthlySpend).toLocaleString()}`}
            detail={`if trend continues`}
            trend={projectedMonthlySpend > 75000 ? 'up' : 'down'}
            color="neon-purple"
          />
          <StatCard
            icon="🎉"
            label="Weekend Ratio"
            value={`${weekendMultiplier.toFixed(1)}x`}
            detail={`higher than weekdays`}
            color="neon-pink"
          />
        </div>
      </div>

      {/* Detailed Insights */}
      <div>
        <h3 className="text-sm font-semibold text-gray-100 mb-3">Quick Insights</h3>
        <div className="grid grid-cols-2 gap-3">
          <motion.div
            className="glass-card p-4 rounded-lg"
            variants={cardVariants}
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex items-center gap-3">
              <div className="text-2xl">{topCategory?.category === 'food' ? '🍔' : topCategory?.category === 'shopping' ? '🛍️' : '📦'}</div>
              <div>
                <div className="text-xs text-gray-400">Top Category</div>
                <div className="font-semibold text-gray-100 capitalize">{topCategory?.category}</div>
                <div className="text-xs text-neon-cyan">₹{topCategory?.total.toLocaleString()}</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="glass-card p-4 rounded-lg"
            variants={cardVariants}
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex items-center gap-3">
              <div className="text-2xl">💸</div>
              <div>
                <div className="text-xs text-gray-400">Largest Purchase</div>
                <div className="font-semibold text-gray-100">{highestTransaction?.merchant || 'N/A'}</div>
                <div className="text-xs text-neon-purple">₹{highestTransaction ? highestTransaction.amount.toLocaleString() : '0'}</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="glass-card p-4 rounded-lg"
            variants={cardVariants}
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex items-center gap-3">
              <div className="text-2xl">📅</div>
              <div>
                <div className="text-xs text-gray-400">Days Remaining</div>
                <div className="font-semibold text-gray-100">{daysRemaining} days</div>
                <div className="text-xs text-neon-lime">Daily budget: ₹{Math.round(budgetRemaining / Math.max(1, daysRemaining))}</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="glass-card p-4 rounded-lg"
            variants={cardVariants}
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex items-center gap-3">
              <div className="text-2xl">📈</div>
              <div>
                <div className="text-xs text-gray-400">Transactions</div>
                <div className="font-semibold text-gray-100">{transactions.length}</div>
                <div className="text-xs text-neon-cyan">
                  {categorySpends.length} categories tracked
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
