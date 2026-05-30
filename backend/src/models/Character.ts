import mongoose, { Schema, Document } from 'mongoose';

export interface ICharacter extends Document {
  userId: string;
  name: string;
  gender: 'male' | 'female' | 'non-binary';
  backstory: string;
  personality: {
    traits: string[];
    speech_style: string;
    tone: string;
    quirks?: string[];
  };
  avatar?: {
    url: string;
    source: 'uploaded' | 'generated' | 'imported';
  };
  voice?: {
    type: string;
    voice_id?: string;
    description?: string;
    file_url?: string;
  };
  creation_method: 'link_import' | 'from_scratch' | 'photo_upload';
  source_link?: string;
  filter_mode: 'clean' | 'unfiltered';
  system_prompt?: string;
  created_at: Date;
  updated_at: Date;
}

const CharacterSchema = new Schema<ICharacter>(
  {
    userId: {
      type: String,
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    gender: {
      type: String,
      enum: ['male', 'female', 'non-binary'],
      default: 'male',
    },
    backstory: {
      type: String,
      required: true,
    },
    personality: {
      traits: [String],
      speech_style: String,
      tone: String,
      quirks: [String],
    },
    avatar: {
      url: String,
      source: {
        type: String,
        enum: ['uploaded', 'generated', 'imported'],
      },
    },
    voice: {
      type: {
        type: String,
        enum: ['custom_upload', 'ai_generated', 'tts_service'],
      },
      voice_id: String,
      description: String,
      file_url: String,
    },
    creation_method: {
      type: String,
      enum: ['link_import', 'from_scratch', 'photo_upload'],
      required: true,
    },
    source_link: String,
    filter_mode: {
      type: String,
      enum: ['clean', 'unfiltered'],
      default: 'clean',
    },
    system_prompt: String,
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

const Character = mongoose.model<ICharacter>('Character', CharacterSchema);

export default Character;
