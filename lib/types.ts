export interface User {
  userId: string;
  farcasterId: string;
  creationDate: Date;
  subscriptionTier: 'free' | 'premium';
  linkedAccounts: string[];
}

export interface SpendingEntry {
  entryId: string;
  userId: string;
  amount: number;
  category: string;
  timestamp: Date;
  notes?: string;
  emotionalTrigger?: string;
  aiAnalysis?: string;
}

export interface Challenge {
  challengeId: string;
  name: string;
  description: string;
  startDate: Date;
  endDate: Date;
  type: 'individual' | 'group';
  goal: string;
}

export interface UserChallenge {
  userChallengeId: string;
  userId: string;
  challengeId: string;
  progress: number;
  completionStatus: 'active' | 'completed' | 'failed';
}

export interface AIInsight {
  id: string;
  userId: string;
  analysis: string;
  triggers: string[];
  suggestions: string[];
  confidence: number;
  createdAt: Date;
}

export interface SubscriptionTier {
  name: 'free' | 'premium';
  price: number;
  features: string[];
  limits: {
    aiAnalysisPerMonth: number;
    challengesPerMonth: number;
    sharesPerMonth: number;
  };
}
