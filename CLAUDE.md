# Working on this repository

The ASMS–ROUNAQH website. GitHub is the master copy; there may be no local
checkout, so sessions often run in the cloud. Start by reading `docs/NOTES.md`.

## Every push

1. Update `docs/NOTES.md` in the same push:
   - add a dated line to **Log** saying what changed
   - tick or remove finished items in **Next**, and add new ones
   - add a row to **Decisions** for any choice the owner made, with the reason
   - refresh the date in **Where things stand** when that section changes
2. Push only when the owner says so. Pushing to `main` deploys the live site.
   Deploy with `git push origin astryx-portal astryx-portal:main`, then watch
   the run with `gh run watch`.

## Rules

- **Public repository:** never commit passwords, keys, tokens, personal email
  addresses or hosting account details, including in `docs/NOTES.md`. Staff
  emails go into Supabase by SQL the owner runs, not into code.
- **Branch:** work on `astryx-portal`. Other local-only UI branches are old experiments.
- **Content:** live content comes from Supabase at build time (`npm run content:pull`).
  Don't commit a pulled `content/content.json` or `public/media/`.
- **Database:** change `supabase/schema.sql` (safe to re-run) and add checks to
  `supabase/tests/rls-tests.sql`. The owner runs SQL in the Supabase SQL Editor,
  so give it to them in full. Never use the `service_role` key.
- **Secrets:** never ask for one in chat. If one is pasted, say it must be changed.
- **Before reporting done:** run `npm run lint` and `npm test`; run the browser,
  admin and database suites when the change touches them (`README.md` lists them).
- **Commit messages** end with the `Co-Authored-By` line the session asks for.
