# Ad Partnership Overview - Presentation Page

A clean, modern, single-page interactive presentation designed for asynchronous client review.

## Features

- Minimal, premium UI (Stripe/Linear style)
- Soft neutral colors with rounded cards
- Clear visual hierarchy with icons
- Smooth vertical scrolling
- All sections in a single component

## Quick Start

### For Next.js Projects

1. Install dependencies:
```bash
npm install
```

2. Import and use the component:
```tsx
import AdPartnershipOverview from './AdPartnershipOverview';

export default function Page() {
  return <AdPartnershipOverview />;
}
```

3. Make sure Tailwind CSS is configured (see `tailwind.config.js` and `globals.css`)

4. Run the development server:
```bash
npm run dev
```

### For Standalone React Projects

1. Install dependencies:
```bash
npm install react react-dom
npm install -D @types/react @types/react-dom tailwindcss autoprefixer postcss
```

2. Configure Tailwind CSS (files provided)

3. Import the component in your app

## Component Structure

The `AdPartnershipOverview.tsx` component includes all sections:

1. Hero Section
2. Problem vs Opportunity
3. How the System Works (4-step flow)
4. Commission Model
5. Attribution Roadmap
6. Deliverables
7. Launch Timeline
8. Partnership Structure
9. Closing CTA

## Customization

All styling uses Tailwind CSS classes. Modify colors, spacing, and layout directly in the component file.

