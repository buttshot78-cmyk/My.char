# My.char Features Overview

## ✨ Core Features

### 1. Character Creation (3 Portals)

#### Portal 1: Import from Link
- Paste Chai or Character AI link
- App extracts character card
- User can edit before saving
- Preserves original source reference

#### Portal 2: Create from Scratch
- Form with all character attributes
- Guided workflow
- Full manual control
- No auto-generation

#### Portal 3: Photo Upload
- Upload image file
- AI analyzes photo and generates:
  - Character name
  - Gender
  - Backstory/description
  - Personality traits
  - Speech style
  - Avatar (from photo)
- User reviews and edits each field
- Granular control over generated content
- Save when satisfied

### 2. Character Definition

Every character has these locked attributes:
- **Name** - Character's name
- **Gender** - Male, Female, or Non-binary
- **Backstory** - Character history and context
- **Personality Traits** - List of defining traits
- **Speech Style** - How they talk and communicate

*These attributes are injected into AI system prompts to keep character consistent during roleplay.*

### 3. Memory System

#### Custom Notes
- Add custom facts/information you want character to remember
- Organized per character
- Examples: "User's name is Alex", "Mentioned liking science fiction"
- No limit (or optional limit?)

#### Message Pinning
- During chat, select specific messages to pin
- Add optional context: "This is important because..."
- Pinned messages become part of character's memory
- Character references pinned memories in future responses

#### Memory Integration
- All memories (custom + pinned) included in AI system prompt
- AI uses memories to stay consistent and personalized
- Enables deep roleplay that feels continuous

### 4. Voice System

#### Voice Upload
- Upload custom voice files (.wav, .mp3, etc.)
- Store per character
- Use in phone call simulator

#### Voice Description
- Describe desired voice (e.g., "deep, warm, British accent")
- AI finds or generates matching voice
- Save as character's voice

#### Phone Call Simulator
- Text-to-Speech (TTS): Character's responses spoken aloud
- Speech-to-Text (STT): Your voice converted to text
- Lifelike conversation flow
- Toggle voice mode on/off

### 5. Chat Experience

#### Roleplay
- Chat with character in first-person
- Character stays true to their definition
- System prompt enforces consistency
- Remembers pinned messages and custom notes

#### Stay In Character
- AI system prompt includes all character attributes
- Instructions emphasize staying in character
- Personality and speech style reflected in responses

#### Filter Toggle
- **Clean Mode**: Filtered, appropriate responses
- **Unfiltered Mode**: No content filtering
- Toggle per character or per conversation

#### Conversation Features
- Natural, lifelike dialogue
- Context awareness
- Character-appropriate responses
- Emotional consistency

### 6. Character Management

#### Edit Character
- Modify character attributes anytime
- Update backstory, personality, speech style, etc.
- Changes affect future conversations
- Optional version history?

#### Character Dashboard
- View all your characters
- Quick access to chat
- Edit/delete options
- Character thumbnails/avatars
- Sort/filter characters

#### Character Actions
- Start new conversation
- View conversation history
- Edit character
- Manage memories
- Change voice
- Delete character

### 7. Conversation Management

#### Conversation Storage
- Save all conversations
- Organize by character
- One or multiple active chats per character?
- Auto-save during chat

#### Conversation History
- View past conversations
- Search within conversations
- Export/download conversations?

---

## 🎯 User Workflows

### Workflow 1: Import & Chat
1. Go to "Create Character" → "Import from Link"
2. Paste Chai/Character AI link
3. Review imported card
4. Save character
5. Start chatting

### Workflow 2: Quick Photo Creation
1. Go to "Create Character" → "Photo Upload"
2. Upload image
3. AI generates attributes (name, backstory, personality, etc.)
4. Review and edit fields
5. Change what you want, keep what you like
6. Save character
7. Start chatting

### Workflow 3: From Scratch
1. Go to "Create Character" → "Create from Scratch"
2. Fill in form: Name, Gender, Backstory, Personality, Speech Style
3. Upload or generate avatar
4. Set up voice (upload or describe)
5. Save character
6. Start chatting

### Workflow 4: Add Memories During Chat
1. Chat with character
2. Type message
3. Character responds
4. Click "Pin" on important message
5. Message added to character's memory
6. Future chats reference pinned memories

### Workflow 5: Add Custom Notes
1. Open character profile
2. Go to "Memories" section
3. Click "Add Note"
4. Type custom information
5. Save note
6. Character remembers this in future chats

### Workflow 6: Phone Call Roleplay
1. Open character chat
2. Click "Voice Mode" or "Phone Call Simulator"
3. Speak to character (speech-to-text)
4. Character responds with voice (text-to-speech)
5. Continue natural conversation

---

## 🔧 Technical Considerations

- **System Prompts**: Each character has a customized system prompt with their definition + memories
- **Memory Injection**: Custom notes and pinned messages included in every AI request
- **Voice Processing**: Client-side audio processing + external voice services
- **Character Consistency**: Locked attributes + system prompts ensure consistent behavior
- **Data Storage**: Characters, memories, and conversations in MongoDB

---

*Features may evolve during development based on technical feasibility and user feedback.*
