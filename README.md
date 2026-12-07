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
`works.ts`, and add an entry to the `works` array. It appears in the gallery, lightbox,
inquiry dropdown and structured data automatically.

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
