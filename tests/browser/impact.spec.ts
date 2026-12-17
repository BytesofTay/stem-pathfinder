import { expect, test, type Page } from "@playwright/test";

type ImpactBody = { event: string; lang: string };

async function captureImpact(page: Page) {
  const events: ImpactBody[] = [];
  await page.route("**/api/impact", async route => {
    events.push(JSON.parse(route.request().postData() || "{}"));
    await route.fulfill({ status: 204 });
  });
  return events;
}

async function finish(page: Page, fromHome = true) {
  if (fromHome) await page.locator(".btn-start").click();
  await page.locator('.opt[data-v="9"]').click();
  await page.locator("#btn-next").click();
  await page.locator('.opt[data-v="science"]').click();
  await page.locator("#btn-next").click();
  await expect(page.locator("#results-panel")).toBeVisible();
}

test("counts anonymous actions once per session with only an event name and language", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  const events = await captureImpact(page);
  await page.goto("/");
  await finish(page);
  await page.locator(".btn-restart").click();
  await finish(page, false);

  const firstCard = page.locator("#results-list .rcard").first();
  await firstCard.locator('[data-action="favorite"]').click();
  await firstCard.locator('[data-action="compare"]').click();
  await page.locator(".results-footer .link-btn").click();
  await page.locator("#tab-saved").click();
  await page.locator('[data-action="share-shortlist"]').click();

  const portal = page.locator('a[href^="https://apply.lausd.net"]').first();
  await portal.evaluate(link => link.addEventListener("click", event => event.preventDefault()));
  await portal.click();

  await expect.poll(() => events.map(event => event.event).sort()).toEqual(
    ["comparison_added", "finder_completed", "official_portal_opened", "school_saved", "shortlist_shared"]);
  for (const body of events) expect(Object.keys(body).sort()).toEqual(["event", "lang"]);
  expect(JSON.stringify(events)).not.toMatch(/Magnet|science|"9"/);
});

test("Spanish sessions report the language and shared links count when opened fresh", async ({ page }) => {
  const events = await captureImpact(page);
  await page.addInitScript(() => localStorage.setItem("stem_pathfinder_lang", "es"));
  await page.goto("/#results/9/science/match");
  await expect(page.locator("#results-panel")).toBeVisible();
  await expect.poll(() => events).toEqual([{ event: "shared_link_opened", lang: "es" }]);
});

test("Global Privacy Control turns counting off", async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(Navigator.prototype, "globalPrivacyControl", { get: () => true }));
  const events = await captureImpact(page);
  await page.goto("/");
  await finish(page);
  await page.locator("#results-list .rcard").first().locator('[data-action="favorite"]').click();
  await page.waitForTimeout(300);
  expect(events).toEqual([]);
});
