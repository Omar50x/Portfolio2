import React from 'react'
import './nav.css'
import {AiOutlineHome} from 'react-icons/ai'
import {AiOutlineUser} from 'react-icons/ai'
import {BiBook} from 'react-icons/bi'
import {RiServiceLine} from 'react-icons/ri'
import {BiMessageSquareDetail} from 'react-icons/bi'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import LanguageSwitcher from './LanguageSwitcher'

const links = [
  { href: '#header', key: 'home', Icon: AiOutlineHome },
  { href: '#about', key: 'about', Icon: AiOutlineUser },
  { href: '#experience', key: 'skills', Icon: BiBook },
  { href: '#portfolio', key: 'portfolio', Icon: RiServiceLine },
  { href: '#contact', key: 'contact', Icon: BiMessageSquareDetail },
]

const Nav = () => {
  const [activeNav, setActiveNav] = useState('#header')
  const { t } = useTranslation()

  return (
    <nav>
      {
        links.map(({ href, key, Icon }) => (
          <a
            key={href}
            href={href}
            onClick={() => setActiveNav(href)}
            className={activeNav === href ? 'active' : ''}
            aria-label={t(`nav.${key}`)}
            title={t(`nav.${key}`)}
          ><Icon/></a>
        ))
      }
      <LanguageSwitcher />
    </nav>
  )
}

export default Nav
