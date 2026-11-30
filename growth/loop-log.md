# Growth loop log — BaybyName

## 2026-11-28 — iteration 0

- Sources: 6 public naming/parenting communities added to `leads.csv` from web research.
- Product change: added a copy-link share button on every name page and a "Suggest a name" GitHub issue link in the detail page and footer, so community members have a share and contribution path.
- Verification: `npm run build` passed; production SSR under `wrangler dev` shows the share button, both "Suggest a name" links and the 73-URL sitemap.
- Next: verify two community URLs, then draft one rule-compliant helpful answer for approval.
- Approvals pending: all community posts.
- Inbound signals confirmed: 0.
- Approval: user said "go ahead" on 2026-11-28; no post was sent because no community account is connected. URL checks: Nameberry 200, What to Expect 200.

## 2026-11-30 — iteration 1

- Sources: added 3 public naming communities to `leads.csv` — NameNewborn forum, Behind the Name message boards and The Bump Baby Names, each with a public URL, audience, reason and rules-check note. URL checks: Nameberry 200, Hive Index 200, Behind the Name 200; Reddit and The Bump returned 403 bot-blocks (not confirmed dead, browser check needed). No BaybyName lead marked dead this week.
- Product change: name pages now show a "Names with a similar meaning" panel linking other atlas entries that share a meaning word, giving a visitor choosing between names a next comparison. Verified in SSR on `/name/iris` (keyword "rainbow", link to Ixchel); pages with no shared word omit the panel. No redesign.
- Verification: standalone `tsc --noEmit` passed; `npm run build` passed with typecheck included and no suppressions. Production build served with `wrangler dev` on 127.0.0.1:8791; `curl -L --noproxy '*'` returned 200 for `/`, `/name/iris`, `/name/thalassa`, `/zodiacs`, `/sitemap.xml` (73 URLs) and `/robots.txt`. New panel present in SSR HTML.
- Next: read the rules on the three new sources and draft one rule-compliant helpful answer for approval; browser-check the two 403 bot-blocked URLs.
- Approvals pending: all community posts/drafts. No community account connected; nothing was posted.
- Inbound signals confirmed: 0. No customer, signup or placement claimed.
