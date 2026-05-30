// Character Types
export interface Character {
  _id: string;
  name: string;
  gender: 'male' | 'female' | 'non-binary';
  backstory: string;
  personality: {
    traits: string[];
    speech_style: string;
    tone: string;
  };
  avatar?: {
    url: string;
    source: 'uploaded' | 'generated' | 'imported';
  };
  voice?: {
    type: string;
    voice_id: string;
  };
  creation_method: 'link_import' | 'from_scratch' | 'photo_upload';
  filter_mode: 'clean' | 'unfiltered';
  created_at: string;
  updated_at: string;
}

// Chat Types
export interface ChatMessage {
  _id: string;
  character_id: string;
  sender: 'user' | 'character';
  content: string;
  voice_audio?: string;
  pinned: boolean;
  created_at: string;
}

export interface Chat {
  _id: string;
  character_id: string;
  messages: ChatMessage[];
  started_at: string;
  last_updated: string;
  title: string;
}

// Memory Types
export interface Memory {
  _id: string;
  character_id: string;
  type: 'custom_note' | 'pinned_message';
  content: string;
  context?: string;
  created_at: string;
}

// Navigation Types
export type RootStackParamList = {
  Home: undefined;
  CharacterList: undefined;
  CharacterDetail: { characterId: string };
  CreateCharacter: undefined;
  CharacterCreationPortal: undefined;
  ImportFromLink: undefined;
  CreateFromScratch: undefined;
  CreateFromPhoto: undefined;
  Chat: { characterId: string };
  Memories: { characterId: string };
};

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}
