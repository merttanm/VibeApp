import { apiClient } from './client';
import type { User } from '../types/user';

export const userApi = {
  getMe: () => apiClient.get<User>('/users/me'),

  getProfile: (userId: string) => apiClient.get<User>(`/users/${userId}`),

  updateMe: (payload: Partial<User>) =>
    apiClient.patch<User>('/users/me', payload),
};
