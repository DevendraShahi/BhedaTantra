'use client'

import { useLanguage } from '../lib/i18n'

export default function TeaserMarquee() {
  const { t } = useLanguage()
  
  const keywords = [
    t('marquee.debates'),
    t('marquee.factChecks'),
    t('marquee.youthVoices'),
    t('marquee.localIssues'),
    t('marquee.policyExplainers'),
  ]

  return (
    <div className="bg-accent-600 text-white py-4 overflow-hidden">
      <div className="animate-marquee whitespace-nowrap">
        <span className="text-lg font-medium">
          {keywords.map((keyword, index) => (
            <span key={index}>
              {keyword}
              {index < keywords.length - 1 && ' • '}
            </span>
          ))}
        </span>
      </div>
    </div>
  )
}