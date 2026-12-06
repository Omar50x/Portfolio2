test('honours ?lang=fr from the URL', async () => {
  window.history.pushState({}, '', '/?lang=fr')
  window.localStorage.clear()
  jest.resetModules()

  const i18n = (await import('../i18n')).default

  expect(i18n.resolvedLanguage).toBe('fr')
  expect(document.documentElement.lang).toBe('fr')
  expect(document.title).toBe('Omar Zekri | Développeur Fullstack')
  expect(window.localStorage.getItem('lang')).toBe('fr')
})

test('maps regional codes like fr-CA onto fr', async () => {
  window.history.pushState({}, '', '/?lang=fr-CA')
  window.localStorage.clear()
  jest.resetModules()

  const i18n = (await import('../i18n')).default

  expect(i18n.resolvedLanguage).toBe('fr')
})

test('falls back to English for an unsupported language', async () => {
  window.history.pushState({}, '', '/?lang=de')
  window.localStorage.clear()
  jest.resetModules()

  const i18n = (await import('../i18n')).default

  expect(i18n.resolvedLanguage).toBe('en')
})
