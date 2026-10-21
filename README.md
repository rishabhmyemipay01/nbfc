# Sukhchain Hire Purchase Pvt Ltd – Corporate Website

<p align="center">
  <img src="public/images/logo/shp-logo.png" alt="SHP logo" width="120" />
</p>

Static, informational website for **Sukhchain Hire Purchase Private Limited**, a Non-Banking
Financial Company (NBFC) in India, established in 1995 and financing new and used automobiles.

Built with React 19, TypeScript (strict), Vite, Tailwind CSS 4, React Router, ESLint (flat config)
and Prettier. There is no backend, login, application flow or payment functionality, so it can be
hosted on any static host.

## Pages

| Route                     | Page                   |
| ------------------------- | ---------------------- |
| `/`                       | Home                   |
| `/about-us`               | About Us               |
| `/financial-solutions`    | Financial Solutions    |
| `/why-choose-us`          | Why Choose Us          |
| `/contact-us`             | Contact Us             |
| `/faqs`                   | FAQs                   |
| `/policies`               | Policies & Disclosures |
| `/privacy-policy`         | Privacy Policy         |
| `/terms-and-conditions`   | Terms & Conditions     |
| `/fair-practices-code`    | Fair Practices Code    |
| `/grievance-redressal`    | Grievance Redressal    |
| `/interest-rate-policy`   | Interest Rate Policy   |
| `/regulatory-disclosures` | Regulatory Disclosures |
| `*`                       | Custom 404 page        |

## Getting started

Requires Node 20.19+ (tested on Node 22).

```bash
npm install
npm run dev          # start the dev server
npm run typecheck    # TypeScript
npm run lint         # ESLint, zero warnings allowed
npm run format:check # Prettier
npm run build        # type-check + production build into dist/
npm run preview      # serve the production build
```

## Project structure

```text
.
├── public/                     # served as-is
│   ├── images/
│   │   ├── logo/               # shp-logo.png (header, footer, favicon)
│   │   ├── hero/               # home page hero photo
│   │   ├── about/              # About section photo
│   │   ├── footer/             # footer background
│   │   └── governance/         # Trust & Governance illustration
│   ├── og-image.svg            # Open Graph preview
│   └── _redirects              # SPA fallback for Netlify / Cloudflare Pages
├── assets-source/              # original, uncompressed design files (not deployed)
│   ├── logo/
│   ├── photos/
│   └── illustrations/
└── src/
    ├── config/company.ts       # single source of truth for company details
    ├── data/                   # navigation, services, FAQs, policies, management
    ├── components/
    │   ├── layout/             # Header, Footer, MainLayout
    │   ├── sections/           # page sections (hero, story, trust, CTA, ...)
    │   ├── ui/                 # buttons, containers, logo, reveal animation
    │   └── common/             # placeholders, scroll-to-top
    ├── pages/                  # one file per route
    ├── routes/AppRoutes.tsx    # route table
    ├── hooks/                  # usePageMeta (title / meta tags)
    ├── utils/                  # notchClip (hero panel shape)
    ├── types/                  # shared TypeScript interfaces
    └── styles/index.css        # Tailwind theme (colours, fonts)
```

## Design system

| Token                  | Value           |
| ---------------------- | --------------- |
| Navy (primary)         | `#153E75`       |
| Logo red (accent)      | `#EF3038`       |
| Deep red (small text)  | `#C41E28`       |
| Ice white (background) | `#F5F7FA`       |
| Headings / body        | Manrope / Inter |

Colours and fonts are defined once in `src/styles/index.css` (`@theme`).

## Content that must be supplied before going public

Missing official information is rendered as amber placeholders instead of invented facts. Provide:

- CIN, RBI Certificate of Registration number and registered office address (`src/config/company.ts`)
- Contact email, phone, address and office hours (`src/config/company.ts`)
- Grievance Redressal Officer name and contact, and complaint timelines
- Interest rate range and fees, policy effective dates, board approval dates, jurisdiction
- Credit rating and latest audited financials

The text of the policy pages (`src/data/policySections.ts`) is a **draft** based on standard NBFC
practice. Have legal and compliance review and approve it, then remove the "draft" notice in
`src/components/sections/PolicyLayout.tsx`.

## Deployment (static hosting)

Run `npm run build` and upload `dist/`. Because React Router handles routes on the client, the host
must serve `index.html` for all unknown paths:

- **Netlify / Cloudflare Pages:** `public/_redirects` is included (`/* /index.html 200`)
- **Vercel:** add `vercel.json` with
  `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`
- **Apache:** `RewriteEngine On`, `RewriteCond %{REQUEST_FILENAME} !-f`, `RewriteRule . /index.html [L]`
- **Nginx:** `location / { try_files $uri /index.html; }`
- **S3 + CloudFront:** map 403/404 errors to `/index.html` with status 200

`og-image.svg` is used for Open Graph; many social platforms prefer PNG/JPG, so export a 1200×630
PNG before launch and update `index.html`.
