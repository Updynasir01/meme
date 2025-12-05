import { useLanguage } from '../context/LanguageContext'
import { getTranslation } from '../utils/translations'

export default function QuestionCard({ question }) {
  const { language } = useLanguage()
  const t = (key) => getTranslation(key, language)

  if (!question) return null

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 max-w-3xl mx-auto text-center border-2 border-gray-200">
      <h2 className="text-xl font-bold text-gray-600 mb-6 uppercase tracking-wide">{t('question')}</h2>
      <p className="text-3xl md:text-4xl font-bungee text-black leading-tight">{question}</p>
    </div>
  )
}

