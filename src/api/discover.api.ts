import { apiClient } from './client';
import type { DiscoveryFilters, DiscoveryPage } from '../types/discovery';

export const discoverApi = {
  getProfiles: (filters: DiscoveryFilters = {}, cursor?: string) =>
    apiClient.get<DiscoveryPage>(
      `/discover/profiles${toQueryString({ ...filters, cursor })}`,
    ),
};

function toQueryString(params: Record<string, unknown>) {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null) {
      return;
    }

    if (Array.isArray(value)) {
      value.forEach(item => searchParams.append(key, String(item)));
      return;
    }

    searchParams.append(key, String(value));
  });

  const queryString = searchParams.toString();
  return queryString ? `?${queryString}` : '';
}
