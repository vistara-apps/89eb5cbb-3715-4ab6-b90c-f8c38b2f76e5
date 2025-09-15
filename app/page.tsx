'use client';

import { useState, useEffect } from 'react';
import { NavHeader } from '@/components/NavHeader';
import { InsightCard } from '@/components/InsightCard';
import { ProgressChart } from '@/components/ProgressChart';
import { ChallengeCard } from '@/components/ChallengeCard';
import { SocialShareButton } from '@/components/SocialShareButton';
import { SpendingEntryForm } from '@/components/SpendingEntryForm';
import { formatCurrency } from '@/lib/utils';
import { TrendingUp, DollarSign, Target, Brain } from 'lucide-react';

// Mock data for demonstration
const mockSpendingData = [
  { name: 'Mon', value: 45 },
  { name: 'Tue', value: 23 },
  { name: 'Wed', value: 78 },
  { name: 'Thu', value: 34 },
  { name: 'Fri', value: 89 },
  { name: 'Sat', value: 156 },
  { name: 'Sun', value: 67 },
];

const mockChallenges = [
  {
    id: '1',
    name: 'No-Spend Weekend',
    description: 'Avoid unnecessary purchases this weekend',
    startDate: new Date('2024-01-15'),
    endDate: new Date('2024-01-17'),
    type: 'individual' as const,
    goal: 'Save $100',
    progress: 75,
    target: 100,
  },
  {
    id: '2',
    name: 'Mindful Spending',
    description: 'Pause and reflect before each purchase',
    startDate: new Date('2024-01-10'),
    endDate: new Date('2024-01-24'),
    type: 'group' as const,
    goal: 'Complete 14 days of mindful spending',
    progress: 8,
    target: 14,
  },
];

export default function HomePage() {
  const [totalSpent, setTotalSpent] = useState(492);
  const [weeklyBudget] = useState(500);
  const [spendingEntries, setSpendingEntries] = useState(mockSpendingData);

  const budgetProgress = (totalSpent / weeklyBudget) * 100;
  const isOverBudget = totalSpent > weeklyBudget;

  const handleAddSpendingEntry = (entry: {
    amount: number;
    category: string;
    notes?: string;
    emotionalTrigger?: string;
  }) => {
    console.log('New spending entry:', entry);
    setTotalSpent(prev => prev + entry.amount);
    
    // Add to chart data (simplified)
    const today = new Date().toLocaleDateString('en-US', { weekday: 'short' });
    setSpendingEntries(prev => 
      prev.map(item => 
        item.name === today 
          ? { ...item, value: item.value + entry.amount }
          : item
      )
    );
  };

  const handleJoinChallenge = (challengeId: string) => {
    console.log('Joining challenge:', challengeId);
    // Implement challenge joining logic
  };

  const handleViewChallenge = (challengeId: string) => {
    console.log('Viewing challenge:', challengeId);
    // Implement challenge viewing logic
  };

  return (
    <div className="min-h-screen bg-bg">
      <NavHeader variant="withUserAvatar" userName="Alex" />
      
      <main className="max-w-xl mx-auto px-4 py-6 space-y-6">
        {/* Welcome Section */}
        <div className="text-center py-4">
          <h2 className="text-2xl font-bold text-text-primary mb-2">
            Welcome back, Alex! 👋
          </h2>
          <p className="text-text-secondary">
            Let's check your spending insights and progress
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-surface rounded-lg p-4 shadow-card">
            <div className="flex items-center space-x-2 mb-2">
              <DollarSign className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium text-text-secondary">This Week</span>
            </div>
            <div className="text-2xl font-bold text-text-primary">
              {formatCurrency(totalSpent)}
            </div>
            <div className="text-xs text-text-secondary">
              of {formatCurrency(weeklyBudget)} budget
            </div>
          </div>

          <div className="bg-surface rounded-lg p-4 shadow-card">
            <div className="flex items-center space-x-2 mb-2">
              <Target className="w-5 h-5 text-accent" />
              <span className="text-sm font-medium text-text-secondary">Budget</span>
            </div>
            <div className="text-2xl font-bold text-text-primary">
              {Math.round(budgetProgress)}%
            </div>
            <div className={`text-xs ${isOverBudget ? 'text-red-500' : 'text-green-500'}`}>
              {isOverBudget ? 'Over budget' : 'On track'}
            </div>
          </div>
        </div>

        {/* Spending Chart */}
        <ProgressChart
          variant="bar"
          data={spendingEntries}
          title="Weekly Spending Pattern"
          height={200}
        />

        {/* AI Insights */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-text-primary flex items-center space-x-2">
            <Brain className="w-5 h-5 text-primary" />
            <span>AI Insights</span>
          </h3>
          
          <InsightCard
            variant="primary"
            title="Emotional Trigger Alert"
            description="Your weekend spending increased by 40%. This often correlates with stress relief shopping."
            trend="up"
            confidence={85}
          />
          
          <InsightCard
            variant="secondary"
            title="Positive Pattern"
            description="You've successfully avoided impulse purchases for 3 days straight!"
            trend="down"
            confidence={92}
          />
          
          <InsightCard
            variant="neutral"
            title="Budget Recommendation"
            description="Consider setting a daily limit of $70 to stay within your weekly budget."
            value="$70/day"
          />
        </div>

        {/* Active Challenges */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-text-primary">
            Active Challenges
          </h3>
          
          {mockChallenges.map((challenge) => (
            <ChallengeCard
              key={challenge.id}
              variant="active"
              challenge={challenge}
              onJoin={handleJoinChallenge}
              onView={handleViewChallenge}
            />
          ))}
        </div>

        {/* Add Spending Entry */}
        <SpendingEntryForm onSubmit={handleAddSpendingEntry} />

        {/* Social Share */}
        <div className="text-center">
          <SocialShareButton
            title="SpendMirror Progress Update"
            description={`I'm ${Math.round(budgetProgress)}% through my weekly budget and learning about my spending patterns with AI insights!`}
            className="w-full"
          />
        </div>

        {/* Bottom Navigation Spacer */}
        <div className="h-20" />
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-gray-200 px-4 py-2">
        <div className="max-w-xl mx-auto flex justify-around">
          <button className="flex flex-col items-center space-y-1 py-2 px-3 text-primary">
            <TrendingUp className="w-5 h-5" />
            <span className="text-xs font-medium">Dashboard</span>
          </button>
          <button className="flex flex-col items-center space-y-1 py-2 px-3 text-text-secondary">
            <Brain className="w-5 h-5" />
            <span className="text-xs">Insights</span>
          </button>
          <button className="flex flex-col items-center space-y-1 py-2 px-3 text-text-secondary">
            <Target className="w-5 h-5" />
            <span className="text-xs">Challenges</span>
          </button>
          <button className="flex flex-col items-center space-y-1 py-2 px-3 text-text-secondary">
            <DollarSign className="w-5 h-5" />
            <span className="text-xs">Spending</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
