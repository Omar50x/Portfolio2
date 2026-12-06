import React from 'react'
import { useTranslation } from 'react-i18next'

const CTA = () => {
  const { t } = useTranslation()

  return (
    <div className='cta'>
        <a
          href={`${process.env.PUBLIC_URL}/${encodeURIComponent(t('header.cvFile'))}`}
          download={t('header.cvFileName')}
          className='btn'
        >{t('header.downloadCv')}</a>
        <a href="#contact" className='btn btn-primary'>{t('header.letsTalk')}</a>
    </div>
  )
}

export default CTA
