import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

import en from './locales/en.json'
import fr from './locales/fr.json'

export const SUPPORTED_LANGUAGES = ['en', 'fr']

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      fr: { translation: fr },
    },
    supportedLngs: SUPPORTED_LANGUAGES,
    fallbackLng: 'en',
    // Treat fr-FR, fr-CA, en-GB... as plain fr / en.
    load: 'languageOnly',
    interpolation: { escapeValue: false },
    detection: {
      // ?lang=fr wins so links stay shareable, then the visitor's previous
      // choice, then the browser's own language.
      order: ['querystring', 'localStorage', 'navigator'],
      lookupQuerystring: 'lang',
      lookupLocalStorage: 'lang',
      caches: ['localStorage'],
    },
  })

// index.html ships a hardcoded lang="en"; keep it and the page metadata in
// sync so screen readers and translation tools see the real language.
const syncDocumentLanguage = () => {
  document.documentElement.lang = i18n.resolvedLanguage || 'en'
  document.title = i18n.t('meta.title')

  let description = document.querySelector('meta[name="description"]')
  if (!description) {
    description = document.createElement('meta')
    description.setAttribute('name', 'description')
    document.head.appendChild(description)
  }
  description.setAttribute('content', i18n.t('meta.description'))
}

syncDocumentLanguage()
i18n.on('languageChanged', syncDocumentLanguage)

export default i18n
