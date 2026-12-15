import assert from "node:assert/strict";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const script = fileURLToPath(new URL("../public/december-feast.js", import.meta.url));

test("the December offer expires one Calgary midnight before holiday hours", async (t) => {
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_EXECUTABLE_PATH });
  t.after(() => browser.close());

  for (const lang of ["en-CA", "zh-Hant"]) {
    const page = await browser.newPage({ timezoneId: "Asia/Tokyo" });
    await page.clock.install({ time: new Date("2027-01-01T05:59:50Z") });
    await page.clock.pauseAt(new Date("2027-01-01T05:59:59Z"));
    await page.setContent(`<html lang="${lang}"><body><main></main></body></html>`);
    await page.addScriptTag({ path: script });
    const banner = page.locator("#december-feast");
    const times = banner.locator("dd");
    const evening = lang === "en-CA" ? "5–10:30 PM" : "17:00–22:30";
    const noon = lang === "en-CA" ? "Noon–10:30 PM" : "12:00–22:30";
    assert.deepEqual(await times.allTextContents(), [evening, noon, evening]);
    assert.match(await banner.innerText(), /\$36\.99/);
    assert.doesNotMatch(await banner.textContent(), /tax|稅|税/i);
    const hoursButton = banner.locator('[aria-controls="holiday-hours"]');
    const detailsButton = banner.locator('[aria-controls="feast-details"]');
    assert.equal(await times.first().isVisible(), false);
    assert.equal(await banner.locator("a").isVisible(), false);
    await hoursButton.press("Enter");
    assert.equal(await hoursButton.getAttribute("aria-expanded"), "true");
    assert.equal(await times.first().isVisible(), true);
    await hoursButton.press("Space");
    assert.equal(await times.first().isVisible(), false);
    await hoursButton.press("Enter");
    await detailsButton.press("Enter");
    assert.equal(await hoursButton.getAttribute("aria-expanded"), "false");
    assert.equal(await times.first().isVisible(), false);
    assert.equal(await banner.locator("a").isVisible(), true);
    assert.equal(await banner.locator("a").getAttribute("href"), "https://reservation.centrestjhotpot.ca/book");

    await page.clock.fastForward(1000);
    assert.equal(await banner.locator("button, a").count(), 0);
    assert.equal(await banner.textContent(), lang === "en-CA" ? "New Year’s Day · 5–10:30 PM" : "元旦營業時間 · 17:00–22:30");
    await page.clock.fastForward(86_400_000);
    assert.equal(await banner.count(), 0);
    await page.close();
  }
});
