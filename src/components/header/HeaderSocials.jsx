import React from 'react'
import {BsLinkedin} from 'react-icons/bs'
import {FaGithub} from 'react-icons/fa'
import {FiYoutube} from 'react-icons/fi'
import { useTranslation } from 'react-i18next'

const HeaderSocials = () => {
  const { t } = useTranslation()

  return (
    <div className='header__socials'>
        <a href="https://www.linkedin.com/in/omar-zekri-0483b8235/" target="_blank" rel="noreferrer" aria-label={t('header.socials.linkedin')}><BsLinkedin/></a>
        <a href="https://github.com/Omar50x" target="_blank" rel="noreferrer" aria-label={t('header.socials.github')}><FaGithub/></a>
        <a href="https://www.youtube.com/channel/UCovJM23WgKRdG-LwZl3Ukdw" target="_blank" rel="noreferrer" aria-label={t('header.socials.youtube')}><FiYoutube/></a>
    </div>
  )
}

export default HeaderSocials
