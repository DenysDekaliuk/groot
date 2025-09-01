# Groot Online - Next.js SSG Website

Dit project is gemigreerd van een React SPA naar Next.js met Static Site Generation (SSG) voor optimale SEO prestaties.

## Technische specificaties

- **Framework**: Next.js 14 met App Router
- **Rendering**: Static Site Generation (SSG)
- **Styling**: Tailwind CSS met custom design system
- **Components**: Radix UI + shadcn/ui
- **Build output**: Static HTML/CSS/JS export

## Build & Deploy

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

### Static Export
```bash
npm run export
```

## Content Management

### Server-rendered content
Alle primaire content staat server-side in de HTML:
- Hero koppen en teksten
- USP's en proposities  
- Linear Search Methode (5 stappen)
- Case studies en reviews
- FAQ vragen en antwoorden
- CTA teksten
- Footer links

### Metadata Management
- **Page metadata**: In elke `app/*/page.tsx` via `export const metadata`
- **JSON-LD structured data**: In `app/layout.tsx` 
- **Canonical URLs**: Automatisch gegenereerd per route
- **Open Graph & Twitter Cards**: Geconfigureerd in layout

### Routes
- `/` - Homepage (primaire landingspagina)
- `/start-direct/` - Linear Reality Check aanmelding
- `/over-ons/` - About pagina
- `/seo-coaching/` - SEO coaching dienst
- `/cases/` - Case studies overzicht

## SEO Optimalisaties

### Core Web Vitals
- **LCP**: Optimized door server-rendering
- **CLS**: Voorkomen door statische layout
- **FID**: Minimale JavaScript, progressive enhancement

### Technical SEO
- Server-rendered HTML met volledige content
- Canonical tags per pagina
- Structured data (LocalBusiness schema)
- Sitemap.xml automatisch gegenereerd
- Robots.txt geconfigureerd

### Performance
- Static export voor maximale snelheid
- Optimized images met Next.js Image component
- CSS/JS tree shaking
- Lazy loading voor non-critical content

## Visuele Regressie

De migratie behoudt pixel-perfecte layout:
- Exacte Tailwind classes behouden
- Design system tokens ongewijzigd
- Component styling identiek
- Responsive breakpoints behouden

## Content Updates

Voor inhoudelijke wijzigingen:
1. **Statische content**: Direct in component files
2. **Metadata**: In relevante `page.tsx` metadata exports
3. **JSON-LD**: In `app/layout.tsx` structured data
4. **Rebuild required**: Na elke content wijziging

De site gebruikt geen CMS - alle content is compile-time gegenereerd voor maximale performance en SEO.
