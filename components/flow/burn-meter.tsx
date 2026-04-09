'use client';

import { motion } from 'framer-motion';
import { PredictedBurn } from '@/lib/types';

interface BurnMeterProps {
  burnMeter: PredictedBurn | null;
}

export function BurnMeter({ burnMeter }: BurnMeterProps) {
  if (!burnMeter) {
    return (
      <div className="space-y-3">
        <div className="h-3 bg-white/10 rounded-full animate-pulse" />
        <div className="h-4 w-24 bg-white/5 rounded animate-pulse" />
      </div>
    );
  }

  const getBarColor = () => {
    if (burnMeter.statusColor === 'green') return 'bg-gradient-to-r from-green-500 to-cyan-500';
    if (burnMeter.statusColor === 'yellow') return 'bg-gradient-to-r from-yellow-500 to-orange-500';
    return 'bg-gradient-to-r from-pink-500 to-red-500';
  };

  const getStatusEmoji = () => {
    if (burnMeter.statusColor === 'green') return '✅';
    if (burnMeter.statusColor === 'yellow') return '⚠️';
    return '🔥';
  };

  const percentUsed = Math.min(100, Math.round((burnMeter.currentSpend / burnMeter.monthlyBudget) * 100));

  return (
    <div className="space-y-4">
      {/* Progress bar */}
      <div>
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-white font-medium">₹{burnMeter.currentSpend.toLocaleString()}</span>
          <span className="text-gray-500">of ₹{burnMeter.monthlyBudget.toLocaleString()}</span>
        </div>
        <div className="h-3 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className={`h-full ${getBarColor()} rounded-full`}
            initial={{ width: 0 }}
            animate={{ width: `${percentUsed}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Stats row */}
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2">
          <span>{getStatusEmoji()}</span>
          <span className="text-gray-400">{percentUsed}% used</span>
        </div>
        <span className="text-gray-500">{burnMeter.daysRemaining} days left</span>
      </div>

      {/* Warning if overspending */}
      {burnMeter.overshoot > 0 && (
        <motion.p
          className="text-xs text-orange-400 bg-orange-500/10 px-3 py-2 rounded-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          projected overshoot: ₹{burnMeter.overshoot.toLocaleString()}
        </motion.p>
      )}
    </div>
  );
}
