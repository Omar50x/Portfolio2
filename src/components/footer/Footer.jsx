import React from 'react'
import './footer.css'
import {FaFacebookF} from 'react-icons/fa'
import {FiInstagram} from 'react-icons/fi'
import {IoLogoYoutube} from 'react-icons/io'
import { useTranslation } from 'react-i18next'

const links = [
  { href: '#header', key: 'home' },
  { href: '#about', key: 'about' },
  { href: '#experience', key: 'experience' },
  { href: '#portfolio', key: 'portfolio' },
  { href: '#contact', key: 'contact' },
]

const socials = [
  { href: 'https://www.facebook.com/omar.zakri.56/', key: 'facebook', Icon: FaFacebookF },
  { href: 'https://www.instagram.com/zekri530/?hl=fr', key: 'instagram', Icon: FiInstagram },
  { href: 'https://www.youtube.com/channel/UCovJM23WgKRdG-LwZl3Ukdw', key: 'youtube', Icon: IoLogoYoutube },
]

const Footer = () => {
  const { t } = useTranslation()

  return (
    <footer>
      <a href="#header" className="footer__logo">Omar Zekri</a>
      <ul className="permalinks">
        {
          links.map(({ href, key }) => (
            <li key={href}><a href={href}>{t(`footer.links.${key}`)}</a></li>
          ))
        }
      </ul>
      <div className="footer__socials">
        {
          socials.map(({ href, key, Icon }) => (
            <a key={key} href={href} target="_blank" rel="noreferrer" aria-label={t(`footer.socials.${key}`)}><Icon/></a>
          ))
        }
      </div>
      <div className="footer__copyright">
        <small>{t('footer.copyright')}</small>
      </div>
    </footer>
  )
}

export default Footer
