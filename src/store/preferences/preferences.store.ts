import { create } from 'zustand';

type ColorSchemePreference = 'system' | 'light' | 'dark';

type PreferencesState = {
  colorScheme: ColorSchemePreference;
  pushNotificationsEnabled: boolean;
  setColorScheme: (colorScheme: ColorSchemePreference) => void;
  setPushNotificationsEnabled: (enabled: boolean) => void;
};

export const usePreferencesStore = create<PreferencesState>(set => ({
  colorScheme: 'system',
  pushNotificationsEnabled: true,

  setColorScheme: colorScheme => {
    set({ colorScheme });
  },

  setPushNotificationsEnabled: enabled => {
    set({ pushNotificationsEnabled: enabled });
  },
}));
