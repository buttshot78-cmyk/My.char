# Character Schema

## Character Model

```json
{
  "_id": "ObjectId",
  "name": "Character Name",
  "gender": "male|female|non-binary",
  "backstory": "Detailed character history and context",
  "personality": {
    "traits": ["trait1", "trait2", "trait3"],
    "speech_style": "How they speak and communicate",
    "tone": "friendly|formal|casual|sarcastic|etc",
    "quirks": ["quirk1", "quirk2"]
  },
  "avatar": {
    "url": "image_url_or_path",
    "source": "uploaded|generated|imported"
  },
  "voice": {
    "type": "custom_upload|ai_generated|tts_service",
    "description": "Voice description for generation",
    "voice_id": "voice_service_id",
    "file_url": "path_to_voice_file"
  },
  "creation_method": "link_import|from_scratch|photo_upload",
  "source_link": "url_if_imported",
  "memory": {
    "custom_notes": [
      {
        "id": "note_id",
        "content": "User-written note",
        "created_at": "timestamp"
      }
    ],
    "pinned_messages": [
      {
        "id": "message_id",
        "content": "Pinned chat message",
        "context": "Brief context about when/why",
        "pinned_at": "timestamp"
      }
    ]
  },
  "settings": {
    "filter_mode": "clean|unfiltered",
    "default_voice": "character_voice_id",
    "system_prompt": "Core instructions to keep character consistent"
  },
  "created_at": "timestamp",
  "updated_at": "timestamp",
  "last_chat_date": "timestamp"
}
```

## Character System Prompt Template

When chatting with a character, the AI receives a system prompt like:

```
You are [Character Name], a [gender] character.

Backstory: [character backstory]

Personality: [personality traits and speech style]

Character Traits:
- [trait 1]
- [trait 2]
- [trait 3]

How you speak: [speech style description]

Things you remember about the user:
[Pinned messages and custom notes from memory system]

Filter Mode: [clean/unfiltered]

Stay in character at all times. Reference your memories when relevant. Respond naturally and authentically as this character would.
```

## Conversation Model

```json
{
  "_id": "ObjectId",
  "character_id": "ObjectId_reference_to_character",
  "messages": [
    {
      "id": "message_id",
      "sender": "user|character",
      "content": "message text",
      "voice_audio": "url_if_voice_message",
      "timestamp": "timestamp",
      "pinned": true|false
    }
  ],
  "started_at": "timestamp",
  "last_updated": "timestamp",
  "title": "Auto-generated or user-defined conversation title"
}
```

## Schema Rationale

### Character Definition
- **Locked fields** (gender, name, backstory, personality, speech_style) ensure character consistency
- **Creation method** tracks how character was created
- **Source link** preserved for imported characters

### Memory System
- **Custom notes** - user-written facts for character to remember
- **Pinned messages** - selected chat messages with context
- **Both** fed into system prompt so character can reference them

### Voice
- Supports multiple voice sources (custom upload, AI-generated, TTS service)
- Description field for voice generation/matching
- Service ID for external voice APIs

### Settings
- **Filter mode** controls response appropriateness
- **Default voice** for phone call simulator
- **System prompt** core instructions for consistency

---

*Schema may evolve as development progresses.*
