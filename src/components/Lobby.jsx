import { useLanguage } from '../context/LanguageContext'
import { getTranslation } from '../utils/translations'

export default function Lobby({ players, isAdmin, onStartGame }) {
  const { language } = useLanguage()
  const t = (key) => getTranslation(key, language)

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 max-w-2xl mx-auto border-2 border-gray-200">
      <h2 className="text-4xl md:text-5xl font-bungee text-black mb-8 text-center">{t('lobby')}</h2>
      
      <div className="mb-8">
        <h3 className="text-xl font-bold text-gray-800 mb-4">{t('players')} ({players.length})</h3>
        <div className="space-y-3">
          {players.map((player, index) => (
            <div 
              key={index}
              className="bg-gray-50 rounded-xl p-4 border-2 border-gray-200 flex items-center justify-between hover:bg-gray-100 transition-colors"
            >
              <span className="text-gray-900 font-semibold text-lg">
                {player.name}
                {player.isAdmin && (
                  <span className="ml-3 text-xs bg-gray-900 text-white px-3 py-1 rounded-full font-bold">{t('admin')}</span>
                )}
              </span>
              <span className="text-gray-600 font-medium">{t('score')}: {player.score || 0}</span>
            </div>
          ))}
        </div>
      </div>

      {isAdmin && (
        <button
          onClick={onStartGame}
          disabled={players.length < 2}
          className="w-full bg-gray-900 hover:bg-gray-800 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:hover:scale-100"
        >
          {players.length < 2 ? t('waitingForPlayers') : t('startGame')}
        </button>
      )}

      {!isAdmin && (
        <div className="text-center text-gray-600 text-lg font-medium bg-gray-50 rounded-xl p-6 border-2 border-gray-200">
          {t('waitingForAdmin')}
        </div>
      )}
    </div>
  )
}

