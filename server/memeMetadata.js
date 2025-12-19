// Meme metadata with tags
// This file maps meme filenames to their tags for tag-based matching
// You can expand this as you add more memes

export const memeMetadata = {
  // Meme metadata for all 18 memes
  // Update these tags to match the actual content of each meme
  "meme1.jpg": ["angry", "face", "reaction", "confused"],
  "meme2.jpg": ["tired", "sad", "face", "waiting"],
  "meme3.jpg": ["eating", "happy", "funny", "face"],
  "meme4.jpg": ["sleeping", "lying", "tired", "face"],
  "meme5.jpg": ["staring", "lying", "friend", "face", "reaction"],
  "meme6.jpg": ["cousin", "eating", "face", "funny"],
  "meme7.jpg": ["picture", "surprised", "face", "reaction"],
  "meme8.jpg": ["acting", "smart", "pretending", "face"],
  "meme9.jpg": ["secret", "friend", "angry", "surprised", "face"],
  "meme10.jpg": ["pretending", "math", "confused", "face"],
  "meme11.jpg": ["mom", "worried", "face", "reaction"],
  "meme12.jpg": ["waiting", "phone", "tired", "face"],
  "meme13.jpg": ["realizing", "charger", "phone", "sad", "reaction"],
  "meme14.jpg": ["sleeping", "lying", "tired", "face"],
  "meme15.jpg": ["staring", "lying", "friend", "face", "reaction"],
  "meme16.jpg": ["cousin", "eating", "face", "funny"],
  "meme17.jpg": ["laughing", "happy", "face", "reaction"],
  "meme18.jpg": ["surprised", "confused", "face", "reaction"]
}

// Helper function to generate default metadata for all memes
// This merges the manually defined metadata above with any missing memes
export function generateMemeMetadata() {
  // Start with the manually defined metadata
  const metadata = { ...memeMetadata }
  const allTags = [
    "angry", "tired", "sad", "happy", "confused", "surprised", "face", "reaction",
    "lying", "eating", "sleeping", "phone", "battery", "charging", "waiting",
    "sneezing", "laughing", "crying", "staring", "pretending", "acting",
    "secret", "math", "mom", "friend", "cousin", "picture", "smart", "trust",
    "okay", "wake", "message", "pizza", "bathroom", "door", "tripping", "story",
    "joke", "homework", "parents", "photo", "teacher", "stove", "food", "floor",
    "remember", "guest", "chewing", "snack", "class", "alarm", "favor", "scrolling",
    "running", "knowing", "life", "ads", "skip", "seen", "ignore", "accident"
  ]
  
  // For any missing memes (1-18), assign random tags as fallback
  for (let i = 1; i <= 18; i++) {
    const filename = `meme${i}.jpg`
    if (!metadata[filename]) {
      // Assign 2-4 random tags per meme
      const numTags = Math.floor(Math.random() * 3) + 2
      const shuffled = [...allTags].sort(() => 0.5 - Math.random())
      metadata[filename] = shuffled.slice(0, numTags)
    }
  }
  
  return metadata
}

// Get metadata for a specific meme
export function getMemeTags(filename) {
  const metadata = generateMemeMetadata()
  return metadata[filename] || []
}

// Get all memes with their tags
export function getAllMemeMetadata() {
  return generateMemeMetadata()
}


