export interface User {
  id: string;
  name: string;
  handle: string;
  avatarUrl: string;
  isVerified?: boolean;
  bio?: string;
  location?: string;
  hasStory?: boolean;
  password?: string; // For simulation only
  following: string[]; // Array of user IDs this user follows
}

export interface Comment {
  id: string;
  user: User;
  content: string;
  timestamp: string;
}

export interface Post {
  id: string;
  user: User;
  content: string;
  mediaUrl?: string;
  mediaType?: 'image' | 'video';
  likes: number;
  comments: Comment[];
  timestamp: string;
  location?: string;
  tags: string[];
  isBookmarked?: boolean;
}

export interface Story {
  id: string;
  userId: string;
  user: User;
  mediaUrl: string;
  mediaType: 'image' | 'video';
  timestamp: string;
}

export interface TrendingTopic {
  id: string;
  tag: string;
  count: string;
  category: 'News' | 'Culture' | 'Sports' | 'Politics';
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
}

export interface ChatContact {
  user: User;
  lastMessage: string;
  unread: number;
}

export interface Notification {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'system';
  message: string;
  user?: User; // The user who performed the action
  timestamp: string;
  read: boolean;
}

export type AIPersona = 'himmu' | 'sunita_didi' | 'tech_bhatija';

export enum ViewState {
  FEED = 'FEED',
  EXPLORE = 'EXPLORE',
  NOTIFICATIONS = 'NOTIFICATIONS',
  PROFILE = 'PROFILE',
  SHERPA_CHAT = 'SHERPA_CHAT',
  MESSAGES = 'MESSAGES'
}