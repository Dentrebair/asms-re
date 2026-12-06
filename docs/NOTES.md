# Project notes

The running record of the ASMS–ROUNAQH website: what is live, what comes next and
the decisions behind it. **Update this file in every push** (see `CLAUDE.md`). Add
a dated line to the log, move finished items out of *Next*, and record any new
decision.

The repository is public. Never write passwords, keys, personal email addresses
or hosting account details here.

## Where things stand (6 Dec 2026)

- **Live:** https://asmsrounaqh.com, deployed from `main` by GitHub Actions
  (`.github/workflows/deploy-hostinger.yml`) over FTPS to Hostinger.
- **Content and logins:** Supabase. Properties, products, enquiries, the seller
  portal, staff and photos all live there. Each build pulls the published content.
- **Working branch:** `astryx-portal`. Deploy with
  `git push origin astryx-portal astryx-portal:main`.
- **Live content:** 3 properties (ASMS-0001 Aranvoyal, ASMS-CHN-0001 Mannady,
  ASMS-TNJ-0001 Thanjavur) and 12 sample products with photo credits.
- **Admin:** `/admin`. One owner account (reach@) plus a hidden super admin.
- **Search:** all three property pages indexed by Google (5 Dec). Home title targets
  "Property & Construction Products in South India". Structured data on the home,
  property and product pages (`lib/seo.ts`). Each property can have its own search
  title and description (staff only, in the admin *Listing* section); the three live
  listings got theirs from `supabase/seo-property-pages.sql` (run 6 Dec).

## Next

Waiting on ASMS / the site owner:

- [ ] Change the reach@ password (it was shown in the panel on 26 Nov). Clear its
      staff name: `update public.staff set name = null where email = 'reach@asmsrounaqh.com';`
- [ ] Supabase setup step 5: Site URL and Redirect URLs `https://asmsrounaqh.com/admin`
      (`supabase/README.md`). Needed for password reset and invite links.
- [ ] Password-reset emails: Supabase's built-in mailer only sends to project team
      members. Set custom SMTP (Google Workspace, `smtp.gmail.com:587`, sender
      reach@, app password) under *Authentication → Emails*.
- [ ] Remove the old WordPress files and database from Hostinger after a backup
      (`/wp-login.php` is still reachable). Delete the stray first upload in the
      account's top-level `public_html`.
- [ ] In Search Console, request indexing for the three property pages (their titles and
      descriptions changed on 6 Dec).
- [ ] Facts to confirm with ASMS before they go on the listings (nothing is shown until
      confirmed):
  - [ ] Aranvoyal (ASMS-0001): photos; DTCP approval number and a copy; patta, chitta and
        EC; each plot's size, dimensions and facing; whether plots sell one by one; the
        contact phone number.
  - [ ] Mannady (ASMS-CHN-0001): price; floors and the area of each; road width and
        frontage; building age; approved plan; patta and EC; any tenants or rent; photos.
  - [ ] Thanjavur (ASMS-TNJ-0001): price; title documents; whether the sale includes the
        running institution or trust, or only the land and buildings; copies of the AICTE
        and Anna University approvals; road access and distance to Thanjavur town.
- [ ] Confirm copy: Legal service, Architecture, Civil and Rentals pages.
- [ ] Supabase step 8 (automatic rebuild when content changes). Optional: step 9
      (email alerts for enquiries), step 10 (Google sign-in for sellers).

SEO:

- [ ] Keyword plan from OpenSEO research (5 Dec; OpenSEO project "ASMS-ROUNAQH", saved
      keywords and research log there). Monthly searches in India:
  - [ ] Location page "Plots & land for sale in Thiruvallur" (Avadi plots 590, Avadi land 480,
        Poonamallee plots 480, Thiruvallur land 260, farm/agri land 170): small local sites
        rank here, and the Aranvoyal listing belongs on it.
  - [ ] Location page "Plots & property for sale in Thanjavur" (720): local sites rank; holds
        the Thanjavur campus.
  - [ ] Own page for PEB structures, "PEB manufacturers / pre-engineered buildings in Chennai"
        (210), instead of a section of `/services`.
  - [ ] Google Business Profile for ASMS‑ROUNAQH: Google's map results sit above every
        website for "PEB manufacturers in Chennai".
  - Skip for now: broad Chennai terms (plots 4,400, land 3,600, commercial 2,900); the big
    property portals own page one. "College for sale" has no measurable searches.
- [ ] Optional: connect Search Console to the OpenSEO project, so it can show real queries
      and positions.
- [ ] After deploy: check the home page and a property page in Google's Rich Results Test,
      and watch Search Console → Enhancements for breadcrumb errors.
- [ ] About 4 weeks after the property search text goes live (early Jan 2027): in Search
      Console, compare each property page's impressions, clicks, click rate and queries
      with the 4 weeks before, and count enquiries per listing in the admin.

Engineering:

- [ ] Update the GitHub Actions in the deploy workflow to versions that run on Node 24.
- [ ] Make the browser and database tests runnable in a cloud session (they
      expect a local Chrome and Postgres).
- [ ] Deferred: Phase 4 analytics; Phase 2 buyer OTP (needs Meta WhatsApp approval).

## Decisions

