import { useInfiniteQuery } from '@tanstack/react-query';
import { chatApi } from '../../api/chat.api';
import { queryKeys } from '../../app/queryKeys';

export function useMessages(conversationId: string) {
  return useInfiniteQuery({
    queryKey: queryKeys.chat.messages(conversationId),
    queryFn: ({ pageParam }) => chatApi.getMessages(conversationId, pageParam),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: lastPage => lastPage.nextCursor,
    enabled: Boolean(conversationId),
  });
}
