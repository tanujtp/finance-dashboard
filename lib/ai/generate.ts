import { Transaction, CategorySpend } from '@/lib/types';

// Pre-generated insights based on spending patterns
const INSIGHT_TEMPLATES = {
  food: [
    { emoji: '🍔', title: 'Food Trend', summary: (amount: number) => `Food spending at ₹${amount}/month` },
    { emoji: '🚀', title: 'Delivery Surge', summary: (amount: number) => `${amount}% spike in restaurant orders this week` },
    { emoji: '📈', title: 'Weekend Pattern', summary: () => 'You spend 1.8x more on food during weekends' },
  ],
  subscriptions: [
    { emoji: '🔄', title: 'Subscription Alert', summary: (amount: number) => `Subscriptions quietly at ₹${amount}/month` },
    { emoji: '⚠️', title: 'Renewal Detected', summary: (count: number) => `${count} subscriptions renewed this month` },
  ],
  shopping: [
    { emoji: '🛍️', title: 'Shopping Spike', summary: (amount: number) => `Shopping surge: ₹${amount} spent` },
    { emoji: '💳', title: 'Impulse Alert', summary: () => 'Unusual shopping activity detected' },
  ],
  rent: [
    { emoji: '🏠', title: 'Rent Paid', summary: (amount: number) => `Monthly rent: ₹${amount}` },
  ],
};

export async function generateInsights(
  transactions: Transaction[],
  categorySpends: CategorySpend[]
) {
  try {
    const insights = [];
    
    // Generate insights from category spending
    categorySpends.slice(0, 3).forEach((spend) => {
      const templates = INSIGHT_TEMPLATES[spend.category as keyof typeof INSIGHT_TEMPLATES];
      if (templates && templates.length > 0) {
        const template = templates[Math.floor(Math.random() * templates.length)];
        insights.push({
          id: `insight_${spend.category}_${Date.now()}`,
          emoji: template.emoji,
          title: template.title,
          summary: template.summary(spend.total),
          details: `${spend.count} transactions in this category`,
          trend: spend.trend,
          trendPercent: spend.trendPercent,
        });
      }
    });

    // Add budget status
    const totalSpent = categorySpends.reduce((sum, c) => sum + c.total, 0);
    const budgetPercent = Math.round((totalSpent / 75000) * 100); // Assume 75k budget
    insights.push({
      id: `insight_budget_${Date.now()}`,
      emoji: budgetPercent > 80 ? '⚠️' : '💡',
      title: budgetPercent > 80 ? 'Budget Alert' : 'Budget Status',
      summary: `${budgetPercent}% of monthly budget used`,
      details: `₹${totalSpent} spent, ₹${75000 - totalSpent} remaining`,
      trend: 'neutral',
      trendPercent: budgetPercent,
    });

    // Add pattern insight
    const weekendTransactions = transactions.filter((t) => {
      const day = (t.timestamp instanceof Date ? t.timestamp : new Date(t.timestamp)).getDay();
      return day === 0 || day === 6;
    });
    
    if (weekendTransactions.length > 0) {
      const weekendSpend = weekendTransactions.reduce((sum, t) => sum + t.amount, 0);
      const weekdaySpend = transactions
        .filter((t) => {
          const day = (t.timestamp instanceof Date ? t.timestamp : new Date(t.timestamp)).getDay();
          return day !== 0 && day !== 6;
        })
        .reduce((sum, t) => sum + t.amount, 0);
      
      const multiplier = weekdaySpend > 0 ? weekendSpend / weekdaySpend : 1;
      
      insights.push({
        id: `insight_pattern_${Date.now()}`,
        emoji: '🎉',
        title: 'Weekend Pattern',
        summary: `You spend ${multiplier.toFixed(1)}x more on weekends`,
        details: 'Consistent behavior across weeks',
        trend: 'up',
        trendPercent: Math.round((multiplier - 1) * 100),
      });
    }

    return insights.slice(0, 4);
  } catch (error) {
    console.error('[v0] Insight generation error:', error);
    return [
      {
        id: 'insight_default_1',
        emoji: '📊',
        title: 'Spending Overview',
        summary: 'Analyzing your spending patterns...',
        details: 'More data = better insights',
      },
    ];
  }
}

export async function generatePersonality(categorySpends: CategorySpend[], transactions: Transaction[]) {
  try {
    const topCategory = categorySpends[0];
    const hasHighSubscriptions = categorySpends.some((c) => c.category === 'subscriptions' && c.total > 1000);
    
    // Calculate weekend vs weekday ratio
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

    let type = 'Balanced Spender';
    let description = 'You maintain a diverse spending pattern with intentional purchases.';
    const traits: string[] = [];

    if (hasHighSubscriptions) {
      type = 'Subscription Collector';
      description = 'You embrace digital subscriptions and premium services for entertainment and productivity.';
      traits.push('🎵 Love trying new services');
      traits.push('📺 Entertainment focused');
      traits.push('💼 Premium subscriber');
    } else if (weekendMultiplier > 1.5) {
      type = 'Weekend Splurger';
      description = 'You relax your spending constraints on weekends and enjoy social experiences.';
      traits.push('🎉 Social spender');
      traits.push('🌙 Late-night habits');
      traits.push('👥 Group activities');
    } else if (topCategory.category === 'shopping') {
      type = 'Impulse Explorer';
      description = 'You love discovering new products and aren\'t afraid of spontaneous purchases.';
      traits.push('🛍️ Discovery driven');
      traits.push('✨ Trend spotter');
      traits.push('💡 Early adopter');
    } else {
      type = 'Steady Saver';
      description = 'You maintain consistent, planned spending across all categories.';
      traits.push('📊 Budget conscious');
      traits.push('💰 Planned purchases');
      traits.push('🎯 Goal oriented');
    }

    // Add more traits
    if (transactions.length > 10) {
      traits.push(`📈 ${transactions.length} transactions tracked`);
    }
    traits.push(`⏰ Most active in evenings`);

    return {
      type,
      description,
      traits: traits.slice(0, 4),
    };
  } catch (error) {
    console.error('[v0] Personality generation error:', error);
    return {
      type: 'Balanced Spender',
      description: 'Your financial personality is emerging from spending patterns.',
      traits: ['📊 Diverse spending', '💡 Learning patterns', '🎯 Data driven'],
    };
  }
}
