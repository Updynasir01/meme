import { useLanguage } from '../context/LanguageContext'
import { getTranslation } from '../utils/translations'

export default function LanguageSelector() {
  const { language, changeLanguage } = useLanguage()

  return (
    <div className="flex items-center gap-2">
      <select
        value={language}
        onChange={(e) => changeLanguage(e.target.value)}
        className="px-3 py-2 border-2 border-gray-300 rounded-xl bg-white text-gray-900 font-semibold cursor-pointer focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-gray-900 transition-all"
      >
        <option value="en">🇬🇧 English</option>
        <option value="ar">🇸🇦 العربية</option>
      </select>
    </div>
  )
}

