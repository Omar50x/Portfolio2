import React from 'react'
import './contact.css'
import {MdOutlineMail} from 'react-icons/md'
import {RiMessengerLine} from 'react-icons/ri'
import {BsWhatsapp} from 'react-icons/bs'
import { useRef } from 'react'
import emailjs from 'emailjs-com'
import { useTranslation } from 'react-i18next'

const options = [
  { key: 'email', Icon: MdOutlineMail, value: 'omarzekri217@gmail.com', href: 'mailto:omarzekri217@gmail.com' },
  { key: 'messenger', Icon: RiMessengerLine, value: 'OmarZekri', href: 'https://www.facebook.com/omar.zakri.56/' },
  { key: 'whatsapp', Icon: BsWhatsapp, value: '+212 0643076263', href: 'https://wa.me/+2120643076263' },
]

const Contact = () => {
  const form = useRef();
  const { t } = useTranslation()

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm('service_b00kojs', 'template_4vfj4va', form.current, 'Lz5vAAid0E-nhKKeZ');

    e.target.reset();
  };

  return (
    <section id='contact'>
      <h5>{t('contact.subtitle')}</h5>
      <h2>{t('contact.title')}</h2>
      <div className="container contact__container">
        <div className="contact__options">
          {
            options.map(({ key, Icon, value, href }) => (
              <article className="contact__option" key={key}>
                <Icon className='contact__option-icon' />
                <h4>{t(`contact.options.${key}`)}</h4>
                <h5>{value}</h5>
                <a href={href} target="_blank" rel="noreferrer">{t('contact.send')}</a>
              </article>
            ))
          }
        </div>
        {/* End Of Contact Options */}
        <form ref={form} onSubmit={sendEmail}>
          <input type="text" name='name' placeholder={t('contact.form.name')} required />
          <input type="email" name='email' placeholder={t('contact.form.email')} required />
          <textarea name="message" rows="7" placeholder={t('contact.form.message')} required></textarea>
          <button type='submit' className='btn btn-primary'>{t('contact.form.submit')}</button>
        </form>
      </div>
    </section>
  )
}

export default Contact
