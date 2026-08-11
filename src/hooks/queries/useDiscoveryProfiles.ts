import { useInfiniteQuery } from '@tanstack/react-query';
import { discoverApi } from '../../api/discover.api';
import { queryKeys } from '../../app/queryKeys';
import type { DiscoveryFilters } from '../../types/discovery';

export function useDiscoveryProfiles(filters: DiscoveryFilters) {
  return useInfiniteQuery({
    queryKey: queryKeys.discovery.profiles(filters),
    queryFn: ({ pageParam }) => discoverApi.getProfiles(filters, pageParam),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: lastPage => lastPage.nextCursor,
  });
}
