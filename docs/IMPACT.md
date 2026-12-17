# Impact counters

STEM Pathfinder counts a small set of anonymous actions so The STEM in Me can report its reach to families, partners and funders without tracking anyone.

## What is counted

| Event | Meaning |
| --- | --- |
| `finder_completed` | Finished the two-question finder and saw matches |
| `shared_link_opened` | Opened a results or shortlist link fresh (not a reload of a tab that built it) |
| `school_saved` | Saved a school |
| `comparison_added` | Added a school to the comparison (by button or the helper) |
| `shortlist_shared` | Copied a shortlist link |
| `shortlist_printed` | Printed a shortlist |
| `checklist_started` | Checked an application-checklist step |
| `official_portal_opened` | Opened `apply.lausd.net` |
| `school_source_opened` | Opened an official school or program source from a card or helper answer (map links excluded) |
| `chat_question_sent` | Sent a question to the program helper |

Each event is sent at most once per browser tab session (`sessionStorage` key `stem_impact_sent`), so a count means **browser sessions that did this at least once**. It is not a count of unique people or families, and a family that visits on two days counts twice.

## What is stored

One record per `America/Los_Angeles` calendar day: integer counts per event and UI language (`en`/`es`). Nothing else. The impact route reads no cookie and stores no visitor ID, IP address or IP hash, user agent, school name, grade, interest, checklist content or chat text. Requests are `credentials: 'omit'`.

The browser skips counting entirely when it signals Global Privacy Control or Do Not Track. Counting is fire-and-forget and can never block a family's task. The About section tells families what is counted in English and Spanish.

| Environment | Store |
| --- | --- |
| Production | Netlify Blobs store `stem-pathfinder-impact`, keys `day-v1/YYYY-MM-DD`, strongly consistent conditional writes with jittered retry |
| Local `npm start` | SQLite table `impact_records` in the same database as local favorites |

## API

- `POST /api/impact` with `{"event": "...", "lang": "en" | "es"}` → `204`. Same-origin JSON only, 512-byte body cap, unknown fields rejected. Netlify rate limit: 30 requests per IP per minute.
- `GET /api/impact?days=30` with `Authorization: Bearer <IMPACT_STATS_TOKEN>` → aggregate totals and a daily series (1–366 days). Returns `404` until a token of at least 16 characters is configured.

| Variable | Purpose |
| --- | --- |
| `IMPACT_STATS_TOKEN` | Secret for reading the summary. Generate with `openssl rand -hex 24`; set it in Netlify site environment variables only. |
| `IMPACT_ENABLED` | Literal `false` accepts events but stores nothing. |

## Reading the numbers

```sh
IMPACT_STATS_TOKEN=... npm run impact -- --site https://stempathfinder.netlify.app --days 30
IMPACT_STATS_TOKEN=... npm run impact -- --site https://stempathfinder.netlify.app --days 90 --csv > impact.csv
```

The report prints totals with an English/Spanish split and portal opens per completed finder session.

## Limits to state honestly

- Anyone can send events, so counts are indicative, not audited. The allowlist, per-session dedupe and rate limit bound casual inflation; they do not stop a determined script.
- Opening the application portal is not a submitted application. To claim applications, ask families directly (for example a short follow-up survey) and report that separately.
- Visitors with GPC/DNT, blocked requests or storage failures are not counted, so totals undercount.
