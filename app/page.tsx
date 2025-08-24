'use client'

import { useEffect, useState } from 'react'
import Logo from './components/Logo'
import Hero from './components/Hero'
import TeaserMarquee from './components/TeaserMarquee'
import ProblemSection from './components/ProblemSection'
import CredibilitySection from './components/CredibilitySection'
import IdeaForm from './components/IdeaForm'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import LangToggle from './components/LangToggle'

export default function Home() {
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    // Check for dark mode preference
    const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    setDarkMode(isDark)
    document.documentElement.classList.toggle('dark', isDark)
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
    document.documentElement.classList.toggle('dark', !darkMode)
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors">
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Logo />
          <div className="flex items-center gap-4">
            <LangToggle />
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
          </div>
        </div>
      </header>

      <main>
        <Hero />
        <TeaserMarquee />
        <ProblemSection />
        <CredibilitySection />
        <IdeaForm />
        <FAQ />
      </main>

      <Footer />
    </div>
  )
}