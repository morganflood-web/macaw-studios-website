# Cursor prompt — Macaw Studios website replica

Paste this into Cursor on Morgan’s Mac after opening the `website` folder.

You are building a **production-company catalogue site**, not a comedian personal site. Do **not** copy Dave Merheje / Mike Rita / Chris Robinson public layouts (no featured-release hero, no tour dates, no mailing list, no Playfair/Bebas, no dark earthy palettes).

Live reference: https://www.macawstudios.com/
Content + images are already in this folder: `CONTENT.json` and `public/images/`.

---

## Goal

1:1 visual/functional replica of macawstudios.com so Macaw can leave Squarespace.

Must include a password-protected **admin panel** so Morgan can add/edit/reorder/delete **releases** and **projects** (and update contact people) without a code deploy.

Do **not** connect `macawstudios.com` yet. Deploy to a `*.vercel.app` preview only.

---

## Stack (locked)

- Next.js 15 App Router + TypeScript
- Tailwind CSS v4
- React 19
- `@vercel/postgres` (Neon) — **not** Prisma, not libSQL
- `@vercel/blob` for admin image uploads (new covers cannot live only in git)
- Vercel hosting
- Google Fonts: **Dosis** (headings/nav) + **Roboto** (body)
- Images: use plain `<img>` or Next `<Image unoptimized />`

Match Dave Merheje’s current stack (`next@15.5.x`) for tooling, not the older `_template` which is Next 14.

---

## Do not clone the comedian template look

You **may** reuse comedian-site **admin/auth/db patterns**:

- Cookie auth, SHA-256 of `ADMIN_PASSWORD`
- Login at `/admin/login` **outside** the auth layout
- Guarded pages in `app/admin/(protected)/`
- `export const dynamic = "force-dynamic"` on every server page/route that hits Postgres
- Public pages are thin async server components that `await getReleases()` / `await getProjects()` from `@/lib/data` — **never** hardcoded arrays
- `/api/setup` idempotent table create + seed
- Dedicated Neon database **only** for this project. Never reuse chris-robinson-db, neon-byzantium-pebble, neon-orange-battery, neon-locke-coral, or Comedy Tribune’s Neon.

You **must not** reuse comedian public page structure, nav order (LIVE / ABOUT), colour palettes, or header (nav left / name centred / socials right).

---

## Public site (replica)

### Pages

| Route | Content |
|---|---|
| `/` | Landing: large centred Macaw logo + tagline. Optional right-side index dots like Brine. Then the same Releases / Projects / Contact sections as the inner pages, or jump-links. Match the live index feel. |
| `/releases` | Heading **RELEASES** + square cover grid |
| `/projects` | Heading **PROJECTS** + square tile grid |
| `/contact` | Heading **CONTACT** + logo + two people/emails |
| `/admin/login` | Admin login |
| `/admin` | Redirect to releases manager |

**Omit** `/videos` and `/mike-rita` (orphans, last updated 2020, not in nav).

**Omit** Squarespace search.

### Header (all public pages)

- Site title **Macaw Studios Inc.** (or logo mark — live site uses title in header, big logo on landing/contact)
- Nav: **Home · RELEASES · PROJECTS · CONTACT** (Home may be the branding link)
- Social icons right: YouTube, Instagram, Facebook, TikTok, X (URLs in `CONTENT.json`)
- White/light background, dark text, generous whitespace
- Mobile: logo/title, nav, socials stacked/centred. Nav always visible — never `display: none`

### Releases grid

- Square covers, packed gallery, even gaps (~16–24px)
- Each tile is a link (`found.ee` or YouTube)
- Hover overlay with the title (live Squarespace “Show on Hover”)
- Order = `sort_order ASC` from DB (seed order in `CONTENT.json`)
- Responsive: ~4–5 columns desktop, 2–3 tablet, 2 mobile

### Projects grid

- Same tile treatment
- Titles on live site are generic: “Digital Publication”, “Digital Content”, “Online Store”
- Store those as the caption/title; image is the identity

