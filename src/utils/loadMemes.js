export const loadMemes = () => {
  const memes = [];
  for (let i = 1; i <= 150; i++) {
    memes.push(`/memes/meme${i}.jpg`);
  }
  return memes;
};

