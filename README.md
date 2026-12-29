# Samyuktha Fest — CSIR-IICT Hyderabad

Official event website for **Samyuktha Fest**, the one-day annual scientific and cultural flagship of **CSIR–Indian Institute of Chemical Technology (CSIR-IICT)**, Tarnaka, Hyderabad.

## Highlights & Features

- **Parrot Green Liquid Glass UI**: Custom zero-dependency CSS design system (`src/styles/main.css`) with high-contrast WCAG AA+ readability, ambient molecular canvas, and responsive layout across desktop and mobile viewports.
- **Seamless Navbar Bubble & Bouncy Interactions**: Dual sliding liquid-glass bubbles (`#navBubbleActive` and `#navBubbleHover`) with spring physics on hover, pointer press, `:focus-visible`, `Enter`/`Space` activation, and arrow-key navigation.
- **Home Showcase & Live Countdown**: Full-width (94%) panoramic highlight carousel, hero banner with a `localStorage`-persisted live countdown timer to **March 1, 2027**, and quick partner navigation (**CSIR - IICT**, **AcSYR**, **Science Club**).
- **One-Day Timeline & Keynote Speakers**: Interactive 9-event schedule (`#view-samyuktha`) and guest directory (`#view-speakers`) with live category filters and event pre-selection for registration.
- **Campus Navigation (`#view-directions`)**: Embedded Google Maps view centered on CSIR-IICT (`17.4221° N, 78.5393° E`), filterable **Popular Routes** and **Shortest Distance** cards, custom starting-point route plotting, and on-campus venue wayfinding.
- **Hosts, Sponsors & Scholar Registration**: Partner logo showcase, tiered sponsorship inquiry modal with focus trapping, and a CSIR-IICT/AcSIR scholar registration portal generating a digital pass ID.
- **Accessibility & SEO**: Skip-to-content link, semantic landmarks, live-region route announcements, `prefers-reduced-motion` support, Open Graph / Twitter cards, `Event` JSON-LD structured data, `robots.txt`, `sitemap.xml`, and `manifest.webmanifest`.

## Project Structure

```text
csir-samyuktha-fest/
├── index.html                  # Main SPA document & SEO metadata
├── manifest.webmanifest        # Web app manifest (attached over HTTP/HTTPS)
├── robots.txt                  # Crawler directives
├── sitemap.xml                 # XML sitemap
├── vercel.json                 # Vercel static deployment & cache/security headers
├── assets/
│   ├── icons/
│   │   └── samyuktha-logo.svg
│   └── images/
│       ├── atrium-poster-expo.jpg
│       ├── auditorium-keynote.jpg
│       ├── campus-twilight.jpg
│       ├── main-lawn-cultural.jpg
│       ├── sponsor-acsyr.jpg
│       ├── sponsor-csir-iict.jpg
│       └── sponsor-science-club.jpg
├── src/
│   ├── scripts/
│   │   └── main.js             # Routing, bubbles, countdown, maps & forms
│   └── styles/
│       └── main.css            # Parrot Green design system & responsive styles
└── archive/
    └── original-template.html  # Original exported reference template
```

## Local Development

No build step is required. Serve the project root with any static HTTP server:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Deploying on Vercel

This repository is preconfigured for zero-build static deployment via [vercel.json](./vercel.json):

1. Import `ReddyJaswanth/csir-samyuktha-fest` in the [Vercel Dashboard](https://vercel.com/new) (Framework Preset: **Other**, Build Command: *none*, Output Directory: `.`).
2. Or deploy from the CLI:

```bash
npx vercel --prod
```