### Contact

- Macaw logo
- **MACAW STUDIOS INC.**
- Morgan Flood — `morgan@macawstudios.com`
- Millan Curry-Sharples — `millan@macawstudios.com`
- Socials in footer
- **No contact form**

### Look

- Background `#FFFFFF`
- Text `#111` / headings near-black
- Fonts: Dosis + Roboto
- Not a comedian “dark club poster” site. Think quiet label catalogue.

Copy `public/images/` into the Next app. Put `icon-512.png` at `app/icon.png`.

---

## Admin (required)

Password-protected CMS. Morgan’s whole reason for leaving Squarespace.

### Login

- `/admin/login`
- Env: `ADMIN_PASSWORD`
- Cookie session, no NextAuth
- Wrong password = error on the form, not a 500

### Sections

1. **Releases** — add / edit / delete / reorder
   - title (hover caption)
   - link URL
   - cover image (file upload to Vercel Blob, plus optional URL paste)
   - sort order
2. **Projects** — same fields
3. **Contact** — edit names/emails (and later social URLs if easy)
4. **Logout**

After save, public pages update immediately (`revalidatePath`).

### Image upload

Use Vercel Blob. New release = upload cover in admin, not a git commit.

Seed **existing** catalogue from `public/images/` + `CONTENT.json` on first `/api/setup` only (skip seed if rows exist).

---

## Database (dedicated Neon)

```sql
releases (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  href TEXT NOT NULL,
  image_url TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
)

projects (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  href TEXT NOT NULL,
  image_url TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
)

contacts (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
)
```

`ORDER BY sort_order ASC` only. Do **not** `ORDER BY created_at`.

`getReleases()` / `getProjects()` / `getContacts()` in `lib/data.ts`.

Seed from `CONTENT.json` (25 releases, 4 projects, 2 contacts). Keep the live caption **Premeires Dec 4** as-is (typo is on the live site; Morgan can fix in admin). Keep Greetings from Stewart href as `http://greetingsfromstewart.co.uk`.

---

## File structure

```
app/
  layout.tsx
  globals.css
  icon.png
  page.tsx
  releases/page.tsx
  projects/page.tsx
  contact/page.tsx
  admin/
    login/page.tsx
    page.tsx
    (protected)/
      layout.tsx
      AdminNav.tsx
      releases/
      projects/
      contact/
  api/
    admin/login/route.ts
    admin/logout/route.ts
    setup/route.ts
    upload/route.ts
lib/
  db.ts
  data.ts
  auth.ts
  actions/releases.ts
  actions/projects.ts
  actions/contacts.ts
public/images/   ← already populated
CONTENT.json     ← already populated
```

Thin server page + `"use client"` client wrapper if a page both fetches DB and imports client components.

---

## Deploy

1. `git init` on `main` if needed
2. Repo: `github.com/morganflood-web/macaw-studios-website` (Public, empty, no README)
3. Push
4. Vercel project via API or dashboard, **framework = nextjs**
5. Create a **new** Neon store, connect only this project
6. Env: `ADMIN_PASSWORD`, Blob token, `POSTGRES_*`
7. **Redeploy after env/DB**
8. Disable Vercel SSO: `ssoProtection: null`, `passwordProtection: null`
9. Hit `/api/setup` once
10. Do **not** attach macawstudios.com
11. Reply with the `*.vercel.app` URL

Never share this Neon store with another Vercel project.

`.env.local` is gitignored. Do not commit secrets.

---

## Definition of done

- [ ] Public pages match macawstudios.com layout (white catalogue, square grids, Dosis/Roboto)
- [ ] All 25 releases + 4 projects + 2 contacts render from DB
- [ ] Cover images display (not placeholder boxes)
- [ ] Admin add/edit/delete/reorder a release → live site updates
- [ ] Admin can upload a new cover
- [ ] `/videos` and `/mike-rita` do not exist
- [ ] Preview URL on Vercel, custom domain **not** connected
- [ ] Site does not look like a Grand Wave comedian site
