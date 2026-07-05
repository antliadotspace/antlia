# Antlia

**The civic action layer for election integrity.** Turn concern into source-backed action.

Antlia helps American citizens create election-integrity letters, public-records requests, and official inquiry emails in minutes.

> An independent civic technology side project by Mr. Shiloh Marx. **Not a government website. Not legal advice.** Not affiliated with any federal, state, county, or election office.

---

## Tech stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** with a custom civic-tech design system
- **shadcn/ui**-style component primitives
- **Lucide React** icons · **Sonner** toasts
- No backend — local mock data + `localStorage` for draft history

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve production build
```

## Pages

| Route | Description |
| --- | --- |
| `/` | Homepage — hero, tools, action kits, disclaimers, CTAs |
| `/action-kits` | Six ready-made civic action kits |
| `/letter-generator` | Generates a letter, follow-up email + X post draft |
| `/records-request` | Public-records request generator |
| `/sources` | Filterable reference library |
| `/about` | About Antlia & Shiloh Marx |
| `/disclaimer` | Full disclaimer |

## Generators

Both generators run fully client-side. Output is always neutral and respectful —
framed as requests for clarification, records, or transparency, never as
accusations. Every draft includes a "review before sending" reminder and
supports **copy** and **download as .txt**. Recent drafts persist locally in the
browser and are never uploaded.

## Design system

Deep navy primary · muted constitutional red accent · subtle gold highlights ·
warm parchment sections · slate-gray text. Abstract stars-and-stripes / flag-line
motifs only — **no government seals, official badges, or `.gov`-style branding.**

## Project structure

```
app/                 Routes (App Router)
components/           Header, Footer, cards, forms, generators
components/ui/        Button, Input, Textarea, Select, Card, Label
lib/data.ts          Action kits, sources, topics, tones (mock data)
lib/generators.ts    Pure letter / records-request text builders
lib/useDraftHistory  localStorage-backed draft history hook
```

## Responsible use

Review all drafts before sending · stay respectful · do not harass officials ·
do not share private voter data · verify all claims before publishing · follow
local law. Antlia does not endorse unsupported accusations and does not provide
legal advice.
