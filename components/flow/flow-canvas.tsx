'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { CategorySpend, TransactionCategory } from '@/lib/types';
import { getCategoryColor, getCategoryEmoji } from '@/lib/data/transactions';

interface FlowCanvasProps {
  categorySpends: CategorySpend[];
  totalSpend: number;
  onStreamClick: (category: TransactionCategory) => void;
}

export function FlowCanvas({ categorySpends, totalSpend, onStreamClick }: FlowCanvasProps) {
  const [hoveredCategory, setHoveredCategory] = useState<TransactionCategory | null>(null);

  const getStreamData = (spend: CategorySpend) => {
    const percentage = totalSpend > 0 ? (spend.total / totalSpend) * 100 : 0;
    const width = Math.max(3, Math.min(10, (percentage / 100) * 15));
    const duration = Math.max(3, 10 - Math.min(spend.count, 8));
    return { percentage, width, duration };
  };

  if (categorySpends.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-gray-500">
        <div className="text-4xl mb-3">📊</div>
        <p className="text-sm">no data yet</p>
      </div>
    );
  }

  return (
    <div className="relative w-full flex flex-col items-center justify-center">
      {/* SVG Canvas */}
      <svg
        viewBox="0 0 400 400"
        className="w-full max-w-md h-72"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Define gradients */}
        <defs>
          {categorySpends.map((spend) => (
            <linearGradient
              key={`gradient-${spend.category}`}
              id={`gradient-${spend.category}`}
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop
                offset="0%"
                stopColor={getCategoryColor(spend.category)}
                stopOpacity="0.8"
              />
              <stop
                offset="100%"
                stopColor={getCategoryColor(spend.category)}
                stopOpacity="0.2"
              />
            </linearGradient>
          ))}
        </defs>

        {/* Central circle (origin) */}
        <circle cx="200" cy="200" r="20" fill="url(#centerGradient)" />
        <defs>
          <radialGradient id="centerGradient">
            <stop offset="0%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#6366f1" />
          </radialGradient>
        </defs>

        {/* Flowing streams */}
        {categorySpends.slice(0, 6).map((spend, idx) => {
          const angle = (idx / 6) * Math.PI * 2 - Math.PI / 2;
          const endX = 200 + Math.cos(angle) * 140;
          const endY = 200 + Math.sin(angle) * 140;
          const { width, duration } = getStreamData(spend);
          const isHovered = hoveredCategory === spend.category;

          return (
            <g key={spend.category}>
              {/* Animated flow path */}
              <motion.path
                d={`M 200 200 Q ${200 + (endX - 200) * 0.5} ${200 + (endY - 200) * 0.3} ${endX} ${endY}`}
                stroke={`url(#gradient-${spend.category})`}
                strokeWidth={width}
                fill="none"
                strokeLinecap="round"
                strokeDasharray={20}
                initial={{
                  strokeDashoffset: 0,
                }}
                animate={{
                  strokeDashoffset: isHovered ? 0 : -40,
                }}
                transition={{
                  duration,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                onMouseEnter={() => setHoveredCategory(spend.category)}
                onMouseLeave={() => setHoveredCategory(null)}
                style={{ cursor: 'pointer' }}
                onClick={() => onStreamClick(spend.category)}
              />

              {/* Hover indicator circle */}
              {isHovered && (
                <motion.circle
                  cx={endX}
                  cy={endY}
                  r={isHovered ? 20 : 10}
                  fill="none"
                  stroke={getCategoryColor(spend.category)}
                  strokeWidth="2"
                  animate={{ r: [15, 25], opacity: [1, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                />
              )}

              {/* End node */}
              <motion.circle
                cx={endX}
                cy={endY}
                r={isHovered ? 8 : 6}
                fill={getCategoryColor(spend.category)}
                animate={{
                  r: isHovered ? 8 : 6,
                  boxShadow: isHovered ? '0 0 15px currentColor' : 'none',
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                onMouseEnter={() => setHoveredCategory(spend.category)}
                onMouseLeave={() => setHoveredCategory(null)}
              />
            </g>
          );
        })}
      </svg>

      {/* Hover details card */}
      {hoveredCategory && (
        <motion.div
          className="mt-4 p-4 rounded-xl bg-white/5 border border-white/10"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
        >
          {categorySpends.map((spend) => {
            if (spend.category !== hoveredCategory) return null;
            return (
              <div key={spend.category} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{getCategoryEmoji(spend.category)}</span>
                  <div>
                    <h3 className="font-semibold text-white capitalize">{spend.category}</h3>
                    <p className="text-xs text-gray-500">{spend.count} transactions</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-lg" style={{ color: getCategoryColor(spend.category) }}>
                    ₹{spend.total.toLocaleString()}
                  </div>
                  <div className="text-xs text-gray-500">{spend.percentage}% of total</div>
                </div>
              </div>
            );
          })}
        </motion.div>
      )}
    </div>
  );
}
