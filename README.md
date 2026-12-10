# organisedmindos.com

The OrganisedMindsOS website, in two parts:

| Page | Address | Who it's for |
|---|---|---|
| Public page (light) | `/` | Visitors: who you are, your work, how you work, how to get in touch |
| Hub (dark) | `/hub` | You: every project in one place, with progress, work orders, AI workers and a plain-English glossary |

The "Sign in" button on the public page leads to the hub.

## Plain-English version

- **The public page** is your shop window. Anyone can see it.
- **The hub** is your back office. For now it shows sample numbers and has no login yet, so anyone with the address could open it. It's kept out of search engines, but the next step is to put a Supabase login in front of it.
- **One list of projects** lives in `lib/projects.ts`. Change a project there and both pages update.

## Expert version

- Next.js (App Router), React, TypeScript, CSS Modules. No UI framework.
- `app/page.tsx` + `app/public.module.css`: public page (server component).
- `app/hub/Hub.tsx` + `app/hub/hub.module.css`: hub (client component, tab state only). `app/hub/page.tsx` sets `robots: noindex`.
- `lib/projects.ts`: shared project data and sample hub content.
- `public/images/`: GSLA logos (blue for light backgrounds, white for dark).
- Deploys to Vercel with no settings changed.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000 (public page) and http://localhost:3000/hub (hub).

## Still to do

- [ ] Supabase login in front of `/hub`
- [ ] Real data in the hub (Vercel deploy status, GitHub, progress tracker) instead of samples
- [ ] Your photo on the public page (`public/images/`)
- [ ] Check the contact email on the public page (`CONTACT_EMAIL` in `app/page.tsx`)
- [ ] Connect the repo to Vercel and point organisedmindos.com at it
