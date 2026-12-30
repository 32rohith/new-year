# Celestial New Year Greeting Website

A responsive, interactive New Year greeting website featuring a live HTML5 `<canvas>` night sky, firework transitions between every page, an ascending sky lantern reveal, an auto-typing personal note, three lined-up launching wish rockets, clinking champagne flutes, and rising mini photo lanterns.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Customize in Code

Everything lives in the centralized `CONFIG` object in [`src/config.ts`](src/config.ts):

- `senderName`, `recipientName`, `targetYear`, `previousYear`
- `heroSubtitle`, `lanternTitle`, `lanternSubtitle`
- `letterParagraphs`, `letterPs`, `typingSpeedMs` (typewriter speed in ms/character)
- `wishes` (3 rocket wishes with colors, titles, and details)
- `toastHeadline`, `toastSubline`
- `manifestMemories` (array of small rising lanterns carrying their own photo & caption)
- `finaleLines`, `finaleSubline`, `finaleClosing`

## Add Your Own Photos to the Manifesting Lanterns

1. Save your photos inside `public/` (for example `public/photo1.jpg`, `public/photo2.jpg`, `public/photo3.jpg`, `public/photo4.jpg`).
2. Update `manifestMemories` in [`src/config.ts`](src/config.ts):
   ```ts
   {
     id: 'mem-1',
     imageUrl: '/photo1.jpg',
     caption: 'Sky lanterns by the quiet water',
     tag: 'Dream 01',
     fallbackTheme: 'lantern-lake',
   }
   ```
3. Any item with `imageUrl: ''` automatically shows a bespoke illustrated night-sky polaroid fallback.

## Deploy Free

- **Vercel:** Push to GitHub → import on [vercel.com](https://vercel.com) → keep Vite defaults (`npm run build` → `dist`) → **Deploy**.
- **Netlify:** Run `npm run build` and drop `dist/` onto [app.netlify.com/drop](https://app.netlify.com/drop), or connect the GitHub repo (`npm run build` → `dist`).
