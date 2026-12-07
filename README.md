# Oluwafemi Akanmu: Artist Website

Portfolio and collector site for Nigerian contemporary mixed-media artist **Oluwafemi Akanmu**.
Built with Next.js 16 (App Router, Cache Components), React 19 and Tailwind CSS 4.

## Develop

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Edit content

| What | Where |
| --- | --- |
| Name, bio links, socials, contact email | `src/content/site.ts` |
| Artworks (titles, sizes, medium, price, status, images) | `src/content/works.ts` |
| Biography, artist statement, education, exhibitions | `src/content/about.ts` |
| Artwork images | `src/assets/works/` (statically imported, auto-optimised) |
| Studio video | `public/media/studio.mp4` |
| Section copy | `src/components/*` |

To add a work: drop the images into `src/assets/works/`, import them at the top of
`works.ts`, and add an entry to the `works` array. It gets its own page at
`/works/<slug>` and appears in the gallery, inquiry dropdown, sitemap and structured data
automatically. To change the four works featured on the homepage, edit the `slugs` list in
`src/components/HomeSections.tsx`.

## Pages

| Route | Content |
| --- | --- |
| `/` | Hero, featured works, series entry points, artist intro, call to action |
| `/works` | Full filterable catalogue |
| `/works/[slug]` | One page per artwork: views, price, details, inquire / buy, more works |
| `/series` | The Beauty of Unspoken Things, mark language, The Embrace, Kinship & Identity |
| `/about` | Biography, statement, education, exhibitions |
| `/collect` | How collecting works, FAQ |
| `/contact` | Inquiry form; `?topic=<artwork-slug>` or `?topic=commission` prefills it |

## Inquiry form & collector list

Both forms use a Server Action (`src/app/actions.ts`). Configure email delivery with
[Resend](https://resend.com) by setting these environment variables (e.g. in Vercel):

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend API key |
| `INQUIRY_TO_EMAIL` | Where inquiries are delivered (comma-separate for several) |
| `INQUIRY_FROM_EMAIL` | Verified sender, e.g. `Studio <studio@yourdomain.com>` (optional) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public email shown on the site (optional) |
| `NEXT_PUBLIC_SITE_URL` | Production URL for SEO/OG tags, e.g. `https://oluwafemiakanmu.com` |

Without email configured, the form still works: it drafts the visitor's message and offers
one-tap sending via Instagram DM (and email, if `NEXT_PUBLIC_CONTACT_EMAIL` is set).

## Deploy

Import the repository into [Vercel](https://vercel.com/new), add the environment variables
above, and deploy.
