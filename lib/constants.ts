export const SUBSCRIPTION_TIERS = {
  free: {
    name: 'free' as const,
    price: 0,
    features: [
      'Basic AI spending analysis',
      'Limited challenge participation',
      'Basic progress tracking',
      '3 AI insights per month',
    ],
    limits: {
      aiAnalysisPerMonth: 3,
      challengesPerMonth: 2,
      sharesPerMonth: 5,
    },
  },
  premium: {
    name: 'premium' as const,
    price: 5,
    features: [
      'Advanced AI insights',
      'Unlimited challenges',
      'Enhanced sharing features',
      'Priority support',
      'Custom goal setting',
      'Detailed analytics',
    ],
    limits: {
      aiAnalysisPerMonth: -1, // unlimited
      challengesPerMonth: -1, // unlimited
      sharesPerMonth: -1, // unlimited
    },
  },
};

export const SPENDING_CATEGORIES = [
  'Food & Dining',
  'Shopping',
  'Entertainment',
  'Transportation',
  'Bills & Utilities',
  'Healthcare',
  'Education',
  'Travel',
  'Subscriptions',
  'Other',
];

export const EMOTIONAL_TRIGGERS = [
  'Stress',
  'Boredom',
  'Happiness',
  'Sadness',
  'Anxiety',
  'Social Pressure',
  'FOMO',
  'Celebration',
  'Comfort',
  'Impulse',
];

export const CHALLENGE_TYPES = [
  {
    id: 'no-spend',
    name: 'No-Spend Challenge',
    description: 'Avoid unnecessary purchases for a set period',
    duration: 7,
    difficulty: 'Medium',
  },
  {
    id: 'budget-tracker',
    name: 'Budget Tracker',
    description: 'Stay within your monthly budget',
    duration: 30,
    difficulty: 'Easy',
  },
  {
    id: 'mindful-spending',
    name: 'Mindful Spending',
    description: 'Pause and reflect before each purchase',
    duration: 14,
    difficulty: 'Hard',
  },
  {
    id: 'savings-goal',
    name: 'Savings Goal',
    description: 'Save a specific amount within the timeframe',
    duration: 30,
    difficulty: 'Medium',
  },
];
