// API Configuration
export const API_BASE_URL = process.env.API_BASE_URL || 'http://10.0.2.2:5000';
// Use 10.0.2.2 for Android Emulator (maps to host machine localhost)
// Use actual IP (e.g., 192.168.x.x:5000) for physical device

export const API_ENDPOINTS = {
  // Auth
  AUTH_REGISTER: '/api/auth/register',
  AUTH_LOGIN: '/api/auth/login',
  AUTH_LOGOUT: '/api/auth/logout',

  // Characters
  CHARACTERS: '/api/characters',
  CHARACTER_DETAIL: (id: string) => `/api/characters/${id}`,
  CHARACTER_UPDATE: (id: string) => `/api/characters/${id}`,
  CHARACTER_DELETE: (id: string) => `/api/characters/${id}`,

  // Character Creation
  IMPORT_FROM_LINK: '/api/characters/import-link',
  CREATE_FROM_PHOTO: '/api/characters/from-photo',

  // Chat
  CHATS: '/api/chats',
  CHAT_DETAIL: (id: string) => `/api/chats/${id}`,
  SEND_MESSAGE: (chatId: string) => `/api/chats/${chatId}/message`,
  GET_MESSAGES: (chatId: string) => `/api/chats/${chatId}/messages`,

  // Memory
  ADD_MEMORY: (characterId: string) => `/api/characters/${characterId}/memories`,
  GET_MEMORIES: (characterId: string) => `/api/characters/${characterId}/memories`,
  PIN_MESSAGE: (chatId: string, messageId: string) =>
    `/api/chats/${chatId}/messages/${messageId}/pin`,

  // Voice
  UPLOAD_VOICE: (characterId: string) => `/api/characters/${characterId}/voice/upload`,
  GENERATE_VOICE: (characterId: string) => `/api/characters/${characterId}/voice/generate`,
  GET_VOICE: (characterId: string) => `/api/characters/${characterId}/voice`,
};

export const COLORS = {
  primary: '#6366f1',
  secondary: '#ec4899',
  background: '#ffffff',
  text: '#1f2937',
  textLight: '#6b7280',
  border: '#e5e7eb',
  success: '#10b981',
  error: '#ef4444',
  warning: '#f59e0b',
};

export const SIZES = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};
