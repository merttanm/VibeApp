import * as Keychain from 'react-native-keychain';
import type { AuthTokens } from '../../types/auth';

const TOKEN_SERVICE = 'com.vibeapp.auth.tokens';
const TOKEN_USERNAME = 'authTokens';

export const tokenStorage = {
  async getTokens(): Promise<AuthTokens | null> {
    const credentials = await Keychain.getGenericPassword({
      service: TOKEN_SERVICE,
    });

    if (!credentials) {
      return null;
    }

    return JSON.parse(credentials.password) as AuthTokens;
  },

  async setTokens(tokens: AuthTokens): Promise<void> {
    await Keychain.setGenericPassword(TOKEN_USERNAME, JSON.stringify(tokens), {
      service: TOKEN_SERVICE,
      accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
    });
  },

  async clearTokens(): Promise<void> {
    await Keychain.resetGenericPassword({
      service: TOKEN_SERVICE,
    });
  },
};
