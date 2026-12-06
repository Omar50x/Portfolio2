import { act } from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import App from '../App'
import i18n from '../i18n'

beforeEach(async () => {
  window.localStorage.clear()
  await act(async () => { await i18n.changeLanguage('en') })
})

test('renders English, then switches the whole page to French', async () => {
  render(<App />)

  // English content from several different components
  screen.getByText('Fullstack Developer')
  screen.getByText('About Me')
  screen.getByText('My Skills')
  screen.getByPlaceholderText('Your Full Name')
  screen.getByText('Download CV')
  expect(screen.getAllByText('Live Demo').length).toBe(14)
  expect(screen.getAllByText('Experienced').length).toBe(21)

  // The switcher offers the other language
  const toggle = screen.getByRole('button', { name: 'Switch to French' })
  expect(toggle.textContent).toBe('FR')

  fireEvent.click(toggle)

  // Same components, now in French
  screen.getByText('Développeur Fullstack')
  screen.getByText('À propos de moi')
  screen.getByText('Mes compétences')
  screen.getByPlaceholderText('Votre nom complet')
  screen.getByText('Télécharger le CV')
  expect(screen.getAllByText('Démo en ligne').length).toBe(14)
  expect(screen.getAllByText('Expérimenté').length).toBe(21)

  // Project descriptions are translated too
  expect(screen.getAllByText(/Site de livraison permettant au client/).length).toBe(2)

  // Document metadata and the persisted choice follow
  expect(document.documentElement.lang).toBe('fr')
  expect(document.title).toBe('Omar Zekri | Développeur Fullstack')
  expect(window.localStorage.getItem('lang')).toBe('fr')

  // And the toggle now points back to English
  screen.getByRole('button', { name: 'Passer en anglais' })
})

test('icon-only links expose translated accessible names', async () => {
  await act(async () => { await i18n.changeLanguage('fr') })
  render(<App />)

  // 'Accueil' appears twice: the nav icon's aria-label and the footer link
  expect(screen.getAllByRole('link', { name: 'Accueil' }).length).toBe(2)
  screen.getByRole('link', { name: 'Compétences' })
  screen.getByRole('link', { name: 'Profil LinkedIn' })
  screen.getByRole('link', { name: 'Profil Facebook' })
})

test('no translation key is left unresolved in either language', async () => {
  for (const language of ['en', 'fr']) {
    await act(async () => { await i18n.changeLanguage(language) })
    const { container, unmount } = render(<App />)

    // An unresolved key renders as its own dotted path, e.g. "about.title"
    expect(container.textContent).not.toMatch(/\b[a-z]+\.[a-zA-Z]+\.[a-zA-Z0-9]+\b/)
    unmount()
  }
})

test('each language offers its own CV file, and the file exists', async () => {
  const fs = require('fs')
  const path = require('path')

  const expected = {
    en: 'Omar-Zekri-Full-Stack-Web-Developer.pdf',
    fr: 'Omar-Zekri-Developpeur-Web-Full-Stack.pdf',
  }

  for (const [language, file] of Object.entries(expected)) {
    await act(async () => { await i18n.changeLanguage(language) })
    const { unmount } = render(<App />)

    const link = screen.getByText(language === 'fr' ? 'Télécharger le CV' : 'Download CV')
    expect(link.getAttribute('href')).toBe(`/${file}`)
    expect(link.getAttribute('download')).toBe(file)
    expect(fs.existsSync(path.join(process.cwd(), 'public', file))).toBe(true)

    unmount()
  }
})