| Date | Decision | Why |
|---|---|---|
| 13 Nov 2026 | Supabase for content, logins and enquiries, not Hostinger MySQL | Managed auth, row-level security and storage; the site stays static |
| 19 Nov 2026 | Keep Hostinger hosting; deploy from GitHub Actions over FTPS | Domain and hosting already paid for; every push to `main` deploys |
| 19 Nov 2026 | The new site replaced the WordPress site | Owner's choice; WordPress files stay on the server until backed up |
| 19 Nov 2026 | Staff are recognised by a *confirmed* email in Supabase Auth | Seller sign-up is open, so an unconfirmed account must not count as staff |
| 20 Nov 2026 | The 21 Nov event offer: 25% off brokerage commission, register by 21 Nov 11:59 PM IST, one per WhatsApp number | Event promotion; the database enforces the window |
| 26 Nov 2026 | Hidden `super` staff role: owner rights, invisible to other staff, added only by SQL | Site-owner access that owners cannot see or remove |
| 26 Nov 2026 | The admin header shows the signed-in email, never the staff name | A password had been typed into the name field |
| 30 Nov 2026 | Event offer removed after it ended; old links and QR codes redirect to `/` | Registrations stay in the admin *Event offer* tab and in Supabase |
| 30 Nov 2026 | GitHub is the master copy; work from Claude Code on the web | Owner wants no local copies |
| 5 Dec 2026 | Home page title: "Property & Construction Products in South India \| ASMS‑ROUNAQH" (62 characters) | Owner targets South India, not only Chennai; slightly over the 60-character guide, accepted |
| 5 Dec 2026 | No Product structured data on product pages, only breadcrumbs | Google flags Product data without prices or reviews as errors |
| 5 Dec 2026 | Use OpenSEO (openseo.so, connected to Claude Code) for keyword and rank data | Free audit plus pay-per-use DataForSEO data, usable directly by Claude |
| 6 Dec 2026 | Property pages: a staff-only search title and description per listing (`seo_title`, `seo_description`), falling back to the built ones | Hand-written text reads better in Google than text built from the listing; sellers can't set it |
| 6 Dec 2026 | Property search titles end "\| ASMS"; listing titles (the H1) say "for Sale in <place>" | Leaves room under 60 characters for the searched words: DTCP plots in Aranvoyal, commercial building in Mannady, engineering college campus in Thanjavur |
| 6 Dec 2026 | Only facts already on file go on the listings; approvals are "as stated by the owner" or "per brochure" until documents are seen. DTCP approval is never called TNHB approval | Buyers and Google both act on these pages; unverified claims are a legal and trust risk |
| 6 Dec 2026 | The campus page targets "engineering college campus for sale in Thanjavur", not "Thanjavur plots" | The campus is not a plot; plot searches would bring the wrong buyers |
| 5 Dec 2026 | Target local searches (Thiruvallur, Avadi, Poonamallee, Thanjavur, PEB in Chennai), not broad "Chennai" terms | Portals (99acres, MagicBricks, NoBroker, Housing, OLX) own the broad terms; small local sites rank for the local ones |

## Log

- **6 Dec 2026:** Property SEO: search title and description columns (staff only, admin
  fields with character counts); new listing titles, search text and descriptions for
  Aranvoyal, Mannady and Thanjavur, plus Thanjavur photo captions, in
  `supabase/seo-property-pages.sql`, run by the owner the same day. Phones get the 800px first gallery
  photo, and the photo viewer loads only when opened (it was downloading two full-size
  photos on every visit): Thanjavur's largest paint on a slow phone went from 4.3 s to
  1.7 s. Structured data checked against the schema.org vocabulary (0 errors); 0 broken
  links in the built site. No OpenSEO credits used.
- **5 Dec 2026:** SEO fixes from an audit using OpenSEO's checks: home title for South
  India, shorter `/services` description, property descriptions built from the listing
  (area, place, price, opening sentence; about 155 characters), Filters heading fixed
  (H1→H3 skip). Structured data: business details on the home page, property listing
  and breadcrumbs on property pages, breadcrumbs on product pages. Earlier Soft 404s on
  two property pages cleared by Google on its own; all three are indexed. OpenSEO
  connected; keyword research and a page-one check of 5 searches done (212 + 20 credits).
- **30 Nov 2026:** Notes file and `CLAUDE.md` added; theme-trial branches pushed to
  GitHub so nothing exists only on the local machine.
- **30 Nov 2026:** Event offer removed (page, popup, QR code, `qrcode` package).
  `/event-offer`, `event-offer.html` and `.txt` redirect to the home page.
- **26 Nov 2026:** Admin: hidden super admin role; header shows the email; sign-in
  logo keeps its proportions. Event popup shortened; offer terms as full-width cards.
- **20 Nov 2026:** 21 Nov event offer: popup, `/event-offer`, QR code, admin tab with
  funnel and CSV export. Legal service and new hero heading. Product catalogue
  published; Mannady and Thanjavur listings seeded.
- **19 Nov 2026:** Site live on asmsrounaqh.com. Security review fixes, explicit
  table grants, Real Estate and Services menus, first real listing (Aranvoyal).
- **17 Nov 2026:** Seller portal and listing review (PRD Phase 3); portal redesign.
- **13–16 Nov 2026:** PRD Phase 1: search, enquiries, product pages, admin on Supabase,
  Astryx design system.

Older detail: `git log`, `docs/PRD-PLAN.md` (plan and gap analysis) and
`supabase/README.md` (setup steps).
