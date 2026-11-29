# Rapdfly website

Astro (static) + GSAP + Lenis. The contact and demo forms post to the existing
Vercel function in `api/contact.js` (Zoho SMTP), unchanged.

## Run

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
```

On localhost the forms simulate a successful send, because the mail function only runs on Vercel.

## Where things live

| What | File |
|---|---|
| Products, and each product's demo questions, agenda and formats | `src/data/products.ts` |
| Services and the contact form's service list | `src/data/services.ts` |
| Process steps, team models | `src/data/work.ts` |
| Careers: open roles (empty = no openings), usual roles, life here | `src/data/careers.ts` |
| Platform logos (Simple Icons marks) | `src/assets/logos/` and `platforms` in `src/data/site.ts` |
| Contact details, nav sections, numbers, platforms | `src/data/site.ts` |
| Page sections | `src/components/*.astro` |
| Demo request ("demo pass") | `src/components/DemoRequest.astro` |
| Careers page | `src/pages/careers.astro` |
| Design tokens and shared components | `src/styles/system.css` |
| Scroll scenes (product cards, timeline, footer) | `src/scripts/scenes.ts` |
| Smooth scroll, reveals, navbar | `src/scripts/motion.ts`, `reveal.ts`, `nav.ts` |

## Adding a product

1. Put its photo in `src/assets/images/`.
2. Add an entry to `products` in `src/data/products.ts` (name, line for the hero headline, facts, and its `demo` plan: questions, agenda, formats).

It then appears in the hero panel, the products section and the demo form.

## Old pages

`about`, `services`, `projects`, `team` and `collaborate` are served unchanged from `public/` until they are rebuilt in Astro.
The originals in the project root and the `design-system/` reference pages are not part of the build.

## Adding a job opening

Add it to `openRoles` in `src/data/careers.ts`. With the list empty, the careers page shows "0 open roles" and the roles you usually hire for.

## Forms and data

There is no database. Contact, demo and careers forms each send one email through `api/contact.js`; that email is the only record.
