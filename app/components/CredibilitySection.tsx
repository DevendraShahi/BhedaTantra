'use client'

import { useLanguage } from '../lib/i18n'

export default function CredibilitySection() {
  const { t } = useLanguage()

  return (
    <section className="py-16 lg:py-24 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
            {t('credibility.title')}
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-accent-600">
                {t('credibility.principlesTitle')}
              </h3>
              
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-accent-600 mt-1">✓</span>
                  <div>
                    <strong>{t('credibility.principle1Title')}</strong>
                    <p className="text-gray-600 dark:text-gray-300">{t('credibility.principle1Desc')}</p>
                  </div>
                </li>
                
                <li className="flex items-start gap-3">
                  <span className="text-accent-600 mt-1">✓</span>
                  <div>
                    <strong>{t('credibility.principle2Title')}</strong>
                    <p className="text-gray-600 dark:text-gray-300">{t('credibility.principle2Desc')}</p>
                  </div>
                </li>
                
                <li className="flex items-start gap-3">
                  <span className="text-accent-600 mt-1">✓</span>
                  <div>
                    <strong>{t('credibility.principle3Title')}</strong>
                    <p className="text-gray-600 dark:text-gray-300">{t('credibility.principle3Desc')}</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-white dark:bg-gray-900 p-8 rounded-lg shadow-sm">
              <h4 className="text-lg font-semibold mb-4">{t('credibility.fundingTitle')}</h4>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                {t('credibility.fundingDesc')}
              </p>
              
              <div className="border-l-4 border-accent-600 pl-4">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {t('credibility.communityNote')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}