# SEG Guinée — Next.js Site

A **Next.js 15** rebuild of [segguinee.com](https://segguinee.com/), converted from WordPress to React/Next.js.

## Features

- Homepage recreated with hero slider, stats, mission, features, commitments, news, and gallery
- All WordPress **pages** and **posts** available via dynamic routes (`/[slug]`)
- Live content fetched from the WordPress REST API (or any WordPress site URL)
- Extraction script to download all content as JSON

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Extract Content from Any WordPress Site

```bash
# Default: segguinee.com
npm run extract

# Custom WordPress URL
npm run extract -- https://your-wordpress-site.com
```

This saves all pages and posts to the `content/` folder as JSON.

## Use a Different WordPress Source

Create `.env.local`:

```env
NEXT_PUBLIC_WORDPRESS_URL=https://your-wordpress-site.com
```

## Project Structure

```
src/
  app/              # Next.js App Router pages
  components/       # React components (Header, Footer, homepage sections)
  lib/
    wordpress.ts    # WordPress REST API client
    navigation.ts   # Site navigation
    constants.ts    # Brand colors, logo, contact info
scripts/
  extract-wordpress.mjs  # Content extraction tool
```

## Build for Production

```bash
npm run build
npm start
```

## Notes

- Images are loaded from the WordPress CDN (`segguinee.com/wp-content/uploads/`)
- Elementor page HTML is rendered via `WordPressContent` component
- For a fully static site, run `npm run extract` and switch the data layer to read from `content/` JSON files
# Segguinee
