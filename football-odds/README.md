# 足球賠率追蹤 — API PoC

- Dashboard: `index.html`；目前展示示範資料，未發布真實賠率。
- Tab 1: ≤1.50; Tab 2: >1.50 and ≤2.00；依每場全場主客和最低賠率分類，按香港開賽時間排序。
- Provider: [Tipsme developer API](https://tipsme.ai/en/developers/docs). Official documented endpoints; HKJC board only. [Terms](https://tipsme.ai/en/developers/terms) allow dashboards but prohibit redistribution of raw feeds. Do not commit, upload as an artifact, or publish live snapshots without confirming the intended public display rights.

## Head-to-head

[H2H documentation](https://tipsme.ai/en/developers/docs/match-detail) defines historical meetings with names, dates and score strings, not a guaranteed all-time count. The dashboard shows both current teams’ win counts and draws over the returned verifiable meetings (all returned competitions, including friendlies). Historical home/away orientation is adjusted by exact Chinese name matching; ambiguous, duplicate and incomplete rows are excluded. H2H errors mark that information unavailable, preserve valid odds and stop additional H2H requests. The bundled demo H2H numbers are fictional.

## PoC controls

The workflow runs offline tests and a synthetic snapshot refresh on push, manual dispatch and every 6 hours (UTC minute 17). For live testing it samples the 3 earliest upcoming HKJC fixtures, retaining only valid full-time HAD snapshots. It uses original Chinese names and the latest timestamped HKJC quote. A successful run is not evidence of complete fixture coverage; no production publication occurs.

1. Create a free Tipsme API key at https://tipsme.ai/en/developers/quickstart (no card required).
2. On D2 add a GitHub Actions **repository secret** named `TIPSME_API_KEY`, never in HTML, a Git commit, or logs.
3. Actions → Football odds API PoC → Run workflow → check live. Run logs contain status/counts only. No raw feed is uploaded. A live invocation uses up to 3 odds calls + 3 H2H calls (only qualifying displayed fixtures) + 1 fixture-list call.
4. After confirming the provider's terms and API correctness, optionally enable scheduled private requests by creating Actions **repository variable** `FOOTBALL_ODDS_LIVE_ENABLED=true`. This is not a publishing switch. Default absent = live requests disabled.
5. Before actual Pages publishing, verify data rights, match against official data, and implement an appropriately scoped publishing mechanism. Existing D2 Pages configuration is not changed by this PoC.

Free plan: 30 ordinary calls/day + 50 fixture-list bonus calls/day per provider documentation. Four 3-match scheduled tests use at most 24 ordinary calls (12 odds + 12 H2H) and 4 fixture calls daily, excluding manual tests or other apps. The full-match-list odds use case will need a larger quota or a licensed bulk endpoint. No retries on HTTP failures; failed refresh cannot overwrite an existing snapshot.

Local offline tests: `node --test football-odds/refresh.test.mjs`.
