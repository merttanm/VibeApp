import type { User } from './user';

export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
  expiresAt?: number;
  tokenType?: 'Bearer';
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type RegisterRequest = {
  email: string;
  password: string;
  displayName: string;
};

export type AuthSession = {
  user: User;
  tokens: AuthTokens;
};
