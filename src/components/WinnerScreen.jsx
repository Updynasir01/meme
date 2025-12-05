import { useLanguage } from '../context/LanguageContext'
import { getTranslation } from '../utils/translations'

export default function WinnerScreen({ winner, isAdmin, onNextRound }) {
  const { language } = useLanguage()
  const t = (key) => getTranslation(key, language)

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 max-w-2xl mx-auto text-center border-2 border-gray-200">
      <div className="mb-6">
        <h2 className="text-4xl md:text-5xl font-bungee text-black mb-4">{t('roundWinner')}</h2>
        <p className="text-2xl md:text-3xl font-bold text-gray-900">{winner.playerName}</p>
        <p className="text-gray-600 mt-2 text-lg">{t('score')}: {winner.newScore}</p>
      </div>

      <div className="mb-8">
        <img
          src={winner.memeUrl}
          alt="Winning meme"
          className="max-w-full h-auto rounded-xl mx-auto shadow-xl border-2 border-gray-200"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/500x500?text=Winning+Meme'
          }}
        />
      </div>

      {isAdmin && (
        <button
          onClick={onNextRound}
          className="w-full bg-gray-900 hover:bg-gray-800 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
        >
          {t('nextRound')}
        </button>
      )}

      {!isAdmin && (
        <div className="text-gray-600 text-lg font-medium bg-gray-50 rounded-xl p-6 border-2 border-gray-200">
          {t('waitingForNextRound')}
        </div>
      )}
    </div>
  )
}

