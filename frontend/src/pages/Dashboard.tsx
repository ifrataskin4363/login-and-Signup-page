import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { PromptComposerCard } from '../components/dashboard/PromptComposerCard';
import { QuickActionCards } from '../components/dashboard/QuickActionCards';
import { RecentConversations } from '../components/dashboard/RecentConversations';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Welcome Banner + AI Prompt Launcher */}
      <PromptComposerCard userName={user?.name} />

      {/* 4 Developer & Productivity Quick Action Cards */}
      <QuickActionCards />

      {/* Recent Conversations (Temporary UI Preview + Empty State) */}
      <RecentConversations />
    </div>
  );
};
