# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Development Commands

```bash
npm run dev          # Start development server
npm run devi         # Start dev server with Node inspector
npm run build        # Build for production
npm start            # Start production server
npm run lint         # Run ESLint
npm run test         # Run Vitest tests
npm run tcv          # Tailwind config viewer
```

### Testing

Tests use Vitest with jsdom environment and React Testing Library. Test files are co-located with components (e.g., `Component.test.jsx`).

## Tech Stack

- **Framework**: Next.js 15 with React 18
- **Styling**: TailwindCSS 3.4 with Nord color theme, PostCSS
- **Animation**: Framer Motion 11, Animate.css
- **i18n**: next-translate (English, Portuguese, Dutch)
- **Forms**: Formspree integration with axios
- **SEO**: next-seo, next-sitemap (auto-generates on build)

## Architecture

### Page Structure Pattern

All pages follow this pattern:
```javascript
const PageName = (props) => {
  let { t } = useTranslation('namespace');
  // Page JSX
};
PageName.Layout = AllPagesLayout;
export function getStaticProps() {
  return { props: {} };
}
export default PageName;
```

### Global State Management

Theme and navigation state are managed in `pages/_app.js` and passed down via props:
- `isToggled` - dark/light theme toggle
- `showNav` - navigation visibility

### Styling Conventions

- **Dark Mode**: Class-based toggle (adds "dark" class to body)
- **Theme Colors**: Nord palette (nord0-nord15)
- **Custom Animations**: Defined in `styles/globals.css` (border animations, transitions)

### Translation Pattern

```javascript
const { t } = useTranslation('namespace');
t('namespace:key.subkey')
```

Translation files are in `locales/{en,pt,nl}/` directories. Page-to-namespace mapping is in `i18n.json`.

### Component Patterns

- Functional components with React hooks
- Heavy use of Framer Motion for entrance/exit animations
- Staggered animations with increasing delays for visual hierarchy
- Components check conditions before rendering optional elements (e.g., link availability)

### Notable Features

- **Speech Navigation**: Voice-controlled navigation using react-speech-recognition (Chrome recommended)

## Key Files

- `pages/_app.js` - Global app wrapper, theme/nav state management
- `pages/_document.js` - HTML wrapper with Google Analytics
- `layouts/allPagesLayout.js` - Default page layout
- `lib/gtag.js` - Google Analytics configuration
- `tailwind.config.js` - Extended theme with custom colors, shadows, typography

## Deployment

Primary deployment to Vercel. Netlify redirect configured in `netlify.toml`.

## Workflow Rules

- **Text Updates**: When the user requests to change text, ALWAYS update the content within the translation files (`locales/{lang}/{namespace}.json`) rather than modifying the component code directly.
