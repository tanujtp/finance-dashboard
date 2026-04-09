'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Insight } from '@/lib/types';

interface InsightChipsProps {
  insights: Insight[];
  isLoading?: boolean;
}

export function InsightChips({ insights, isLoading = false }: InsightChipsProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [displayedInsights, setDisplayedInsights] = useState<Insight[]>([]);

  useEffect(() => {
    // Stagger insight appearance
    const timer = setTimeout(() => {
      setDisplayedInsights(insights);
    }, 200);
    return () => clearTimeout(timer);
  }, [insights]);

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

  const chipVariants = {
    hidden: { opacity: 0, y: -20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 30,
      },
    },
  };

  return (
    <motion.div
      className="absolute top-8 right-8 max-w-sm space-y-3 z-20"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {isLoading && (
        <motion.div
          className="glass-card p-3 text-center"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="text-sm text-gray-400">Analyzing your spending...</div>
        </motion.div>
      )}

      {displayedInsights.map((insight, idx) => (
        <motion.div
          key={insight.id}
          variants={chipVariants}
          className="group"
          onHoverStart={() => setExpandedId(insight.id)}
          onHoverEnd={() => setExpandedId(null)}
        >
          <motion.div
            className="glass-card p-3 cursor-pointer transition-all"
            animate={{
              scale: expandedId === insight.id ? 1.02 : 1,
              boxShadow:
                expandedId === insight.id
                  ? '0 0 20px rgba(182, 109, 255, 0.3)'
                  : '0 0 10px rgba(0, 0, 0, 0.3)',
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {/* Collapsed state */}
            {expandedId !== insight.id && (
              <motion.div
                className="flex items-start gap-2 text-sm"
                exit={{ opacity: 0 }}
              >
                <div className="text-lg flex-shrink-0">{insight.emoji || '💡'}</div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-gray-100 truncate">{insight.title}</div>
                  <div className="text-xs text-gray-400 line-clamp-2">{insight.summary}</div>
                </div>
              </motion.div>
            )}

            {/* Expanded state */}
            {expandedId === insight.id && (
              <motion.div
                className="space-y-2 text-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-start gap-2">
                  <div className="text-lg flex-shrink-0">{insight.emoji || '💡'}</div>
                  <div className="flex-1">
                    <div className="font-semibold text-gray-100">{insight.title}</div>
                    <div className="text-xs text-gray-300 mt-1">{insight.summary}</div>
                  </div>
                </div>

                {insight.details && (
                  <div className="pt-2 border-t border-white/10">
                    <div className="text-xs text-gray-400">{insight.details}</div>
                  </div>
                )}

                {insight.action && (
                  <motion.div
                    className="pt-2 border-t border-white/10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                  >
                    <div className="text-xs font-semibold text-neon-lime">
                      💡 {insight.action}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}

            {/* Animated pulse indicator */}
            {idx === 0 && !expandedId && (
              <motion.div
                className="absolute top-1 right-1 w-2 h-2 rounded-full bg-neon-cyan"
                animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            )}
          </motion.div>
        </motion.div>
      ))}
    </motion.div>
  );
}
