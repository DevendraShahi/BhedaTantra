'use client'

import { Youtube, Mail, ExternalLink } from 'lucide-react'
import { useLanguage } from '../lib/i18n'
import Logo from './Logo'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Logo />
            <p className="mt-4 text-gray-300">
              {t('footer.mission')}
            </p>
            
            <div className="flex gap-4 mt-6">
              <a
                href="https://youtube.com/@bhedatantra"
                className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a
                href="mailto:hello@bhedatantra.com"
                className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t('footer.quickLinks')}</h3>
            <ul className="space-y-2">
              <li>
                <a href="#idea-form" className="text-gray-300 hover:text-white transition-colors">
                  {t('footer.submitIdea')}
                </a>
              </li>
              <li>
                <a href="https://youtube.com/@bhedatantra" className="text-gray-300 hover:text-white transition-colors flex items-center gap-1">
                  {t('footer.watchVideos')}
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{t('footer.about')}</h3>
            <ul className="space-y-2">
              <li>
                <span className="text-gray-300">
                  {t('footer.communityDriven')}
                </span>
              </li>
              <li>
                <span className="text-gray-300">
                  {t('footer.zeroCost')}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; 2025 bhedatantra. {t('footer.rights')}</p>
        </div>
      </div>
    </footer>
  )
}