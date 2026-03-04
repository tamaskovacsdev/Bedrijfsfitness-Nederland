# Bedrijfsfitness Nederland

Sport venue finder with map and list views. Built with Next.js, Google Maps, and Tailwind CSS.

## Preview

| Desktop | Detail | Mobile |
|---------|--------|--------|
| ![Desktop](docs/preview-desktop.png) | ![Detail](docs/preview-detail.png) | ![Mobile](docs/preview-mobile.png) |

## Setup

```bash
npm install
```

Create `.env.local`:

```
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_key_here
```

## Development

```bash
npm run dev     # start dev server on localhost:3000
npm run build   # production build
npm run lint    # run eslint
```

## Stack

- **Next.js 16** (App Router, React 19)
- **Tailwind CSS 4** + **shadcn/ui**
- **Google Maps** via `@vis.gl/react-google-maps`
- **Lucide React** icons
- **TanStack Virtual** for list virtualization
