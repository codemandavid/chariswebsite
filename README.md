# Charis Haus Berlin — website

**Transforming Grace · A place for the young and the young at heart.**

Bilingual (EN/DE) church website with an admin panel, cookieless visitor analytics and SEO, running on Cloudflare.

| Part | Tech |
|---|---|
| Website | Next.js 16 (App Router) · Tailwind CSS v4 · next-intl |
| Hosting | Cloudflare Workers via `@opennextjs/cloudflare` |
| Admin (content, events) | Sanity Studio in `studio/`, hosted free at `charishaus.sanity.studio` (`/admin` redirects there) |
| Analytics + contact inbox | Cloudflare D1, viewed in the Studio's **Analytics** and **Messages** tabs |
| Contact form | Cloudflare Turnstile (spam) + Email Routing `send_email` → `thecharishaus@gmail.com` |

Pages: Home · Events (`/de/veranstaltungen`) · Ministries (`/de/dienste`) · Contact (`/de/kontakt`) · Privacy · Imprint.
Visitors are sent to `/de` or `/en` based on their device language; the DE/EN switch remembers their choice.

---

## Local development

```bash
npm install
cp .dev.vars.example .dev.vars        # local secrets
npm run db:migrate:local              # create local D1 tables
npm run dev                           # http://localhost:3000
```

Without Sanity configured, the site uses the bundled content in `src/lib/content/seed.ts`, so everything works out of the box.

```bash
npm test          # schedule logic (1st/2nd/3rd Saturdays, Sundays, DST)
npm run lint
npm run preview   # build + run in the real Cloudflare Workers runtime locally
```

---

## Going live (one-time setup)

### 1. Sanity (admin)
1. Create a free project at sanity.io/manage → note the **Project ID**.
2. Studio:
   ```bash
   cd studio && npm install
   cp .env.example .env          # set SANITY_STUDIO_PROJECT_ID and SANITY_STUDIO_SITE_URL=https://<your-domain>
   npm run deploy                # → https://charishaus.sanity.studio
   ```
3. In sanity.io/manage → **API → CORS origins**, add `https://<your-domain>`.
4. Load the starting content (creates Site settings, Home page, Ministries):
   ```bash
   # API → Tokens → add an "Editor" token, then:
   NEXT_PUBLIC_SANITY_PROJECT_ID=<id> SANITY_WRITE_TOKEN=<token> npm run seed
   ```
5. Invite other admins under **Members**. Anyone who is a member can edit and see analytics.

### 2. Cloudflare (charishaus.org; charis-haus.com and the www addresses redirect to it)
Deploys run on Cloudflare **Workers Builds**, connected to this GitHub repo: every push to `main` builds and deploys.
Dashboard → Workers & Pages → Create → Import a repository → `codemandavid/chariswebsite`:
- Project name: `chariswebsite` (must match `name` in wrangler.jsonc)
- Build command: `npx opennextjs-cloudflare build`
- Deploy command: `npx opennextjs-cloudflare deploy`

The first deploy creates the `charis-haus` D1 database automatically, and the site creates its tables on first use.

**Turnstile** (Dashboard → Turnstile → Add widget for your domain):
```bash
npx wrangler secret put TURNSTILE_SECRET_KEY
npx wrangler secret put ANALYTICS_SALT        # any long random string
```
**Email Routing** (Dashboard → your domain → Email → Email Routing): enable it, and add and verify `thecharishaus@gmail.com` as a destination address.

Build-time variables (create `.env.production`, or set them in CI):
```
NEXT_PUBLIC_SITE_URL=https://<your-domain>
NEXT_PUBLIC_SANITY_PROJECT_ID=<id>
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_STUDIO_URL=https://charishaus.sanity.studio
NEXT_PUBLIC_TURNSTILE_SITE_KEY=<site key>
```
Deploy:
```bash
npm run deploy
```
Content edits in Sanity go live within about a minute, with no redeploy needed (pages read Sanity's CDN on each request).

---

## SEO: what's built in, and what you need to do

Built in:
- Separate EN and DE URLs, with `hreflang`, canonical tags and a bilingual `sitemap.xml`
- Titles and descriptions targeting *church / christian community Berlin* and *Kirche / christliche Gemeinde Berlin*
- Schema.org `Church` (address, map position, meeting times, Instagram) and `Event` data for every upcoming gathering, which makes them eligible for Google's event listings
- Fast server-rendered pages, self-hosted fonts, Open Graph share images in both languages

Your to-do list (this matters most for local search):
1. **Google Business Profile**: create it at the exact address (Ziegelstraße 30, 10117 Berlin), category *Church* / *Kirche*, with the website link and service times. Ask members for reviews.
2. **Google Search Console** and **Bing Webmaster Tools**: verify the domain (a DNS record in Cloudflare) and submit `https://<your-domain>/sitemap.xml`.
3. Use the same name, address and website everywhere: Instagram bio, church directories, Facebook, etc.
4. Keep posting events in the admin. Fresh content helps.

---

## Admin: everyday tasks
- **Add an event:** Studio → Events → *Create*. Set the title (EN and DE), start time, flyer, and "Feature" to show it at the top of the Events page.
- **Change the address, email, Instagram or meeting times:** Studio → Site settings.
- **Edit any text on the home page or ministries:** Studio → Home page / Ministries.
- **See visitors:** Studio → **Analytics** tab. **Read contact-form messages:** Studio → **Messages** tab.

## Before launch
- [ ] Have a native speaker review the German copy (in the Studio)
- [ ] Fill in the **Impressum** and **Datenschutz** placeholders (highlighted), with a legal check
- [ ] Confirm the map pin (Site settings → Map position; currently 52.52262, 13.39232)
- [ ] Optional: add real photos (home hero, ministries, event flyers) in the Studio
