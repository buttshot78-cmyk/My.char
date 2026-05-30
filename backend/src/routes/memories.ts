import express from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import Memory from '../models/Memory';

const router = express.Router();

// Get memories for character
router.get('/character/:characterId', asyncHandler(async (req, res) => {
  const userId = req.headers['user-id'] as string || 'demo-user';
  const memories = await Memory.find({
    character_id: req.params.characterId,
    user_id: userId,
  });
  res.json({ success: true, data: memories });
}));

// Add memory
router.post('/character/:characterId', asyncHandler(async (req, res) => {
  const userId = req.headers['user-id'] as string || 'demo-user';
  const { content, type = 'custom_note', context } = req.body;

  const memory = new Memory({
    character_id: req.params.characterId,
    user_id: userId,
    type,
    content,
    context,
  });
  await memory.save();
  res.status(201).json({ success: true, data: memory });
}));

// Delete memory
router.delete('/:memoryId', asyncHandler(async (req, res) => {
  const memory = await Memory.findByIdAndDelete(req.params.memoryId);
  if (!memory) {
    res.status(404).json({ success: false, error: 'Memory not found' });
    return;
  }
  res.json({ success: true, message: 'Memory deleted' });
}));

export default router;
