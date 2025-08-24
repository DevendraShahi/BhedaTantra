'use client'

import { Languages } from 'lucide-react'
import { useLanguage } from '../lib/i18n'

export default function LangToggle() {
  const { language, setLanguage } = useLanguage()

  return (
    <div className="flex items-center gap-2">
      <Languages className="w-4 h-4 text-gray-500" />
      <button
        onClick={() => setLanguage(language === 'en' ? 'ne' : 'en')}
        className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-accent-600 transition-colors"
      >
        {language === 'en' ? 'नेपाली' : 'English'}
      </button>
    </div>
  )
}