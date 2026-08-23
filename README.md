# VELOOP Rewards Banners

A premium, responsive frontend redesign for five VELOOP Rewards promotional experiences: Refer & Earn, Swap Center, Bonus VEs, Captcha Tasks, and Exchange Center.

## Features

- Five visually distinct, full-width responsive banners
- Premium fintech palette built around `#161827`
- Original CSS illustrations that immediately explain each feature
- Subtle coin, progress, swap, hover, focus, and entrance interactions
- Accessible CTA buttons, labels, keyboard focus states, and reduced-motion support
- Clear distinction between balance conversion (Swap Center) and reward redemption (Exchange Center)
- No unapproved fixed reward amounts

## Technology

- React 19 with React Hooks
- TypeScript
- Vite / Vinext
- CSS Modules
- Tailwind build integration for global style processing
- Custom lightweight SVG and CSS visuals

## Development

```bash
npm install
npm run dev
```

Production checks:

```bash
npm run lint
npm run build
npm run validate:artifact
```

## Structure

```text
app/
  globals.css
  layout.tsx
  page.tsx
components/
  RewardBanner/
    RewardBanner.tsx
    RewardBanner.module.css
public/
```

The shared `RewardBanner` component accepts the feature copy, CTA, theme and illustration type as configuration. Each feature retains its own visual identity.

## Responsive design

- Desktop: 430px banner height
- Tablet: 440px banner height
- Mobile: 500px stacked banner height
- Every banner uses 100% of its responsive content container

## Animations

Animations use CSS transforms and opacity for good performance. `prefers-reduced-motion` is respected. The page contains no videos, heavy particle systems, or oversized image assets.

## Demo and repository

- Live demo: add the final deployment URL here
- GitHub: add the final repository URL here

## Author

Tulasi Yenni
