import { Transaction, TransactionCategory, CategorySpend } from '../types';

const MERCHANTS = {
  [TransactionCategory.FOOD]: [
    'Swiggy',
    'Zomato',
    'Dominos',
    'McDonald\'s',
    'Starbucks',
    'Cafe Coffee Day',
    'Subway',
    'FreshMenus',
  ],
  [TransactionCategory.RENT]: ['Landlord', 'Housing Society'],
  [TransactionCategory.SUBSCRIPTIONS]: [
    'Netflix',
    'Spotify',
    'YouTube Premium',
    'Amazon Prime',
    'Disney+ Hotstar',
    'Adobe Creative Cloud',
  ],
  [TransactionCategory.SHOPPING]: [
    'Amazon',
    'Flipkart',
    'H&M',
    'Myntra',
    'Nike Store',
    'Apple Store',
  ],
  [TransactionCategory.ENTERTAINMENT]: [
    'BookMyShow',
    'PVR Cinemas',
    'Gaming Store',
    'Skill Gaming',
  ],
  [TransactionCategory.UTILITIES]: [
    'Electricity Board',
    'Water Supply',
    'Internet Provider',
    'Mobile Recharge',
  ],
  [TransactionCategory.OTHER]: ['Generic Merchant', 'ATM Withdrawal'],
};

const CATEGORY_COLORS = {
  [TransactionCategory.FOOD]: '#ff6b6b',
  [TransactionCategory.RENT]: '#4ecdc4',
  [TransactionCategory.SUBSCRIPTIONS]: '#ffe66d',
  [TransactionCategory.SHOPPING]: '#95e1d3',
  [TransactionCategory.ENTERTAINMENT]: '#c7b3d5',
  [TransactionCategory.UTILITIES]: '#a8e6cf',
  [TransactionCategory.OTHER]: '#ffd3b6',
};

const CATEGORY_EMOJIS = {
  [TransactionCategory.FOOD]: '🍔',
  [TransactionCategory.RENT]: '🏠',
  [TransactionCategory.SUBSCRIPTIONS]: '🔄',
  [TransactionCategory.SHOPPING]: '🛍️',
  [TransactionCategory.ENTERTAINMENT]: '🎬',
  [TransactionCategory.UTILITIES]: '💡',
  [TransactionCategory.OTHER]: '📦',
};

function getRandomMerchant(category: TransactionCategory): string {
  const merchants = MERCHANTS[category] || MERCHANTS[TransactionCategory.OTHER];
  return merchants[Math.floor(Math.random() * merchants.length)];
}

