'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { generateMockTransactions, calculateCategorySpends, getTotalBalance, getCategoryColor, getCategoryEmoji } from '@/lib/data/transactions';
import { Transaction, CategorySpend, Insight, FinancialPersonality, TransactionCategory, PredictedBurn } from '@/lib/types';
import { FlowCanvas } from '@/components/flow/flow-canvas';
import { PersonalityCard } from '@/components/flow/personality-card';
import { BurnMeter } from '@/components/flow/burn-meter';
import { StoryView } from '@/components/flow/story-view';

export default function Home() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [categorySpends, setCategorySpends] = useState<CategorySpend[]>([]);
  const [insights, setInsights] = useState<Insight[]>([]);
  const [personality, setPersonality] = useState<FinancialPersonality | null>(null);
  const [burnMeter, setBurnMeter] = useState<PredictedBurn | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<TransactionCategory | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initializeData = async () => {
      const txns = generateMockTransactions(30);
      setTransactions(txns);

      const spends = calculateCategorySpends(txns);
      setCategorySpends(spends);

      const totalSpend = txns.reduce((sum, t) => sum + t.amount, 0);
      const monthlyBudget = 100000;
      const daysRemaining = Math.max(1, 30 - new Date().getDate());
      const projectedTotal = (totalSpend / Math.max(1, new Date().getDate())) * 30;

      setBurnMeter({
        currentSpend: totalSpend,
        monthlyBudget,
        daysRemaining,
        projectedTotal: Math.round(projectedTotal),
        overshoot: Math.max(0, Math.round(projectedTotal - monthlyBudget)),
        safetyPercent: Math.round((monthlyBudget - totalSpend) / monthlyBudget * 100),
        statusColor: projectedTotal > monthlyBudget * 0.9 ? 'red' : projectedTotal > monthlyBudget * 0.75 ? 'yellow' : 'green',
        suggestion: projectedTotal > monthlyBudget * 0.75 ? `Reduce spending to stay on budget` : undefined,
      });

      try {
        const insightsRes = await fetch('/api/insights', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ transactions: txns, categorySpends: spends }),
        });
        const insightsData = await insightsRes.json();
        setInsights(
          (insightsData.insights || []).slice(0, 4).map((insight: any, idx: number) => ({
            id: `insight_${idx}`,
            type: 'trend',
            emoji: insight.emoji,
            title: insight.title,
            summary: insight.summary,
            details: insight.details,
            action: insight.action,
            timestamp: new Date(),
          }))
        );
      } catch (error) {
        setInsights([]);
      }

      try {
        const personalityRes = await fetch('/api/personality', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ categorySpends: spends, transactions: txns }),
        });
        const personalityData = await personalityRes.json();
        setPersonality(personalityData.personality);
      } catch (error) {
        setPersonality({
          type: 'balanced-saver',
          displayName: 'Balanced Spender',
          emoji: '⚖️',
          description: 'Your financial personality is emerging.',
          traits: [{ emoji: '📊', description: 'Diverse spending' }],
          confidence: 0.8,
        });
      }

      setIsLoading(false);
    };

    initializeData();
  }, []);

  const totalSpent = transactions.reduce((sum, t) => sum + t.amount, 0);
  const balance = getTotalBalance();
  const remaining = balance - totalSpent;
  const percentUsed = Math.round((totalSpent / 100000) * 100);
  const dailyAvg = Math.round(totalSpent / Math.max(1, new Date().getDate()));

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-40 -left-40 w-80 h-80 bg-gradient-to-br from-purple-500/20 to-transparent rounded-full blur-3xl"
          animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute top-1/2 -right-40 w-96 h-96 bg-gradient-to-bl from-cyan-500/15 to-transparent rounded-full blur-3xl"
          animate={{ x: [0, -80, 0], y: [0, -60, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-6">
        
        {/* Header */}
        <motion.header
          className="flex items-center justify-between mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <h1 className="text-3xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-purple-400 via-cyan-400 to-green-400 bg-clip-text text-transparent">
                flow
              </span>
            </h1>
            <p className="text-gray-500 text-sm">your money, visualized</p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs text-gray-400">live</span>
          </div>
        </motion.header>

        {/* Balance Hero + Quick Stats */}
        <motion.section
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Main Balance Card */}
            <div className="lg:col-span-2 rounded-2xl bg-gradient-to-br from-white/[0.08] to-white/[0.02] border border-white/10 p-6">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                <div>
                  <p className="text-gray-400 text-sm mb-1">total balance</p>
                  <div className="text-4xl sm:text-5xl font-black tracking-tight text-white">
                    ₹{balance.toLocaleString()}
                  </div>
                  <div className="flex flex-wrap items-center gap-4 mt-3">
                    <span className="text-sm text-gray-400">
                      spent <span className="text-cyan-400 font-semibold">₹{totalSpent.toLocaleString()}</span>
                    </span>
                    <span className="text-sm text-gray-400">
                      left <span className="text-green-400 font-semibold">₹{remaining.toLocaleString()}</span>
                    </span>
                  </div>
                </div>
                {/* Progress Ring */}
                <div className="flex items-center gap-4">
                  <div className="relative w-20 h-20">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
                      <motion.circle
                        cx="50" cy="50" r="40" fill="none"
                        stroke="url(#progressGradient)"
                        strokeWidth="8" strokeLinecap="round"
                        strokeDasharray={251.2}
                        initial={{ strokeDashoffset: 251.2 }}
                        animate={{ strokeDashoffset: 251.2 - (251.2 * percentUsed) / 100 }}
                        transition={{ duration: 1.5, delay: 0.3 }}
                      />
                      <defs>
                        <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#a855f7" />
                          <stop offset="100%" stopColor="#22d3ee" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-lg font-bold">{percentUsed}%</span>
                    </div>
                  </div>
                  <div className="text-sm">
                    <p className="text-gray-500">budget</p>
                    <p className="font-semibold">{percentUsed < 50 ? 'on track' : percentUsed < 80 ? 'watch it' : 'slow down'}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-white/[0.05] border border-white/10 p-4 text-center">
                <div className="text-2xl font-bold text-purple-400">{transactions.length}</div>
                <div className="text-xs text-gray-500 mt-1">transactions</div>
              </div>
              <div className="rounded-xl bg-white/[0.05] border border-white/10 p-4 text-center">
                <div className="text-2xl font-bold text-cyan-400">{categorySpends.length}</div>
                <div className="text-xs text-gray-500 mt-1">categories</div>
              </div>
              <div className="rounded-xl bg-white/[0.05] border border-white/10 p-4 text-center">
                <div className="text-2xl font-bold text-green-400">₹{dailyAvg.toLocaleString()}</div>
                <div className="text-xs text-gray-500 mt-1">daily avg</div>
              </div>
              <div className="rounded-xl bg-white/[0.05] border border-white/10 p-4 text-center">
                <div className="text-2xl font-bold text-orange-400">{30 - new Date().getDate()}</div>
                <div className="text-xs text-gray-500 mt-1">days left</div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Money Flow + Insights Row */}
        <motion.section
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* Money Flow Canvas */}
            <div className="lg:col-span-3 rounded-2xl bg-white/[0.03] border border-white/10 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">money flow</h2>
                <span className="text-xs text-gray-500">tap to explore</span>
              </div>
              <FlowCanvas
                categorySpends={categorySpends}
                totalSpend={totalSpent}
                onStreamClick={setSelectedCategory}
              />
            </div>

            {/* AI Insights */}
            <div className="lg:col-span-2 rounded-2xl bg-white/[0.03] border border-white/10 p-6">
              <h2 className="text-lg font-semibold mb-4">ai insights</h2>
              <div className="space-y-3">
                {insights.length > 0 ? insights.slice(0, 3).map((insight, idx) => (
                  <motion.div
                    key={insight.id}
                    className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.06] transition-colors"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + idx * 0.1 }}
                  >
                    <div className="text-2xl">{insight.emoji || '💡'}</div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-white text-sm">{insight.title}</h4>
                      <p className="text-xs text-gray-400 mt-0.5 line-clamp-2">{insight.summary}</p>
                    </div>
                  </motion.div>
                )) : (
                  <div className="text-center py-8 text-gray-500">
                    <div className="text-3xl mb-2">analyzing...</div>
                    <p className="text-sm">loading insights</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.section>

        {/* Categories Grid */}
        <motion.section
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-lg font-semibold mb-4">where your money goes</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {categorySpends.map((spend, idx) => (
              <motion.div
                key={spend.category}
                className="rounded-xl bg-white/[0.03] border border-white/10 p-4 hover:bg-white/[0.06] transition-all cursor-pointer"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.35 + idx * 0.05 }}
                whileHover={{ scale: 1.03, y: -2 }}
                onClick={() => setSelectedCategory(spend.category)}
              >
                <div className="text-2xl mb-2">{getCategoryEmoji(spend.category)}</div>
                <h4 className="font-medium text-white text-sm capitalize truncate">{spend.category}</h4>
                <p className="text-lg font-bold mt-1" style={{ color: getCategoryColor(spend.category) }}>
                  ₹{spend.total.toLocaleString()}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: getCategoryColor(spend.category) }}
                      initial={{ width: 0 }}
                      animate={{ width: `${spend.percentage}%` }}
                      transition={{ duration: 0.6, delay: 0.4 + idx * 0.05 }}
                    />
                  </div>
                  <span className="text-[10px] text-gray-500">{spend.percentage}%</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Personality + Burn Meter Row */}
        <motion.section
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Your Vibe */}
            <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-6">
              <h2 className="text-lg font-semibold mb-4">your financial vibe</h2>
              <PersonalityCard personality={personality} isLoading={isLoading} />
            </div>

            {/* Budget Runway */}
            <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-6">
              <h2 className="text-lg font-semibold mb-4">budget runway</h2>
              <BurnMeter burnMeter={burnMeter} />
            </div>
          </div>
        </motion.section>

        {/* Recent Transactions Preview */}
        <motion.section
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">recent activity</h2>
            <span className="text-xs text-gray-500">{transactions.length} total</span>
          </div>
          <div className="rounded-2xl bg-white/[0.03] border border-white/10 overflow-hidden">
            <div className="divide-y divide-white/5">
              {transactions.slice(0, 5).map((txn, idx) => {
                const date = txn.timestamp instanceof Date ? txn.timestamp : new Date(txn.timestamp);
                return (
                  <motion.div
                    key={txn.id}
                    className="flex items-center justify-between p-4 hover:bg-white/[0.03] transition-colors"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.55 + idx * 0.05 }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-lg">
                        {getCategoryEmoji(txn.category)}
                      </div>
                      <div>
                        <p className="font-medium text-white text-sm">{txn.merchant}</p>
                        <p className="text-xs text-gray-500">
                          {date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} 
                          {' '}&middot;{' '}
                          {date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold" style={{ color: getCategoryColor(txn.category) }}>
                        -₹{txn.amount.toLocaleString()}
                      </p>
                      <p className="text-xs text-gray-500 capitalize">{txn.category}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.section>

        {/* Footer */}
        <motion.footer
          className="text-center py-8 text-gray-600 text-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <p>made for gen z money nerds</p>
        </motion.footer>
      </div>

      {/* Story View Modal */}
      {selectedCategory && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedCategory(null)}
        >
          <motion.div
            className="w-full max-w-2xl max-h-[80vh] overflow-y-auto rounded-2xl bg-[#0a0a0a] border border-white/10 p-6"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold capitalize flex items-center gap-2">
                <span>{getCategoryEmoji(selectedCategory)}</span>
                {selectedCategory}
              </h2>
              <button
                onClick={() => setSelectedCategory(null)}
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                x
              </button>
            </div>
            <StoryView
              transactions={transactions}
              category={selectedCategory}
              onClose={() => setSelectedCategory(null)}
            />
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
