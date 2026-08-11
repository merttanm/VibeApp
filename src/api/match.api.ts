import { apiClient } from './client';
import type { Match } from '../types/match';

export const matchApi = {
  getMatches: () => apiClient.get<Match[]>('/matches'),

  likeProfile: (profileId: string) =>
    apiClient.post<Match | null>('/matches/likes', { profileId }),

  passProfile: (profileId: string) =>
    apiClient.post<void>('/matches/passes', { profileId }),
};
