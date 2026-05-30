import mongoose, { Schema, Document } from 'mongoose';

export interface IMemory extends Document {
  character_id: string;
  user_id: string;
  type: 'custom_note' | 'pinned_message';
  content: string;
  context?: string;
  message_id?: string;
  created_at: Date;
}

const MemorySchema = new Schema<IMemory>(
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
    type: {
      type: String,
      enum: ['custom_note', 'pinned_message'],
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    context: String,
    message_id: String,
  },
  { timestamps: { createdAt: 'created_at' } }
);

const Memory = mongoose.model<IMemory>('Memory', MemorySchema);

export default Memory;
