# Application dates recheck, December 17, 2026

Rechecked the [official LAUSD enrollment calendar](https://www.lausd.org/apps/pages/index.jsp?uREC_ID=4432585&type=d&pREC_ID=2724498) on December 17, 2026.

| Fact | Calendar | App data |
| --- | --- | --- |
| 2027–28 Choices application opens | 10/1/26 | `opens: 2026-10-01` (unchanged) |
| 2027–28 Choices application closes | 11/6/26 | `closes: 2026-11-06` (unchanged) |
| 2027–28 Choices late application opens | 12/1/26 | `lateOpens: 2026-12-01` (unchanged) |
| Late application closing date | Not listed | `lateCloses: null` (unchanged) |
| Deadline time | Not listed | `deadlineTime: null` (unchanged) |

Changes: `checkedAt` is now `2026-12-17`, and `reviewBy` moves from `2027-01-01` to `2027-02-01`. Until then the guide and chat keep describing the late window. On or after February 1, 2027 they withhold current-window claims until the next recheck.

The calendar also lists dates the app does not store yet: Choices & ZOC selection/waitlist notifications on 2/8/27 and the Choices accept/decline deadline on 3/5/27. Adding them needs new fields in `application-data.js`, guide and chat copy, and tests; do that at the February recheck.

Tests: the "expired" checks used `/December 1/`, which also matched the new "Dates checked December 17" text. They now use a word boundary. Catalog regenerated with `npm run build:chat-data`.
