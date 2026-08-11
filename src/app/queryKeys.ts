import type { DiscoveryFilters } from '../types/discovery';

export const queryKeys = {
  auth: {
    me: ['auth', 'me'] as const,
  },
  user: {
    profile: (userId: string) => ['user', 'profile', userId] as const,
  },
  discovery: {
    profiles: (filters: DiscoveryFilters) =>
      ['discovery', 'profiles', filters] as const,
  },
  matches: {
    list: ['matches'] as const,
  },
  chat: {
    conversations: ['chat', 'conversations'] as const,
    messages: (conversationId: string) =>
      ['chat', 'messages', conversationId] as const,
  },
};