function getRandomAmount(category: TransactionCategory): number {
  const ranges: Record<TransactionCategory, [number, number]> = {
    [TransactionCategory.FOOD]: [150, 800],
    [TransactionCategory.RENT]: [15000, 25000],
    [TransactionCategory.SUBSCRIPTIONS]: [99, 999],
    [TransactionCategory.SHOPPING]: [500, 5000],
    [TransactionCategory.ENTERTAINMENT]: [200, 1500],
    [TransactionCategory.UTILITIES]: [100, 2000],
    [TransactionCategory.OTHER]: [50, 1000],
  };

  const [min, max] = ranges[category] || [100, 1000];
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateTransactionId(): string {
  return `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function generateMockTransactions(daysBack: number = 30): Transaction[] {
  const transactions: Transaction[] = [];
  const now = new Date();
  const categories = Object.values(TransactionCategory);

  // Daily transactions with realistic patterns
  for (let day = daysBack; day >= 0; day--) {
    const date = new Date(now);
    date.setDate(date.getDate() - day);
    const dayOfWeek = date.getDay();
    const dayOfMonth = date.getDate();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

    // Rent - Commented out to focus on other spending patterns
    // if (dayOfMonth === 1) {
    //   const rentDate = new Date(date);
    //   rentDate.setHours(9, 0);
    //   transactions.push({...});
    // }

    // Utilities - Random days
    if (dayOfMonth % 7 === 1 && Math.random() > 0.5) {
      const utilDate = new Date(date);
      utilDate.setHours(10 + Math.floor(Math.random() * 5), Math.floor(Math.random() * 60));
      transactions.push({
        id: generateTransactionId(),
        amount: getRandomAmount(TransactionCategory.UTILITIES),
        category: TransactionCategory.UTILITIES,
        merchant: getRandomMerchant(TransactionCategory.UTILITIES),
        timestamp: utilDate,
        description: `Utility payment`,
        tags: ['routine'],
      });
    }

    // Subscriptions - Specific days
    if ([1, 15].includes(dayOfMonth)) {
      const subDate = new Date(date);
      subDate.setHours(2, 30);
      for (let i = 0; i < Math.floor(Math.random() * 2) + 1; i++) {
        transactions.push({
          id: generateTransactionId(),
          amount: getRandomAmount(TransactionCategory.SUBSCRIPTIONS),
          category: TransactionCategory.SUBSCRIPTIONS,
          merchant: getRandomMerchant(TransactionCategory.SUBSCRIPTIONS),
          timestamp: new Date(subDate.getTime() + i * 3600000),
          description: `Subscription renewal`,
          tags: ['routine', 'recurring'],
        });
      }
    }

    // Food - Multiple times per day, especially on weekends
    const foodTransactionsToday = isWeekend ? Math.floor(Math.random() * 2) + 2 : Math.random() > 0.6 ? 1 : 0;
    for (let i = 0; i < foodTransactionsToday; i++) {
      const foodDate = new Date(date);
      const hour = isWeekend
        ? [8, 12, 15, 19, 21][Math.floor(Math.random() * 5)]
        : [7, 12, 19][Math.floor(Math.random() * 3)];
      foodDate.setHours(hour + Math.floor(Math.random() * 2), Math.floor(Math.random() * 60));

      transactions.push({
        id: generateTransactionId(),
        amount: getRandomAmount(TransactionCategory.FOOD),
        category: TransactionCategory.FOOD,
        merchant: getRandomMerchant(TransactionCategory.FOOD),
        timestamp: foodDate,
        description: `Food purchase`,
        tags: [isWeekend ? 'social' : 'routine'],
      });
    }

    // Shopping - More on weekends and weekday evenings
    if (Math.random() > (isWeekend ? 0.5 : 0.85)) {
      const shoppingDate = new Date(date);
      shoppingDate.setHours(isWeekend ? 14 + Math.floor(Math.random() * 8) : 19 + Math.floor(Math.random() * 5), Math.floor(Math.random() * 60));

      transactions.push({
        id: generateTransactionId(),
        amount: getRandomAmount(TransactionCategory.SHOPPING),
        category: TransactionCategory.SHOPPING,
        merchant: getRandomMerchant(TransactionCategory.SHOPPING),
        timestamp: shoppingDate,
        description: `Purchase`,
        tags: [Math.random() > 0.5 ? 'impulse' : 'routine'],
      });
    }

    // Entertainment - Weekends and evenings
    if (isWeekend && Math.random() > 0.6) {
      const entertDate = new Date(date);
      entertDate.setHours(18 + Math.floor(Math.random() * 6), Math.floor(Math.random() * 60));

      transactions.push({
        id: generateTransactionId(),
        amount: getRandomAmount(TransactionCategory.ENTERTAINMENT),
        category: TransactionCategory.ENTERTAINMENT,
        merchant: getRandomMerchant(TransactionCategory.ENTERTAINMENT),
        timestamp: entertDate,
        description: `Entertainment`,
        tags: ['social', 'weekend'],
      });
    }

    // Random other transactions
    if (Math.random() > 0.85) {
      const otherDate = new Date(date);
      otherDate.setHours(Math.floor(Math.random() * 24), Math.floor(Math.random() * 60));

      transactions.push({
        id: generateTransactionId(),
        amount: getRandomAmount(TransactionCategory.OTHER),
        category: TransactionCategory.OTHER,
        merchant: getRandomMerchant(TransactionCategory.OTHER),
        timestamp: otherDate,
        description: `Transaction`,
        tags: ['other'],
      });
    }
  }

  // Sort by date descending
  return transactions.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
}

export function calculateCategorySpends(transactions: Transaction[]): CategorySpend[] {
  const categoryTotals: Record<TransactionCategory, number[]> = {} as Record<
    TransactionCategory,
    number[]
  >;

  // Initialize
  Object.values(TransactionCategory).forEach((cat) => {
    categoryTotals[cat] = [];
  });

  // Aggregate by category
  transactions.forEach((txn) => {
    categoryTotals[txn.category].push(txn.amount);
  });

  // Calculate totals and trends
  const currentTotal = transactions.reduce((sum, t) => sum + t.amount, 0);

  const categorySpends = Object.entries(categoryTotals)
    .filter(([_, amounts]) => amounts.length > 0)
    .map(([category, amounts]) => {
      const total = amounts.reduce((a, b) => a + b, 0);
      const thisMonthTotal = total;
      const previousMonthTotal = total * 0.85; // Simulated 15% increase trend

      return {
        category: category as TransactionCategory,
        total,
        count: amounts.length,
        percentage: Math.round((total / currentTotal) * 100),
        trend: thisMonthTotal > previousMonthTotal ? 'up' : 'down',
        trendPercent: Math.round(
          ((thisMonthTotal - previousMonthTotal) / previousMonthTotal) * 100
        ),
      };
    })
    .sort((a, b) => b.total - a.total);

  return categorySpends;
}

export function getTotalBalance(): number {
  return 50000; // Fixed balance for demo
}

export function getCategoryColor(category: TransactionCategory): string {
  return CATEGORY_COLORS[category] || '#808080';
}

export function getCategoryEmoji(category: TransactionCategory): string {
  return CATEGORY_EMOJIS[category] || '📦';
}
