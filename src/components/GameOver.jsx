import { useNavigate } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { getTranslation } from '../utils/translations'

export default function GameOver({ players }) {
  const navigate = useNavigate()
  const { language } = useLanguage()
  const t = (key) => getTranslation(key, language)
  const sortedPlayers = [...players].sort((a, b) => (b.score || 0) - (a.score || 0))

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 max-w-2xl mx-auto text-center border-2 border-gray-200">
      <h2 className="text-4xl md:text-5xl font-bungee text-black mb-8">{t('gameOver')}</h2>
      
      <div className="mb-8">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">{t('finalScores')}</h3>
        <div className="space-y-3">
          {sortedPlayers.map((player, index) => (
            <div 
              key={player.id}
              className={`bg-gray-50 rounded-xl p-4 border-2 flex items-center justify-between ${
                index === 0 ? 'border-gray-900 bg-gray-100' : 'border-gray-200'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl font-bold text-gray-400 w-8">#{index + 1}</span>
                <span className="text-gray-900 font-bold text-lg">
                  {player.name}
                  {index === 0 && <span className="ml-2">👑</span>}
                </span>
              </div>
              <span className="text-gray-800 font-bold text-xl">{player.score || 0} {t('points')}</span>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={() => {
          localStorage.clear()
          navigate('/')
        }}
        className="w-full bg-gray-900 hover:bg-gray-800 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
      >
        {t('playAgain')}
      </button>
    </div>
  )
}

