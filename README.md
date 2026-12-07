# Portfolio — Omar Zekri

[![Netlify Status](https://api.netlify.com/api/v1/badges/b4a13659-2736-4a88-986a-441ef0f68d0a/deploy-status)](https://app.netlify.com/projects/omar-zekri-portfolio/deploys)

Single-page portfolio built with Create React App 5, available in **English and French**.
Live at [omar-zekri-portfolio.netlify.app](https://omar-zekri-portfolio.netlify.app) —
append `?lang=fr` for the French version.

## Getting started

This project uses **pnpm**. Do not run `npm install` — a flat npm tree next to
pnpm's store makes ESLint resolve `eslint-config-react-app` twice and the build
fails with `Plugin "react" was conflicted between ...`.

```bash
pnpm install
pnpm start
```

`pnpm-workspace.yaml` holds two settings react-scripts 5 needs under pnpm:
`publicHoistPattern` (react-scripts resolves its ESLint plugins relative to its
own folder) and an `overrides` pin on `typescript` (@typescript-eslint v5 only
supports TypeScript < 5.2).

## Internationalisation

Translations live in [`src/i18n/locales`](src/i18n/locales) — one JSON file per
language, with identical key trees. Components read them through the
`useTranslation()` hook; no user-facing string belongs in a component.

Language selection, configured in [`src/i18n/index.js`](src/i18n/index.js),
resolves in this order:

1. `?lang=fr` in the URL — so a link can be shared already translated
2. the visitor's previous choice, persisted in `localStorage` under `lang`
3. the browser's own language (`fr-CA`, `fr-FR`… all map to `fr`)

English is the fallback for anything unsupported. Changing the language also
updates `<html lang>`, the page title and the meta description.

### Adding or editing a string

1. Add the key to **both** `en.json` and `fr.json`.
2. Read it in the component with `t('section.key')`.

Project descriptions are keyed by project id (`portfolio.participated.3`),
while images, URLs and skill names stay in the components — they are the same
in every language.

### Adding a third language

1. Create `src/i18n/locales/<code>.json` with the same keys.
2. Register it in `resources` and `SUPPORTED_LANGUAGES` in `src/i18n/index.js`.
3. The switcher in [`src/components/nav/LanguageSwitcher.jsx`](src/components/nav/LanguageSwitcher.jsx)
   is a two-language toggle — turn it into a `<select>` or a menu.

### Tests

`pnpm test` renders the whole app in both languages and checks that the
switcher works, that icon-only links keep translated accessible names, and that
no translation key is left unresolved.

### The CV

Each language serves its own PDF from `public/`, chosen by two keys:

- `header.cvFile` — the file requested from `public/`
- `header.cvFileName` — the name the browser saves it under

| language | file |
| --- | --- |
| English | `Omar-Zekri-Full-Stack-Web-Developer.pdf` |
| French | `Omar-Zekri-Developpeur-Web-Full-Stack.pdf` |

To replace a CV, drop the new PDF in `public/` and update those two keys in
that language's JSON file — no code change. The filename is URL-encoded when
the link is built, so spaces and accents are safe.

### Known limitation

Because CRA renders on the client, the two languages are **not** separate
indexable URLs. That is fine for a human reader following `?lang=fr`, but
ranking in French search would need prerendering or a move to SSG/SSR.

---

# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
