'use client'

import { useState } from 'react'
import { Download } from 'lucide-react'
import { useLanguage } from '../lib/i18n'

interface FormData {
  idea_title: string
  category: string
  summary: string
  impact_scope: string
  evidence_links: string
  age_bracket: string
  is_anonymous: boolean
  consent_to_publish: boolean
}

export default function IdeaForm() {
  const { t } = useLanguage()
  const [formData, setFormData] = useState<FormData>({
    idea_title: '',
    category: '',
    summary: '',
    impact_scope: '',
    evidence_links: '',
    age_bracket: '',
    is_anonymous: false,
    consent_to_publish: false,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [errors, setErrors] = useState<Partial<FormData>>({})
  const [submittedData, setSubmittedData] = useState<any>(null)

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {}

    if (!formData.idea_title.trim()) {
      newErrors.idea_title = t('form.errors.titleRequired')
    }
    if (!formData.category) {
      newErrors.category = t('form.errors.categoryRequired')
    }
    if (!formData.summary.trim()) {
      newErrors.summary = t('form.errors.summaryRequired')
    }
    if (formData.summary.length > 500) {
      newErrors.summary = t('form.errors.summaryTooLong')
    }
    if (!formData.impact_scope) {
      newErrors.impact_scope = t('form.errors.impactRequired')
    }
    if (!formData.consent_to_publish) {
      newErrors.consent_to_publish = t('form.errors.consentRequired') as any
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) return

    setIsSubmitting(true)
    
    try {
      const response = await fetch('/api/ideas', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        const result = await response.json()
        setSubmitSuccess(true)
        setSubmittedData({ ...formData, id: result.id, created_at: new Date().toISOString() })
        
        // Reset form
        setFormData({
          idea_title: '',
          category: '',
          summary: '',
          impact_scope: '',
          evidence_links: '',
          age_bracket: '',
          is_anonymous: false,
          consent_to_publish: false,
        })
      } else {
        throw new Error('Submission failed')
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      alert(t('form.errors.submitFailed'))
    } finally {
      setIsSubmitting(false)
    }
  }

  const downloadData = (format: 'csv' | 'json') => {
    if (!submittedData) return

    let content: string
    let filename: string
    let mimeType: string

    if (format === 'json') {
      content = JSON.stringify(submittedData, null, 2)
      filename = `idea-${submittedData.id}.json`
      mimeType = 'application/json'
    } else {
      const headers = Object.keys(submittedData).join(',')
      const values = Object.values(submittedData).map(v => `"${v}"`).join(',')
      content = `${headers}\n${values}`
      filename = `idea-${submittedData.id}.csv`
      mimeType = 'text/csv'
    }

    const blob = new Blob([content], { type: mimeType })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
  }

  if (submitSuccess) {
    return (
      <section id="idea-form" className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-green-800 dark:text-green-200 mb-4">
                {t('form.success.title')}
              </h2>
              <p className="text-green-600 dark:text-green-300 mb-6">
                {t('form.success.message')}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => downloadData('json')}
                  className="flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  {t('form.success.downloadJson')}
                </button>
                <button
                  onClick={() => downloadData('csv')}
                  className="flex items-center justify-center gap-2 px-4 py-2 border border-green-600 text-green-600 rounded-lg hover:bg-green-50 dark:hover:bg-green-900/20 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  {t('form.success.downloadCsv')}
                </button>
              </div>
              
              <button
                onClick={() => setSubmitSuccess(false)}
                className="mt-4 text-green-600 dark:text-green-300 hover:underline"
              >
                {t('form.success.submitAnother')}
              </button>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="idea-form" className="py-16 lg:py-24 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-bold text-center text-gray-900 dark:text-white mb-8">
            {t('form.title')}
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="form-label">
                {t('form.fields.ideaTitle')} *
              </label>
              <input
                type="text"
                className="form-input"
                value={formData.idea_title}
                onChange={(e) => setFormData({ ...formData, idea_title: e.target.value })}
                placeholder={t('form.placeholders.ideaTitle')}
              />
              {errors.idea_title && (
                <p className="text-red-500 text-sm mt-1">{errors.idea_title}</p>
              )}
            </div>

            <div>
              <label className="form-label">
                {t('form.fields.category')} *
              </label>
              <select
                className="form-input"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              >
                <option value="">{t('form.placeholders.selectCategory')}</option>
                <option value="debate">{t('form.categories.debate')}</option>
                <option value="fact-check">{t('form.categories.factCheck')}</option>
                <option value="policy-explainer">{t('form.categories.policyExplainer')}</option>
                <option value="local-issue">{t('form.categories.localIssue')}</option>
                <option value="youth-voice">{t('form.categories.youthVoice')}</option>
                <option value="other">{t('form.categories.other')}</option>
              </select>
              {errors.category && (
                <p className="text-red-500 text-sm mt-1">{errors.category}</p>
              )}
            </div>

            <div>
              <label className="form-label">
                {t('form.fields.summary')} * ({formData.summary.length}/500)
              </label>
              <textarea
                className="form-input h-32"
                value={formData.summary}
                onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                placeholder={t('form.placeholders.summary')}
                maxLength={500}
              />
              {errors.summary && (
                <p className="text-red-500 text-sm mt-1">{errors.summary}</p>
              )}
            </div>

            <div>
              <label className="form-label">
                {t('form.fields.impactScope')} *
              </label>
              <select
                className="form-input"
                value={formData.impact_scope}
                onChange={(e) => setFormData({ ...formData, impact_scope: e.target.value })}
              >
                <option value="">{t('form.placeholders.selectScope')}</option>
                <option value="local">{t('form.scopes.local')}</option>
                <option value="provincial">{t('form.scopes.provincial')}</option>
                <option value="national">{t('form.scopes.national')}</option>
              </select>
              {errors.impact_scope && (
                <p className="text-red-500 text-sm mt-1">{errors.impact_scope}</p>
              )}
            </div>

            <div>
              <label className="form-label">
                {t('form.fields.evidenceLinks')}
              </label>
              <input
                type="text"
                className="form-input"
                value={formData.evidence_links}
                onChange={(e) => setFormData({ ...formData, evidence_links: e.target.value })}
                placeholder={t('form.placeholders.evidenceLinks')}
              />
            </div>

            <div>
              <label className="form-label">
                {t('form.fields.ageBracket')}
              </label>
              <select
                className="form-input"
                value={formData.age_bracket}
                onChange={(e) => setFormData({ ...formData, age_bracket: e.target.value })}
              >
                <option value="">{t('form.placeholders.selectAge')}</option>
                <option value="under-18">{t('form.ages.under18')}</option>
                <option value="18-24">{t('form.ages.age1824')}</option>
                <option value="25-34">{t('form.ages.age2534')}</option>
                <option value="35-44">{t('form.ages.age3544')}</option>
                <option value="45-54">{t('form.ages.age4554')}</option>
                <option value="55-64">{t('form.ages.age5564')}</option>
                <option value="65+">{t('form.ages.age65plus')}</option>
              </select>
            </div>

            <div className="space-y-4">
              <label className="flex items-start gap-3">
                <input
                  type="checkbox"
                  className="mt-1"
                  checked={formData.is_anonymous}
                  onChange={(e) => setFormData({ ...formData, is_anonymous: e.target.checked })}
                />
                <span className="text-sm text-gray-600 dark:text-gray-300">
                  {t('form.fields.anonymous')}
                </span>
              </label>

              <label className="flex items-start gap-3">
                <input
                  type="checkbox"
                  className="mt-1"
                  checked={formData.consent_to_publish}
                  onChange={(e) => setFormData({ ...formData, consent_to_publish: e.target.checked })}
                />
                <span className="text-sm text-gray-600 dark:text-gray-300">
                  {t('form.fields.consentPublish')} *
                </span>
              </label>
              {errors.consent_to_publish && (
                <p className="text-red-500 text-sm">{errors.consent_to_publish as string}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary w-full"
            >
              {isSubmitting ? t('form.submitting') : t('form.submit')}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}