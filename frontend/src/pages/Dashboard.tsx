import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { PromptComposerCard } from '../components/dashboard/PromptComposerCard';
import { QuickActionCards } from '../components/dashboard/QuickActionCards';
import { RecentConversations } from '../components/dashboard/RecentConversations';
import { SavedResponsesSection } from '../components/dashboard/SavedResponsesSection';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-8 pb-8">
      <PromptComposerCard userName={user?.name} />
      <QuickActionCards />
      <RecentConversations />
      <SavedResponsesSection />
    </div>
  );
};
