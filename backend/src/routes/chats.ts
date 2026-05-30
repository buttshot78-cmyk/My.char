import express from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import Chat from '../models/Chat';

const router = express.Router();

// Start new chat
router.post('/', asyncHandler(async (req, res) => {
  const userId = req.headers['user-id'] as string || 'demo-user';
  const { character_id } = req.body;

  const chat = new Chat({
    character_id,
    user_id: userId,
    messages: [],
  });
  await chat.save();
  res.status(201).json({ success: true, data: chat });
}));

// Get messages for chat
router.get('/:chatId/messages', asyncHandler(async (req, res) => {
  const chat = await Chat.findById(req.params.chatId);
  if (!chat) {
    res.status(404).json({ success: false, error: 'Chat not found' });
    return;
  }
  res.json({ success: true, data: chat.messages });
}));

// Send message
router.post('/:chatId/message', asyncHandler(async (req, res) => {
  const { content } = req.body;
  const chat = await Chat.findById(req.params.chatId);
  if (!chat) {
    res.status(404).json({ success: false, error: 'Chat not found' });
    return;
  }

  // Add user message
  chat.messages.push({
    sender: 'user',
    content,
    pinned: false,
    created_at: new Date(),
  });

  // TODO: Generate AI response
  chat.messages.push({
    sender: 'character',
    content: 'Character response coming soon...',
    pinned: false,
    created_at: new Date(),
  });

  await chat.save();
  res.json({ success: true, data: chat.messages });
}));

// Pin message
router.post('/:chatId/messages/:messageId/pin', asyncHandler(async (req, res) => {
  const chat = await Chat.findById(req.params.chatId);
  if (!chat) {
    res.status(404).json({ success: false, error: 'Chat not found' });
    return;
  }

  const message = chat.messages.find(m => m._id?.toString() === req.params.messageId);
  if (!message) {
    res.status(404).json({ success: false, error: 'Message not found' });
    return;
  }

  message.pinned = !message.pinned;
  await chat.save();
  res.json({ success: true, data: message });
}));

export default router;
