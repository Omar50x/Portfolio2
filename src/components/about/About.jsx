import React from 'react'
import './about.css'
import ME from '../../assets/me-about.png'
import {FaAward} from 'react-icons/fa'
import {FiUsers} from 'react-icons/fi'
import {VscFolderLibrary} from 'react-icons/vsc'
import { useTranslation } from 'react-i18next'

const cards = [
  { key: 'experience', Icon: FaAward },
  { key: 'clients', Icon: FiUsers },
  { key: 'projects', Icon: VscFolderLibrary },
]

const About = () => {
  const { t } = useTranslation()

  return (
    <section id='about'>
      <h5>{t('about.subtitle')}</h5>
      <h2>{t('about.title')}</h2>

      <div className="container about__container">
        <div className="about__me">
          <div className="about__me-image">
            <img src={ME} alt={t('about.photoAlt')} />
          </div>
        </div>

        <div className="about__content">
          <div className="about__cards">
            {
              cards.map(({ key, Icon }) => (
                <article className='about__card' key={key}>
                  <Icon className='about__icon'/>
                  <h5>{t(`about.cards.${key}.title`)}</h5>
                  <small>{t(`about.cards.${key}.detail`)}</small>
                </article>
              ))
            }
          </div>

          <p>{t('about.bio')}</p>

          <a href="#contact" className='btn btn-primary'>{t('about.cta')}</a>
        </div>
      </div>
    </section>
  )
}

export default About
