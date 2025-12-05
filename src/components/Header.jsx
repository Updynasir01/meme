import { useNavigate } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { getTranslation } from '../utils/translations'
import LanguageSelector from './LanguageSelector'

export default function Header({ roomId }) {
  const navigate = useNavigate()
  const { language } = useLanguage()
  const t = (key) => getTranslation(key, language)

  const handleExit = () => {
    localStorage.clear()
    navigate('/')
  }

  return (
    <div className="bg-white shadow-md border-b-2 border-gray-200">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bungee text-black">MemeMash</h1>
          <p className="text-sm text-gray-600">{t('roomCode')}: <span className="font-mono font-bold text-gray-800">{roomId}</span></p>
        </div>
        <div className="flex items-center gap-4">
          <LanguageSelector />
          <button
            onClick={handleExit}
            className="bg-gray-900 hover:bg-gray-800 text-white font-bold py-2 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            {t('exitRoom')}
          </button>
        </div>
      </div>
    </div>
  )
}

