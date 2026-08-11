import { useQuery } from '@tanstack/react-query';
import { matchApi } from '../../api/match.api';
import { queryKeys } from '../../app/queryKeys';

export function useMatches() {
  return useQuery({
    queryKey: queryKeys.matches.list,
    queryFn: matchApi.getMatches,
  });
}
