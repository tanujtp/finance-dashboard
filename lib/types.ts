// Transaction Types
export enum TransactionCategory {
  FOOD = 'food',
  RENT = 'rent',
  SUBSCRIPTIONS = 'subscriptions',
  SHOPPING = 'shopping',
  ENTERTAINMENT = 'entertainment',
  UTILITIES = 'utilities',
  OTHER = 'other',
}

export interface Transaction {
  id: string;
  amount: number;
  category: TransactionCategory;
  merchant: string;
  timestamp: Date;
  description: string;
  tags?: string[]; // 'impulse', 'routine', 'social', etc.
}

export interface CategorySpend {
  category: TransactionCategory;
  total: number;
  count: number;
  percentage: number;
  trend: 'up' | 'down' | 'stable';
  trendPercent: number;
}

export interface Insight {
  id: string;
  type: 'trend' | 'anomaly' | 'pattern' | 'suggestion';
  emoji?: string;
  title: string;
  summary: string;
  details?: string;
  action?: string;
  timestamp: Date;
}

export interface PersonalityTrait {
  name: string;
  description: string;
  context?: string;
}

export interface FinancialPersonality {
  type: 'impulse-explorer' | 'weekend-splurger' | 'steady-saver' | 'subscription-collector';
  displayName: string;
  emoji: string;
  traits: PersonalityTrait[];
  confidence: number;
}

export interface PredictedBurn {
  currentSpend: number;
  monthlyBudget: number;
  daysRemaining: number;
  projectedTotal: number;
  overshoot: number;
  safetyPercent: number;
  statusColor: 'green' | 'yellow' | 'red';
  suggestion?: string;
}

export interface FinanceState {
  transactions: Transaction[];
  categorySpends: CategorySpend[];
  insights: Insight[];
  personality: FinancialPersonality | null;
  burnMeter: PredictedBurn | null;
  totalBalance: number;
}
