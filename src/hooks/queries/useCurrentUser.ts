import { useQuery } from '@tanstack/react-query';
import { userApi } from '../../api/user.api';
import { queryKeys } from '../../app/queryKeys';

export function useCurrentUser() {
  return useQuery({
    queryKey: queryKeys.auth.me,
    queryFn: userApi.getMe,
  });
}
