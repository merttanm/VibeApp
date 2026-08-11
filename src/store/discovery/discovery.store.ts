import { create } from 'zustand';
import type { DiscoveryFilters } from '../../types/discovery';

type DiscoveryState = {
  filters: DiscoveryFilters;
  setFilters: (filters: Partial<DiscoveryFilters>) => void;
  resetFilters: () => void;
};

const defaultFilters: DiscoveryFilters = {
  distanceKm: 25,
  minAge: 18,
  maxAge: 35,
  interests: [],
};

export const useDiscoveryStore = create<DiscoveryState>(set => ({
  filters: defaultFilters,

  setFilters: filters => {
    set(state => ({
      filters: {
        ...state.filters,
        ...filters,
      },
    }));
  },

  resetFilters: () => {
    set({ filters: defaultFilters });
  },
}));
