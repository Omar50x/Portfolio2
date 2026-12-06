import React from 'react'
import './experience.css'
import {BsPatchCheckFill} from 'react-icons/bs'
import { useTranslation } from 'react-i18next'

// Skill names stay in code (they are proper nouns, identical in every
// language); only the group headings and the level labels are translated.
const skillGroups = [
  {
    key: 'frontend',
    className: 'experience__frontend',
    skills: [
      { name: 'HTML', level: 'experienced' },
      { name: 'CSS', level: 'experienced' },
      { name: 'JavaScript', level: 'experienced' },
      { name: 'TypeScript', level: 'experienced' },
      { name: 'Bootstrap', level: 'experienced' },
      { name: 'Tailwind CSS', level: 'experienced' },
      { name: 'React', level: 'experienced' },
      { name: 'Next.js', level: 'experienced' },
      { name: 'Vue.js', level: 'experienced' },
      { name: 'Nuxt.js', level: 'experienced' },
      { name: 'Angular', level: 'experienced' },
    ],
  },
  {
    key: 'backend',
    className: 'experience__backend',
    skills: [
      { name: 'Node.js', level: 'experienced' },
      { name: 'Express.js', level: 'experienced' },
      { name: 'PHP', level: 'experienced' },
      { name: 'Laravel', level: 'experienced' },
      { name: 'WordPress', level: 'experienced' },
    ],
  },
  {
    key: 'databases',
    className: 'experience__db',
    skills: [
      { name: 'MySQL', level: 'experienced' },
      { name: 'PostgreSQL', level: 'experienced' },
      { name: 'MongoDB', level: 'experienced' },
    ],
  },
  {
    key: 'tools',
    className: 'experience__tools',
    skills: [
      { name: 'Git', level: 'experienced' },
      { name: 'Docker', level: 'experienced' },
    ],
  },
]

const Experience = () => {
  const { t } = useTranslation()

  return (
    <section id='experience'>
      <h5>{t('experience.subtitle')}</h5>
      <h2>{t('experience.title')}</h2>
      <div className="container experience__container">
        {
          skillGroups.map(({ key, className, skills }) => (
            <div className={className} key={key}>
              <h3>{t(`experience.groups.${key}`)}</h3>
              <div className="experience__content">
                {
                  skills.map(({ name, level }) => (
                    <article className="experience__details" key={name}>
                      <BsPatchCheckFill className='experience__details-icon'/>
                      <div>
                        <h4>{name}</h4>
                        <small className='text-light'>{t(`experience.levels.${level}`)}</small>
                      </div>
                    </article>
                  ))
                }
              </div>
            </div>
          ))
        }
      </div>
    </section>
  )
}

export default Experience
