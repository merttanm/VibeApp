import { useQuery } from '@tanstack/react-query';
import { chatApi } from '../../api/chat.api';
import { queryKeys } from '../../app/queryKeys';

export function useConversations() {
  return useQuery({
    queryKey: queryKeys.chat.conversations,
    queryFn: chatApi.getConversations,
  });
}
