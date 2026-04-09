'use client';

import { motion } from 'framer-motion';

interface AchievementBadgeProps {
  icon: string;
  label: string;
  value: string;
  delay?: number;
}

function AchievementBadge({ icon, label, value, delay = 0 }: AchievementBadgeProps) {
  return (
    <motion.div
      className="glass-card p-3 rounded-lg text-center"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, type: 'spring', stiffness: 300, damping: 30 }}
      whileHover={{ scale: 1.05 }}
    >
      <motion.div
        className="text-2xl mb-1"
        animate={{ rotate: [0, 5, -5, 0] }}
        transition={{ duration: 3, repeat: Infinity, delay }}
      >
        {icon}
      </motion.div>
      <div className="text-xs text-gray-400">{label}</div>
      <div className="text-sm font-bold text-neon-cyan">{value}</div>
    </motion.div>
  );
}

interface AchievementsProps {
  transactions: any[];
  categorySpends: any[];
  totalSpent: number;
}

export function Achievements({ transactions, categorySpends, totalSpent }: AchievementsProps) {
  const achievementList = [];

  // Check milestone achievements
  if (transactions.length >= 30) {
    achievementList.push({ icon: '📊', label: 'Tracker', value: 'Active' });
  }

  if (categorySpends.length >= 5) {
    achievementList.push({ icon: '🎯', label: 'Diverse', value: `${categorySpends.length} cats` });
  }

  if (totalSpent < 75000) {
    const remaining = 75000 - totalSpent;
    const percent = Math.round((remaining / 75000) * 100);
    if (percent > 50) {
      achievementList.push({ icon: '💰', label: 'Saver', value: `${percent}% left` });
    }
  }

  const weekendTxns = transactions.filter((t) => {
    const day = (t.timestamp instanceof Date ? t.timestamp : new Date(t.timestamp)).getDay();
    return day === 0 || day === 6;
  });

  if (weekendTxns.length > 0) {
    achievementList.push({ icon: '🎉', label: 'Social', value: `${weekendTxns.length} txns` });
  }

  const consistentDays = new Set(
    transactions.map((t) => {
      const d = t.timestamp instanceof Date ? t.timestamp : new Date(t.timestamp);
      return d.toDateString();
    })
  ).size;

  if (consistentDays >= 15) {
    achievementList.push({ icon: '🔥', label: 'Streak', value: `${consistentDays} days` });
  }

  if (achievementList.length === 0) {
    achievementList.push(
      { icon: '🚀', label: 'Getting', value: 'Started' },
      { icon: '📈', label: 'Track', value: 'More' }
    );
  }

  return (
    <motion.div
      className="space-y-3"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ staggerChildren: 0.1, delayChildren: 0.3 }}
    >
      <h3 className="text-sm font-semibold text-gray-100">Achievements</h3>
      <div className="grid grid-cols-3 gap-2">
        {achievementList.slice(0, 6).map((achievement, idx) => (
          <AchievementBadge
            key={idx}
            icon={achievement.icon}
            label={achievement.label}
            value={achievement.value}
            delay={idx * 0.1}
          />
        ))}
      </div>
    </motion.div>
  );
}
