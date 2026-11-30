# Project notes

The running record of the ASMS–ROUNAQH website: what is live, what comes next and
the decisions behind it. **Update this file in every push** (see `CLAUDE.md`). Add
a dated line to the log, move finished items out of *Next*, and record any new
decision.

The repository is public. Never write passwords, keys, personal email addresses
or hosting account details here.

## Where things stand (30 Nov 2026)

- **Live:** https://asmsrounaqh.com, deployed from `main` by GitHub Actions
  (`.github/workflows/deploy-hostinger.yml`) over FTPS to Hostinger.
- **Content and logins:** Supabase. Properties, products, enquiries, the seller
  portal, staff and photos all live there. Each build pulls the published content.
- **Working branch:** `astryx-portal`. Deploy with
  `git push origin astryx-portal astryx-portal:main`.
- **Live content:** 3 properties (ASMS-0001 Aranvoyal, ASMS-CHN-0001 Mannady,
  ASMS-TNJ-0001 Thanjavur) and 12 sample products with photo credits.
- **Admin:** `/admin`. One owner account (reach@) plus a hidden super admin.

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
- [ ] Photos for Aranvoyal (ASMS-0001) and Mannady; the phone number for ASMS-0001.
- [ ] Confirm copy: Legal service, Architecture, Civil and Rentals pages.
- [ ] Supabase step 8 (automatic rebuild when content changes). Optional: step 9
      (email alerts for enquiries), step 10 (Google sign-in for sellers).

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

## Log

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
