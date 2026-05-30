import express from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import Character from '../models/Character';

const router = express.Router();

// Get all characters for user
router.get('/', asyncHandler(async (req, res) => {
  const userId = req.headers['user-id'] as string || 'demo-user';
  const characters = await Character.find({ userId });
  res.json({ success: true, data: characters });
}));

// Get single character
router.get('/:id', asyncHandler(async (req, res) => {
  const character = await Character.findById(req.params.id);
  if (!character) {
    res.status(404).json({ success: false, error: 'Character not found' });
    return;
  }
  res.json({ success: true, data: character });
}));

// Create character
router.post('/', asyncHandler(async (req, res) => {
  const userId = req.headers['user-id'] as string || 'demo-user';
  const characterData = {
    ...req.body,
    userId,
  };
  const character = new Character(characterData);
  await character.save();
  res.status(201).json({ success: true, data: character });
}));

// Update character
router.put('/:id', asyncHandler(async (req, res) => {
  const character = await Character.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  if (!character) {
    res.status(404).json({ success: false, error: 'Character not found' });
    return;
  }
  res.json({ success: true, data: character });
}));

// Delete character
router.delete('/:id', asyncHandler(async (req, res) => {
  const character = await Character.findByIdAndDelete(req.params.id);
  if (!character) {
    res.status(404).json({ success: false, error: 'Character not found' });
    return;
  }
  res.json({ success: true, message: 'Character deleted' });
}));

// Import from link
router.post('/import-link', asyncHandler(async (req, res) => {
  const { link } = req.body;
  // TODO: Implement link scraping for Chai/Character AI
  res.json({ success: true, message: 'Import feature coming soon' });
}));

// Generate from photo
router.post('/from-photo', asyncHandler(async (req, res) => {
  // TODO: Implement photo analysis with Google Gemini
  res.json({ success: true, message: 'Photo generation feature coming soon' });
}));

export default router;
