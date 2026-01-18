---
title: Project Setup - kdocs
description: How to get kdocs running locally in a few minutes
navTitle: Setup
order: 1
---


# Setup Guide for kdocs

kdocs is a modern documentation site built with **Nuxt 4**, **Tailwind CSS v4**, **shadcn-nuxt** components, **Nuxt Content** for markdown-based docs, and multi-theme support (dark navy, light, purple, etc.).

## Prerequisites

## Step 1: Clone the Repository

```bash
git clone https://github.com/yourusername/kdocs.git
cd kdocs
```

(Replace `yourusername` with your actual GitHub username/repo)

## Step 2: Install Dependencies

::code-tabs
::code-tab{label="npm"}
```bash
npm install 
```
::
::code-tab{label="pnpm"}
```bash
pnpm add
```
::
::code-tab{label="yarn"}
```bash
yarn add
```
::
::
This installs:
- Nuxt 4
- Tailwind CSS v4 + @tailwindcss/vite
- shadcn-nuxt components (Button, DropdownMenu, etc.)
- @nuxt/content (for markdown pages)
- And your theme system

## Step 3: Run Development Server

```bash
# Start dev server (default port 3000)
npm run dev

# OR with network exposure (useful for mobile testing)
npm run dev -- --host

# With pnpm
pnpm dev -- --host
```

Open http://localhost:3000 (or your local IP:3000) in your browser.

You should see:
- The header with theme dropdown (Dark Navy default)
- Your homepage from `content/index.md`

## Step 4: Project Structure Overview

```
kdocs/
├── app/
│   └── components/             # shadcn-nuxt generated components (ui/)
├── assets/
│   └── css/
│       └── main.css            # Tailwind + themes + CSS vars
├── content/                    # All your documentation pages
│   ├── index.md                # Homepage
│   ├── setup.md                # ← This file!
│   └── guide/
│       └── first-steps.md
├── pages/
│   ├── index.vue               # Optional homepage override
│   └── [...slug].vue           # Catch-all for all content pages
├── components/
│   └── Header.vue              # Top bar with theme switcher
├── content.config.ts           # Nuxt Content collections
├── nuxt.config.ts              # Main config (modules, vite, content)
└── tailwind.config.js          # Optional (mostly not needed with v4)
```

## Step 5: Useful Commands

```bash
# Add new shadcn component (e.g. Card, Accordion, Tabs)
npx shadcn-nuxt@latest add card

# Build for production (static site)
npm run generate

# Preview production build
npm run preview

# Deploy to Vercel/Netlify/GitHub Pages
# Just push to main → auto-deploy (configure in platform)
```

## Step 6: Customizing Themes

All theme colors live in `assets/css/main.css`

```css
[data-theme="dark-navy"] {
  --background: 0 0% 8%;
  --foreground: 0 0% 98%;
  --primary: 221 83% 53%;
  --border: 217 32% 17%;
  /* ... */
}
```

Add new themes by copying a block and updating the dropdown in `Header.vue`.

## Troubleshooting

- **"Cannot read properties of null (reading 'body')"**  
  → Make sure `content/index.md` exists and collection name matches (`docs` in config)

- **shadcn components not found**  
  → Run `npx shadcn-nuxt@latest add [component]` again

- **Tailwind classes not working**  
  → Verify `css: ['~/assets/css/main.css']` in nuxt.config.ts

- **Content not loading**  
  → Check `content.config.ts` and restart dev server

You're all set!  
Happy documenting — now go fill `content/` with awesome Rust/egui guides!

Next: [Writing Your First Doc →](/guide/first-steps)
