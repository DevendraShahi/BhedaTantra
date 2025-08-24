'use client'

import { useState } from 'react'
import { Play, X } from 'lucide-react'
import { useLanguage } from '../lib/i18n'

export default function Hero() {
  const [showVideo, setShowVideo] = useState(false)
  const { t } = useLanguage()

  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-accent-50 to-orange-50 dark:from-gray-800 dark:to-gray-900"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6 animate-fade-in">
            {t('hero.tagline')}
          </h1>
          
          <p className="text-xl lg:text-2xl text-gray-600 dark:text-gray-300 mb-8 animate-slide-up">
            {t('hero.subtitle')}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <button
              onClick={() => setShowVideo(true)}
              className="btn-primary flex items-center gap-2"
            >
              <Play className="w-5 h-5" />
              {t('hero.watchButton')}
            </button>
            
            <a href="#idea-form" className="btn-secondary">
              {t('hero.contributeButton')}
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="text-center">
              <div className="w-16 h-16 bg-accent-100 dark:bg-accent-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🗣️</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">{t('pillars.transparency')}</h3>
              <p className="text-gray-600 dark:text-gray-400">{t('pillars.transparencyDesc')}</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-accent-100 dark:bg-accent-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🤝</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">{t('pillars.inclusivity')}</h3>
              <p className="text-gray-600 dark:text-gray-400">{t('pillars.inclusivityDesc')}</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-accent-100 dark:bg-accent-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📊</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">{t('pillars.evidence')}</h3>
              <p className="text-gray-600 dark:text-gray-400">{t('pillars.evidenceDesc')}</p>
            </div>
          </div>
        </div>
      </div>

      {/* YouTube Modal */}
      {showVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
          <div className="relative w-full max-w-4xl mx-4">
            <button
              onClick={() => setShowVideo(false)}
              className="absolute -top-10 right-0 text-white hover:text-gray-300"
            >
              <X className="w-8 h-8" />
            </button>
            <div className="aspect-video">
              <iframe
                src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                title="bhedatantra Introduction"
                className="w-full h-full rounded-lg"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}