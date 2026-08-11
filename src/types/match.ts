import type { DiscoveryProfile } from './discovery';

export type Match = {
  id: string;
  profile: DiscoveryProfile;
  conversationId?: string;
  createdAt: string;
};
