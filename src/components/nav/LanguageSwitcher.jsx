import React from 'react'
import { useTranslation } from 'react-i18next'

const LanguageSwitcher = () => {
  const { t, i18n } = useTranslation()

  const next = i18n.resolvedLanguage === 'fr' ? 'en' : 'fr'
  const label = t('language.switchTo', { language: t(`language.${next}`) })

  return (
    <button
      type='button'
      className='nav__lang'
      onClick={() => i18n.changeLanguage(next)}
      aria-label={label}
      title={label}
    >
      {next.toUpperCase()}
    </button>
  )
}

export default LanguageSwitcher
