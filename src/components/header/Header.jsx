import React from 'react'
import './header.css'
import CTA from './CTA'
import ME from '../../assets/me.png'
import HeaderSocials from './HeaderSocials'
import { useTranslation } from 'react-i18next'

const Header = () => {
  const { t } = useTranslation()

  return (
    <header id="header">
        <div className="container header__container">
            <h5>{t('header.greeting')}</h5>
            <h1>Omar Zekri</h1>
            <h5 className="text-light">{t('header.role')}</h5>
            <CTA />
            <HeaderSocials />

            <div className="me">
              <div className='img-div'>
              <img src={ME} alt={t('header.photoAlt')} />
              </div>
            </div>

            <a href="#contact" className='scroll__down'>{t('header.scrollDown')}</a>
        </div>
    </header>
  )
}

export default Header
