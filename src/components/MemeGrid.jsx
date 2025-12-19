import { useState, useEffect } from 'react'
import { loadMemes } from '../utils/loadMemes'
import { useLanguage } from '../context/LanguageContext'
import { getTranslation } from '../utils/translations'

export default function MemeGrid({ onSelectMeme, selectedMeme, memes: serverMemes }) {
  const [displayedMemes, setDisplayedMemes] = useState([])
  const { language } = useLanguage()
  const t = (key) => getTranslation(key, language)

  useEffect(() => {
    // If server provided memes (tag-filtered), use those
    // Otherwise, fallback to random selection (for backwards compatibility)
    if (serverMemes && serverMemes.length > 0) {
      setDisplayedMemes(serverMemes)
    } else {
      // Fallback: random selection from all memes
      const allMemes = loadMemes()
      const shuffled = [...allMemes].sort(() => 0.5 - Math.random())
      setDisplayedMemes(shuffled.slice(0, 9))
    }
  }, [serverMemes])

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8 max-w-4xl mx-auto border-2 border-gray-200">
      <h2 className="text-3xl font-bungee text-black mb-8 text-center">
        {selectedMeme ? t('memeSelected') + ' ✓' : t('pickYourMeme')}
      </h2>
      
      <div className="grid grid-cols-3 gap-4">
        {displayedMemes.map((meme, index) => {
          const isSelected = selectedMeme === meme
          return (
            <button
              key={index}
              onClick={() => onSelectMeme(meme)}
              className={`relative aspect-square rounded-xl overflow-hidden transition-all duration-200 border-2 cursor-pointer ${
                isSelected
                  ? 'ring-4 ring-gray-900 border-gray-900 scale-105 shadow-xl'
                  : 'hover:scale-105 hover:shadow-lg border-gray-200 hover:border-gray-400'
              } ${selectedMeme && !isSelected ? 'opacity-70' : ''}`}
            >
              <img
                src={meme}
                alt={`Meme ${index + 1}`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/300x300?text=Meme'
                }}
              />
              {isSelected && (
                <div className="absolute inset-0 bg-gray-900 bg-opacity-40 flex items-center justify-center">
                  <span className="text-white font-bold text-xl bg-gray-900 px-4 py-2 rounded-full">✓ Selected</span>
                </div>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

