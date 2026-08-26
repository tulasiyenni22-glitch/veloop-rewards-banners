# VELOOP Rewards - Rewards & Engagement Banner Redesign

A premium, responsive redesign of five promotional banners for the VELOOP Rewards platform.

## Banner list

1. Refer & Earn
2. Swap Center
3. Captcha Tasks
4. Exchange Center
5. Bonus VEs

## Features

- Five full-width, visually distinct promotional banners
- Premium fintech palette based on `#161827`
- Approved feature illustrations with optimized WebP assets
- Responsive desktop, tablet and mobile layouts
- Meaningful CTA buttons with hover, active and keyboard focus states
- Subtle floating, shine, particle and card-hover animations
- Accessible labels and reduced-motion support
- No unapproved fixed reward claims

## Technology stack

- React.js
- Vite
- Bootstrap 5
- CSS Modules
- React Hooks
- React Icons
- Lucide React

## Installation

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, normally `http://localhost:5173`.

## Production build

```bash
npm run build
npm run preview
```

## Folder structure

```text
src/
  components/
    RewardBanner.jsx
    RewardBanner.module.css
  data/
    banners.js
  styles/
    global.css
  App.jsx
  App.module.css
  main.jsx
public/
  approved/
```

## Responsive design

- Desktop banner height: 430px
- Tablet banner height: 440px
- Mobile banner height: 500px
- All banners use 100% of the available parent width

## Animation details

Animations use lightweight CSS transforms and opacity. Each banner includes floating artwork, a restrained shine, background particles, hover elevation and CTA feedback. `prefers-reduced-motion` is supported.

## Screenshots

### Refer & Earn

![Refer & Earn banner](public/approved/invite-friends.webp)

### Swap Center

![Swap Center banner](public/approved/swap-center.webp)

### Captcha Tasks

![Captcha Tasks banner](public/approved/captcha-tasks.webp)

### Exchange Center

![Exchange Center banner](public/approved/exchange-center.webp)

### Bonus VEs

![Bonus VEs banner](public/approved/bonus-ves.webp)

## Live demo

https://veloop-rewards-banners.vercel.app

## GitHub repository

https://github.com/tulasiyenni22-glitch/veloop-rewards-banners

## Author

Tulasi Yenni
