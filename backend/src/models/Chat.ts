import mongoose, { Schema, Document } from 'mongoose';

export interface IChatMessage {
  _id?: string;
  sender: 'user' | 'character';
  content: string;
  voice_audio?: string;
  pinned: boolean;
  created_at: Date;
}

export interface IChat extends Document {
  character_id: string;
  user_id: string;
  messages: IChatMessage[];
  started_at: Date;
  last_updated: Date;
  title: string;
}

const ChatMessageSchema = new Schema<IChatMessage>({
  sender: {
    type: String,
    enum: ['user', 'character'],
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  voice_audio: String,
  pinned: {
    type: Boolean,
    default: false,
  },
  created_at: {
    type: Date,
    default: Date.now,
  },
});

const ChatSchema = new Schema<IChat>(
  {
    character_id: {
      type: String,
      required: true,
      index: true,
    },
    user_id: {
      type: String,
      required: true,
      index: true,
    },
    messages: [ChatMessageSchema],
    started_at: {
      type: Date,
      default: Date.now,
    },
    last_updated: {
      type: Date,
      default: Date.now,
    },
    title: {
      type: String,
      default: 'Conversation',
    },
  },
  { timestamps: { createdAt: 'started_at', updatedAt: 'last_updated' } }
);

const Chat = mongoose.model<IChat>('Chat', ChatSchema);

export default Chat;
