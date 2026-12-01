# Project instructions
Read SPEC.md before changing the optimizer. This is a local read-only flight discovery tool.
- No booking, price-lock purchase, automatic paid upgrades, secret disclosure or CAPTCHA bypass.
- Use real provider observations only in live mode; fixtures must be conspicuously synthetic.
- Respect provider access terms, request budgets and rate limits.
- Join using actual arrival timestamps and airport time zones; never departure-date shortcuts.
- Keep baggage uncertainty, fee inclusion, currency, source and observation time explicit.
- Never label search/booking-option results as guaranteed checkout prices.
- Maintain coverage reporting and tests for edge cases. Keep adapters independent.
- Implement the CLI and deterministic tests before optional UI or automation.
- Require explicit user opt-in for paid searches, scheduled monitoring and external notifications.

## Working notes
- Stack: Node >= 22.13 (built-in `node:sqlite`), TypeScript via `tsx`, Vitest, Zod, Luxon, official MCP SDK. Deps pinned exactly.
- `npm test` must pass before committing. `npx tsc --noEmit -p .` must be clean.
- SerpApi: REST + `api_key` query param locally; hosted MCP (`--serpapi-auth mcp`) in the cloud, where the
  key is a network secret and the Account API (quota) is NOT available — never run metered scans there
  without an explicit `--unverified-quota-cap` chosen by the user.
- `data/` (SQLite cache, lock) and `.env` are gitignored.
