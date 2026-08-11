export type Conversation = {
  id: string;
  participantIds: string[];
  lastMessagePreview?: string;
  unreadCount: number;
  updatedAt: string;
};

export type ChatMessage = {
  id: string;
  conversationId: string;
  senderId: string;
  body: string;
  createdAt: string;
  readAt?: string;
};

export type MessagePage = {
  items: ChatMessage[];
  nextCursor?: string;
};
