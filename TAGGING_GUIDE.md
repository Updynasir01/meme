# 🏷️ Tag-Based Meme Matching System

## Overview

The game now uses a tag-based system to match questions with relevant memes. When a question is asked, the system filters memes that share at least one tag with the question, making the game more engaging and contextually relevant.

## How It Works

1. **Questions have tags** - Each question includes tags describing its mood, theme, or type
2. **Memes have tags** - Each meme is tagged with descriptive keywords
3. **Matching logic** - When a round starts, the system:
   - Finds memes that share at least one tag with the question
   - Uses "loose mode" by default: 50-70% matching memes + 30-50% random memes
   - Ensures players always get 9 memes to choose from

## Tagging Your Memes

### Step 1: Open `server/memeMetadata.js`

The file contains a structure where you can manually tag each meme.

### Step 2: Tag Your Memes

Update the `memeMetadata` object with actual tags based on your meme content:

```javascript
export const memeMetadata = {
  "meme1.jpg": ["angry", "face", "reaction"],
  "meme2.jpg": ["tired", "sad", "face"],
  "meme3.jpg": ["eating", "happy", "funny"],
  // ... tag all your memes
}
```

### Step 3: Common Tags to Use

Based on the questions, here are common tags you might use:

**Emotions/Moods:**
- `angry`, `tired`, `sad`, `happy`, `confused`, `surprised`, `worried`, `annoyed`

**Actions:**
- `eating`, `sleeping`, `waiting`, `running`, `sneezing`, `laughing`, `crying`, `staring`

**Objects/Concepts:**
- `phone`, `battery`, `charger`, `pizza`, `food`, `bathroom`, `door`, `stove`, `floor`

**People/Relationships:**
- `mom`, `friend`, `cousin`, `teacher`, `parents`, `guest`

**States/Feelings:**
- `lying`, `pretending`, `acting`, `realizing`, `trust`, `regret`, `secret`

**General:**
- `face`, `reaction`, `funny`, `life`, `story`, `joke`, `homework`, `photo`, `message`, `ads`, `skip`, `seen`, `ignore`, `accident`

### Step 4: Tag Multiple Memes Efficiently

You can create a script or manually update the metadata. For now, the system generates random tags as a fallback, but you should manually curate them for best results.

## Matching Modes

### Loose Mode (Default)
- 50-70% of memes match question tags
- 30-50% are random
- Creates a balance between relevance and surprise
- Used by default in the game

### Strict Mode
- Only shows memes that match at least one tag
- Falls back to all memes if no matches found
- Can be enabled by changing `'loose'` to `'strict'` in `server/index.js`

## Adding New Questions

When adding new questions, make sure to include relevant tags:

```javascript
{
  id: "q047",
  text: "Your question text here",
  tags: ["tag1", "tag2", "tag3"]
}
```

## Testing

1. Start the server
2. Create a room and start a game
3. Check the memes shown - they should be more relevant to the question
4. Adjust tags in `memeMetadata.js` as needed

## Tips

- **Tag generously**: Add 2-4 tags per meme for better matching
- **Use consistent tags**: Use the same tag names across memes and questions
- **Tag by content**: Look at what the meme actually shows, not just the question it might answer
- **Update regularly**: As you add more memes, tag them immediately

## Current Status

The system is set up and ready to use. The `memeMetadata.js` file currently generates random tags as a placeholder. **You should manually tag your memes** based on their actual content for the best gameplay experience.


