# NovaFront – Creative Frontend Design Agency

A modern, fully responsive, animation-rich frontend-only website built with Next.js (App Router). It showcases smooth scrolling, motion design, SEO, and a polished design system.

## Tech Stack
- Next.js (App Router)
- Tailwind CSS + SCSS Modules
- Framer Motion + GSAP
- Lenis (smooth scrolling)
- Lucide React icons
- Next/Image optimization
- Google Fonts (Poppins + Inter via `next/font`)

## Features
- Sticky Navbar with scroll-aware background
- Dark/Light Mode with animated toggle
- Lenis smooth scroll across pages
- Framer Motion route transitions
- GSAP scroll reveals on cards
- SEO metadata, robots, sitemap
- Reusable UI components (buttons, cards, modal)
- Responsive, accessible design

## Folder Structure
```
nova-front/
├── app/
│   ├── layout.js
│   ├── page.js
│   ├── services/
│   │   └── page.js
│   ├── projects/
│   │   ├── page.js
│   │   └── [slug]/page.js
│   ├── about/
│   │   └── page.js
│   ├── blog/
│   │   ├── page.js
│   │   └── [slug]/page.js
│   ├── pricing/
│   │   └── page.js
│   ├── contact/
│   │   └── page.js
│   ├── careers/
│   │   └── page.js
│   ├── sitemap.js
│   ├── robots.js
│   └── globals.css
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── HeroSection.jsx
│   ├── ProjectCard.jsx
│   ├── ServiceCard.jsx
│   ├── BlogCard.jsx
│   ├── ThemeToggle.jsx
│   ├── ThemeProvider.jsx
│   ├── Providers.jsx
│   ├── SmoothScrollProvider.jsx
│   ├── Loader.jsx
│   ├── Button.jsx
│   └── Modal.jsx
├── styles/
│   └── components.module.scss
├── data/
│   ├── projects.js
│   ├── services.js
│   ├── blog.js
│   └── team.js
├── public/
│   └── (add your images/icons here or use remote images)
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── next.config.js
└── README.md
```

## Installation
1. Install dependencies
```
npm install
```
2. Run the dev server
```
npm run dev
```

## Available Pages
- Home `/`
- Services `/services`
- Projects `/projects` + Project Details `/projects/[slug]`
- About `/about`
- Blog `/blog` + Blog Details `/blog/[slug]`
- Pricing `/pricing`
- Contact `/contact`
- Careers `/careers`

## Customizing Dummy Data
Edit files in `data/` to update services, projects, blog posts, and team members.

## Images & Icons
- Add assets to `public/images` and `public/icons`, or reference remote images. Remote domains are allowed in `next.config.js`.
- Replace placeholder Open Graph image URL in `app/layout.js`.

## SEO Notes
- Per-page titles/descriptions via `metadata` and `generateMetadata`.
- `app/robots.js` and `app/sitemap.js` are included.

## Build
```
npm run build
npm start
```

## Deployment
Deploy to Vercel or Netlify. For Vercel, push to a Git repo and import the project.
