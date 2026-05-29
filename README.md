# My.char - AI Character Chat App

A personal AI character chat application where you have full control over character creation and customization through three unique creation portals.

## Overview

**My.char** is an advanced chat application that lets you:
- **Import characters** from Chai or Character AI via link
- **Create custom characters** from scratch with full control
- **Generate characters** from photos with AI assistance (editable)
- **Roleplay** with characters that stay true to their definition
- **Create memories** - pin messages and add custom notes for characters to remember
- **Voice chat** - upload custom voices, describe voices for generation, or use text-to-speech
- **Phone call simulator** - talk to characters with realistic, lifelike conversation flow
- **Filter toggle** - choose between clean or unfiltered conversations

## Key Features

### Character Creation (3 Portals)
1. **📎 Import from Link** - Paste a Chai or Character AI link to import character cards
2. **✍️ Create from Scratch** - Manually define all character attributes
3. **📸 Photo Upload** - Upload a photo and let AI generate character attributes (fully editable)

### Character Definition
Each character is locked with:
- **Gender** (Male/Female/Non-binary)
- **Name**
- **Backstory**
- **Personality Traits**
- **Speech/Talk Style**

### Memory System
- **Memory Portal** - Add custom notes and information you want characters to remember
- **Pin Messages** - Select specific chat messages to pin into character memory
- **Persistent Memory** - Characters reference these memories during roleplay

### Voice Features
- **Upload Custom Voices** - Use your own voice files
- **Describe Voices** - Describe what you want and AI finds/generates matching voice
- **Voice-to-Text & Text-to-Voice** - Phone call simulator for realistic conversations
- **Voice Consistency** - Each character can have their own voice

### Chat Experience
- **Stay In Character** - Characters adhere strictly to their definition
- **Filter Toggle** - ON = clean/appropriate, OFF = unfiltered
- **Conversation Flow** - Natural, lifelike roleplay interactions
- **Editable Characters** - Modify character attributes anytime

## Project Structure

```
My.char/
├── frontend/              # React UI application
│   ├── src/
│   ├── public/
│   └── package.json
├── backend/               # Node.js/Express API
│   ├── routes/
│   ├── models/
│   ├── controllers/
│   └── package.json
├── docs/                  # Documentation
│   ├── PROJECT_PLAN.md
│   ├── CHARACTER_SCHEMA.md
│   ├── API_SPEC.md
│   └── FEATURES.md
├── README.md
└── .gitignore
```

## Tech Stack (Planned)

- **Frontend**: React + TypeScript
- **Backend**: Node.js + Express
- **Database**: MongoDB
- **AI Integration**: OpenAI API (characters) + ElevenLabs or similar (voices)
- **Voice Processing**: Web Audio API + speech recognition
- **External APIs**: Chai/Character AI scraping (if applicable)

## Getting Started

*Setup instructions coming soon as development begins.*

## Development Roadmap

### Phase 1: Foundation
- [ ] Set up frontend scaffolding (React)
- [ ] Set up backend scaffolding (Node.js/Express)
- [ ] Design database schema
- [ ] Set up authentication (if needed)

### Phase 2: Core Features
- [ ] Character creation portal #1 (Link import)
- [ ] Character creation portal #2 (From scratch)
- [ ] Character creation portal #3 (Photo upload)
- [ ] Character attribute storage
- [ ] Character editing interface

### Phase 3: Memory & Chat
- [ ] Memory portal (custom notes)
- [ ] Message pinning system
- [ ] Integration with AI service
- [ ] Basic chat interface
- [ ] Character memory injection into AI prompts

### Phase 4: Voice & Roleplay
- [ ] Voice upload system
- [ ] Voice description → generation
- [ ] Text-to-speech implementation
- [ ] Speech-to-text (voice input)
- [ ] Phone call simulator UI
- [ ] Stay-in-character prompting

### Phase 5: Polish
- [ ] Filter toggle implementation
- [ ] Conversation history storage
- [ ] Character versioning/editing
- [ ] UI/UX refinement
- [ ] Testing & debugging

## Key Design Decisions

### Character Memory Approach
- Users manually add memories and pin chat messages
- AI system prompt includes character definition + pinned memories
- Characters reference memories during conversations

### Photo Creation Workflow
- Upload photo → AI generates initial attributes
- User reviews and edits each field
- Full control over final character definition

### Voice System
- Support both uploaded custom voices and AI-generated voices
- Voices are character-specific
- Phone call simulator uses text-to-speech + speech-to-text for realism

---

**Owner**: buttshot78-cmyk  
**Status**: In Development  
**Last Updated**: 2026-05-29  
**Note**: Personal project for custom AI character roleplay
