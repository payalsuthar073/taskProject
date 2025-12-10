export interface DummyData {
  id: number;
  name: string;
  realName: string;
  power: string;
  team: string;
  planet: string;
  rating: number;
  messages: ChatMessage[];       
  lastMessageTime: string;
  unreadCount: number;
}

export type MessageStatus = "sent" | "delivered" | "read";

export interface ChatMessage {
  id: string;
  senderId: number;
  message: string;
  time: string;
  status: MessageStatus;
  isEdited?: boolean;
  attachment?: string;
  replyTo?: number;
}