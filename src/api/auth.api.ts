import { apiClient } from './client';
import type { AuthSession, LoginRequest, RegisterRequest } from '../types/auth';

export const authApi = {
  login: (payload: LoginRequest) =>
    apiClient.post<AuthSession>('/auth/login', payload, { auth: false }),

  register: (payload: RegisterRequest) =>
    apiClient.post<AuthSession>('/auth/register', payload, { auth: false }),

  logout: () => apiClient.post<void>('/auth/logout'),
};
