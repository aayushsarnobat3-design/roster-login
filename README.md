# Roster Login Page

Premium Next.js 15 login page for Roster — the AI-powered operating system for influencer marketing agencies.

## Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **GSAP** (floating card animations, parallax, entrance sequence)
- **Framer Motion** (button interactions)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## File Structure

```
roster-login/
├── app/
│   ├── globals.css          # Global styles, keyframes, input focus ring
│   ├── layout.tsx           # Root layout, font loading
│   └── page.tsx             # Entry point → <LoginPage />
├── components/
│   └── login/
│       ├── LoginPage.tsx    # Root client component, mouse parallax, responsive switch
│       ├── LeftPanel.tsx    # 60% left split — eyebrow, headline, subtext
│       ├── Headline.tsx     # Serif headline + GSAP entrance timeline
│       ├── LifecyclePill.tsx# Animated lifecycle step cycler
│       ├── FloatingCards.tsx# Four glassmorphic cards with GSAP float loops
│       ├── LoginCard.tsx    # Login form — email, password, Google SSO
│       ├── RosterLogo.tsx   # SVG logomark + wordmark
│       ├── GoogleIcon.tsx   # Google brand SVG
│       └── MobileLoginPage.tsx # Mobile-optimised layout (<1024px)
├── lib/
│   ├── data.ts              # Float card data, lifecycle step data
│   └── types.ts             # Shared TypeScript interfaces
├── tailwind.config.ts
├── tsconfig.json
├── next.config.ts
└── postcss.config.mjs
```

## Animations

| Element | Library | Behaviour |
|---|---|---|
| Eyebrow, headline, subtext, lifecycle | GSAP | Staggered fade-up on mount |
| WhatsApp underline | CSS keyframe | Stroke reveal at 1.4s delay |
| Floating cards | GSAP | Independent sine-wave float + sway, mouse parallax |
| Login card | GSAP | Fade + translateY entrance |
| Sign In button | Framer Motion | Y lift + shadow on hover, scale on press |
| Google button | Framer Motion | Y lift + border on hover, scale on press |
| Lifecycle steps | React state | Auto-cycles every 1.2s |
| Mouse parallax | GSAP | Cards layer + headline shift on mousemove |
