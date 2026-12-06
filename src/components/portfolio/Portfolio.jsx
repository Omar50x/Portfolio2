import React from 'react'
import './portfolio.css'
import { useTranslation } from 'react-i18next'

import IMG1 from '../../assets/portfolio1.png'
import IMG2 from '../../assets/portfolio2.png'
import IMG3 from '../../assets/portfolio3.png'
import IMG4 from '../../assets/portfolio4.png'
import IMG5 from '../../assets/portfolio5.png'

import burhankIMG from '../../assets/burhank.png'
import goieltsIMG from '../../assets/goielts.png'
import alexIMG from '../../assets/alex.png'
import proinsightsIMG from '../../assets/proinsights.png'
import havanatextileIMG from '../../assets/havanatextile.png'
import britchamIMG from '../../assets/britcham.png'
import autogoldpriceIMG from '../../assets/autogoldprice.png'
import mnexpressIMG from '../../assets/mnexpress.png'
import azexpressIMG from '../../assets/azexpress.png'

// Images and URLs live here; every project description is translated and
// looked up as portfolio.<group>.<id> in the locale files.
const myWork = [
  { id: 2, image: IMG1, video: '', demo: '' },
  { id: 3, image: IMG2, video: '', demo: '' },
  { id: 4, image: IMG3, video: '', demo: '' },
  { id: 5, image: IMG4, video: '', demo: '' },
  { id: 6, image: IMG5, video: '', demo: '' },
]

const workParticipated = [
  { id: 1, image: burhankIMG, video: '', demo: 'https://burhank.com/' },
  { id: 2, image: goieltsIMG, video: '', demo: 'https://goielts.ai/' },
  { id: 3, image: alexIMG, video: '', demo: 'https://alex-sa.com/' },
  { id: 4, image: proinsightsIMG, video: '', demo: 'https://proinsights.ai/' },
  { id: 5, image: havanatextileIMG, video: '', demo: 'https://havanatextile.com/' },
  { id: 6, image: britchamIMG, video: '', demo: 'https://britcham.ma/' },
  { id: 7, image: autogoldpriceIMG, video: '', demo: 'https://www.autogoldprice.gold/' },
  { id: 8, image: mnexpressIMG, video: '', demo: 'https://www.mnexpress.ma/' },
  { id: 9, image: azexpressIMG, video: '', demo: 'http://azexpress.ma/' },
]

const ProjectList = ({ projects, group }) => {
  const { t } = useTranslation()

  return (
    <div className="container portfolio__container">
      {
        projects.map(({ id, image, video, demo }) => {
          const title = t(`portfolio.${group}.${id}`)

          return (
            <article key={id} className="portfolio__item">
              <div className="portfolio__item-image">
                <img src={image} alt={title} />
              </div>
              <h3>{title}</h3>
              <div className="portfolio__item-cta">
                <a href={video} className="btn">{t('portfolio.video')}</a>
                <a href={demo} className="btn btn-primary" target='_blank' rel='noreferrer'>{t('portfolio.demo')}</a>
              </div>
            </article>
          )
        })
      }
    </div>
  )
}

const Portfolio = () => {
  const { t } = useTranslation()

  return (
    <section id='portfolio'>
      <h5>{t('portfolio.subtitle')}</h5>
      <h2>{t('portfolio.title')}</h2>
      <ProjectList projects={workParticipated} group='participated' />
      <h5 className='MyRecentWork'>{t('portfolio.recentWork')}</h5>
      <ProjectList projects={myWork} group='myWork' />
    </section>
  )
}

export default Portfolio
