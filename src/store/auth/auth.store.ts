import { create } from 'zustand';
import { authApi } from '../../api/auth.api';
import { userApi } from '../../api/user.api';
import { tokenStorage } from '../../services/storage/tokenStorage';
import type {
  AuthTokens,
  LoginRequest,
  RegisterRequest,
} from '../../types/auth';
import type { User } from '../../types/user';

type AuthStatus = 'idle' | 'checking' | 'authenticated' | 'anonymous';

type AuthState = {
  status: AuthStatus;
  user: User | null;
  tokens: AuthTokens | null;
  bootstrap: () => Promise<void>;
  login: (payload: LoginRequest) => Promise<void>;
  register: (payload: RegisterRequest) => Promise<void>;
  logout: () => Promise<void>;
  setUser: (user: User) => void;
};

export const useAuthStore = create<AuthState>((set, get) => ({
  status: 'idle',
  user: null,
  tokens: null,

  bootstrap: async () => {
    if (get().status === 'checking') {
      return;
    }

    set({ status: 'checking' });

    const tokens = await tokenStorage.getTokens();

    if (!tokens) {
      set({ status: 'anonymous', user: null, tokens: null });
      return;
    }

    try {
      const user = await userApi.getMe();
      set({ status: 'authenticated', user, tokens });
    } catch {
      await tokenStorage.clearTokens();
      set({ status: 'anonymous', user: null, tokens: null });
    }
  },

  login: async payload => {
    set({ status: 'checking' });

    try {
      const session = await authApi.login(payload);
      await tokenStorage.setTokens(session.tokens);

      set({
        status: 'authenticated',
        user: session.user,
        tokens: session.tokens,
      });
    } catch (error) {
      set({ status: 'anonymous', user: null, tokens: null });
      throw error;
    }
  },

  register: async payload => {
    set({ status: 'checking' });

    try {
      const session = await authApi.register(payload);
      await tokenStorage.setTokens(session.tokens);

      set({
        status: 'authenticated',
        user: session.user,
        tokens: session.tokens,
      });
    } catch (error) {
      set({ status: 'anonymous', user: null, tokens: null });
      throw error;
    }
  },

  logout: async () => {
    set({ status: 'checking' });

    try {
      await authApi.logout();
    } catch {
      // Local logout should still complete if the network call fails.
    }

    await tokenStorage.clearTokens();
    set({ status: 'anonymous', user: null, tokens: null });
  },

  setUser: user => {
    set({ user });
  },
}));
