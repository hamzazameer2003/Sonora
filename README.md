# Sonora — Music App Landing Page

A responsive, animated music discovery landing page built with Next.js 14, React and TypeScript.

## Run locally

1. Install Node.js 18.17+ (or a current LTS release).
2. Unzip this project and open a terminal in the `sonora-landing` folder.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Visit http://localhost:3000

## Production build

```bash
npm run build
npm start
```

## Customize

- Edit the page content and carousel items in `app/page.tsx`.
- Adjust colors, typography, spacing and responsive behavior in `app/globals.css`.
- The demo uses remote Unsplash images and Google Fonts, so an internet connection is required for those assets.
- The email form is front-end only and currently shows a confirmation alert. Connect it to your email marketing or backend service before launch.

## Included

- Responsive Next.js App Router setup
- Editorial hero section and visual art direction
- Interactive carousel with smooth transitions and play-state UI
- Feature sections, CTA and footer
- Mobile responsive styling and motion effects
