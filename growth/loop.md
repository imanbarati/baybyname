# Growth loop — BaybyName

Run weekly. The agent may research, edit local files, build, verify and push. It may not post in communities, DM anyone, or claim users it does not have.

1. Read `leads.csv` and the last entry in `loop-log.md`.
2. Search for new public naming/parenting communities where the audience asks for name meanings. Record only public URLs with a reason and a rules-check note.
3. Verify two existing community URLs and mark dead ones with a date.
4. Improve one acquisition touchpoint: SEO metadata, share/contribute flow, onboarding copy, or dataset coverage. Keep the change small and verifiable.
5. Run standalone typecheck and production build. Serve the production build with `wrangler dev` and fetch `/`, one name page, `/zodiacs`, `/sitemap.xml` and `/robots.txt`.
6. Commit and push. Check the actual GitHub Actions run.
7. Append a log entry: date, sources added, product change, verification result, next action, approvals pending.

Stop after two failed verification attempts and report. A community source is not a customer; only a verified inbound issue, referral or message counts.
