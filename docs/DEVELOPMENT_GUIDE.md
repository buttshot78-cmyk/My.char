# Development Guide - Phase 1: Foundation

## What's Been Built

### Mobile App (React Native)
✅ Navigation structure with React Navigation
✅ Home screen with character list
✅ Character creation portal selector (3 portals)
✅ Import from Link screen
✅ Create from Scratch screen
✅ Create from Photo screen
✅ Chat screen
✅ API service layer
✅ TypeScript types for all data models
✅ Configuration management

### Backend (Node.js/Express)
✅ MongoDB models for Character, Chat, Memory
✅ API routes for characters (CRUD)
✅ API routes for chats (messages, pinning)
✅ API routes for memories
✅ Error handling middleware
✅ Database connection setup

## Running the App

### Backend
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with MongoDB URI and API keys
npm run dev
```

You should see:
```
🚀 My.char backend running on http://localhost:5000
📱 Ready for mobile app (React Native)
🗄️  MongoDB connected
```

### Mobile
```bash
cd mobile
npm install
npx react-native run-android
```

## What's Next - Phase 2

### Backend Enhancements
- [ ] Implement OpenAI integration for character chat
- [ ] Implement Google Gemini for photo analysis
- [ ] Implement link scraping for Chai/Character AI import
- [ ] Add authentication system
- [ ] Add voice file upload/storage

### Mobile Enhancements
- [ ] Implement photo picker
- [ ] Add loading states and error handling
- [ ] Implement real chat with AI
- [ ] Add voice recording/playback
- [ ] Test on actual Motorola Play 2023 device

## File Structure

```
mobile/
├── src/
│   ├── screens/           # All screen components
│   ├── navigation/        # Navigation setup
│   ├── services/          # API service
│   ├── types/             # TypeScript types
│   ├── config.ts          # Configuration
│   └── App.tsx            # App entry

backend/
├── src/
│   ├── routes/            # API endpoints
│   ├── models/            # MongoDB schemas
│   ├── middleware/        # Express middleware
│   ├── db.ts              # Database connection
│   └── server.ts          # Server setup
```

## Common Tasks

### Add a new API endpoint
1. Create route file in `backend/src/routes/`
2. Add route to `backend/src/server.ts`
3. Add function to `mobile/src/services/api.ts`
4. Use in mobile screens

### Add a new screen
1. Create component in `mobile/src/screens/`
2. Add to `mobile/src/types/RootStackParamList`
3. Add to `mobile/src/navigation/RootNavigator.tsx`
4. Navigate to it from other screens

### Test the API
```bash
curl http://localhost:5000/health
curl http://localhost:5000/api/characters
```

## Troubleshooting

### Backend won't start
- Check `.env` file is configured
- Check MongoDB is running
- Check port 5000 is available

### Mobile app won't connect to backend
- Update API URL in `mobile/src/config.ts`
- Use `10.0.2.2:5000` for Android Emulator
- Use actual IP for physical device

### Build errors
- Clear cache: `npm cache clean --force`
- Reinstall: `rm -rf node_modules && npm install`
- Check Node version: `node --version` (should be 16+)

---

**Next Phase:** Character creation portals and AI integration
