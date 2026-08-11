import { apiClient } from './client';
import type { ChatMessage, Conversation, MessagePage } from '../types/chat';

export const chatApi = {
  getConversations: () => apiClient.get<Conversation[]>('/chat/conversations'),

  getMessages: (conversationId: string, cursor?: string) =>
    apiClient.get<MessagePage>(
      `/chat/conversations/${conversationId}/messages${toQueryString({
        cursor,
      })}`,
    ),

  sendMessage: (conversationId: string, body: string) =>
    apiClient.post<ChatMessage>(
      `/chat/conversations/${conversationId}/messages`,
      { body },
    ),
};

function toQueryString(params: Record<string, unknown>) {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      searchParams.append(key, String(value));
    }
  });

  const queryString = searchParams.toString();
  return queryString ? `?${queryString}` : '';
}
