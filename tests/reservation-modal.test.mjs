import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(root, "public");
const bookingOrigin = "https://reservation.centrestjhotpot.ca";
const [viewportWidth, viewportHeight] = (process.env.RESERVATION_VIEWPORT || "390x844").split("x").map(Number);
const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".webp": "image/webp",
};

async function startServer() {
  const server = createServer(async (request, response) => {
    try {
      const pathname = decodeURIComponent(new URL(request.url ?? "/", "http://localhost").pathname);
      const relative = pathname.endsWith("/") ? `${pathname}index.html` : pathname;
      const file = path.resolve(publicDir, `.${relative}`);
      if (file !== publicDir && !file.startsWith(`${publicDir}${path.sep}`)) throw new Error("Invalid path");
      response.writeHead(200, { "content-type": mimeTypes[path.extname(file)] ?? "application/octet-stream" });
      response.end(await readFile(file));
    } catch {
      response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
      response.end("Not found");
    }
  });
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  const address = server.address();
  return { server, origin: `http://127.0.0.1:${address.port}` };
}

test("More navigation remains reachable on mobile, tablet, and desktop", async () => {
  const { server, origin } = await startServer();
  const browser = await chromium.launch({ headless: true, ...(process.env.PLAYWRIGHT_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_EXECUTABLE_PATH } : {}) });
  const page = await browser.newPage();
  try {
    for (const width of [320, 390, 430, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      for (const route of ["/", "/zh-hant/"]) {
        await page.goto(`${origin}${route}`, { waitUntil: "networkidle" });
        const headerRows = await page.locator(".site-nav").evaluate(nav => {
          const centers = [".brand-mark", ".language-switch", ".nav-actions"].map(selector => {
            const box = nav.querySelector(selector).getBoundingClientRect();
            return box.top + box.height / 2;
          });
          return Math.max(...centers) - Math.min(...centers);
        });
        assert.ok(headerRows <= 2, "logo, language switch, and booking action stay on one row");
        const more = page.locator(".nav-more");
        const summary = more.locator("summary");
        assert.equal(await summary.isVisible(), true, `${route}: More is reachable at ${width}px`);
        await summary.focus();
        await page.keyboard.press("Enter");
        assert.equal(await more.getAttribute("open"), "");
        for (const destination of ["about/", "faq/", "contact/"]) {
          assert.equal(await more.locator(`a[href="${route}${destination}"]`).isVisible(), true, "More exposes the restaurant information links");
        }
        await summary.click();
        assert.equal(await more.getAttribute("open"), null);
      }
    }
  } finally {
    await page.close();
    await browser.close();
    await new Promise((resolve) => server.close(resolve));
  }
});

test("online booking opens a safe same-page dialog while phone and direct-link fallbacks remain available", async () => {
  const { server, origin } = await startServer();
  const browser = await chromium.launch({ headless: true, ...(process.env.PLAYWRIGHT_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_EXECUTABLE_PATH } : {}) });
  const page = await browser.newPage({ viewport: { width: viewportWidth, height: viewportHeight } });
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));

  await page.route(`${bookingOrigin}/embed/book*`, (route) => route.fulfill({
    contentType: "text/html",
    body: `<!doctype html><a href="/booking-privacy.html" target="_blank" rel="noopener noreferrer">Booking privacy</a><button id="dirty">dirty</button><button id="done">done</button><button id="bad-done">bad done</button><button id="request-close">close</button><script>
      parent.postMessage({source:'hotpot-booking',type:'booking:ready'}, '*');
      dirty.onclick=()=>parent.postMessage({source:'hotpot-booking',type:'booking:dirty',dirty:true}, '*');
      done.onclick=()=>parent.postMessage({source:'hotpot-booking',type:'booking:completed',status:'confirmed',partySize:4}, '*');
      document.querySelector('#bad-done').onclick=()=>parent.postMessage({source:'hotpot-booking',type:'booking:completed',status:'confirmed',partySize:4,extra:'not-allowed'}, '*');
      document.querySelector('#request-close').onclick=()=>parent.postMessage({source:'hotpot-booking',type:'booking:request-close'}, '*');
    <\/script>`,
  }));
  await page.context().route(`${bookingOrigin}/booking-privacy.html`, route => route.fulfill({
    contentType: "text/html",
    body: "<!doctype html><title>Booking privacy</title><h1>Booking privacy</h1>",
  }));

  try {
    await page.goto(`${origin}/?utm_source=google&utm_medium=cpc&utm_campaign=test&utm_content=ad-one&utm_id=123&creative=456&network=x&device=m&matchtype=e&gclid=test_click`, { waitUntil: "networkidle" });
    assert.equal(await page.locator("a[href='tel:+14034553188']").count() > 0, true);
    assert.equal(await page.locator(".nav-actions .nav-book[data-reservation-launcher]").isVisible(), true, "the header keeps online booking as its primary action");
    assert.equal(await page.locator(".nav-actions .nav-phone").count(), 0, "the header does not duplicate the phone action beside online booking");
    assert.equal(await page.locator(".reserve-sticky-book").count(), 1, "the mobile booking action is present");
    assert.equal(await page.locator(".reserve-sticky-phone[href='tel:+14034553188']").count(), 1, "the mobile call action is present");

    assert.equal(await page.locator(".booking-actions > a").count(), 2, "home keeps booking and menu as its two main actions");
    assert.equal(await page.locator(".hero-phone[href='tel:+14034553188']").count(), 1, "phone remains available as a compact fallback");

    const snackHeading = page.locator("#snack-title");
    assert.equal(await snackHeading.textContent(), "19 AYCE Snacks · +$5.99");
    const snackHeadingMetrics = await snackHeading.evaluate((element) => {
      const style = getComputedStyle(element);
      return { height: element.getBoundingClientRect().height, lineHeight: Number.parseFloat(style.lineHeight) };
    });
    assert.ok(snackHeadingMetrics.height <= snackHeadingMetrics.lineHeight * 2.1, "the snack upgrade heading fits within two mobile lines");

    const posterTrigger = page.locator(".homepage-food-preview");
    await posterTrigger.click();
    await page.waitForFunction(() => document.body.classList.contains("poster-open"));
    await page.locator(".poster-modal:target img").evaluate(image => image.decode());
    const posterBounds = await page.locator(".poster-modal:target").evaluate(modal => ({
      imageTop: modal.querySelector("img").getBoundingClientRect().top,
      controlBottom: Math.max(...[...modal.querySelectorAll(".modal-label, .modal-close")].map(element => element.getBoundingClientRect().bottom)),
    }));
    assert.ok(posterBounds.imageTop > posterBounds.controlBottom, "menu image controls do not cover the artwork");
    for (const key of ["Tab", "Shift+Tab"]) {
      await page.keyboard.press(key);
      assert.equal(await page.evaluate(() => Boolean(document.activeElement.closest(".poster-modal"))), true, "menu image keyboard focus stays inside the open dialog");
    }
    const menuBook = page.locator(".poster-modal:target .poster-book");
    assert.equal(new URL(await menuBook.getAttribute("href")).searchParams.get("campaignName"), "test");
    await menuBook.click();
    await page.waitForFunction(() => window.dataLayer.some(entry => entry[1] === "booking_form_ready"));
    const form = page.frameLocator("[data-reservation-dialog] iframe");
    await form.locator("#dirty").click();
    await form.locator("#dirty").click();
    await page.locator("[data-reservation-close]").focus();
    await page.keyboard.press("Escape");
    await page.locator("[data-reservation-discard] button").last().click();
    assert.equal(await menuBook.evaluate(link => document.activeElement === link), true, "closing booking returns to the menu");
    const progress = await page.evaluate(() => window.dataLayer
      .filter(entry => entry[0] === "event" && /^(online_booking|booking_form|generate_lead)/.test(entry[1]))
      .map(entry => [entry[1], entry[2].cta_location, entry[2].send_to]));
    assert.deepEqual(progress, [
      ["online_booking_click", "menu_preview", undefined],
      ["booking_form_ready", "menu_preview", "G-JN2E0S7E36"],
      ["booking_form_started", "menu_preview", "G-JN2E0S7E36"],
    ], "menu booking records each step once and never reports a discarded form as a lead");
    await page.keyboard.press("Escape");
    await page.waitForFunction(() => !document.body.classList.contains("poster-open"));
    assert.equal(await posterTrigger.evaluate(element => element === document.activeElement), true, "closing the menu image restores its trigger focus");

    const launcher = page.locator("a[data-reservation-launcher]").first();
    assert.equal(await launcher.count(), 1, "the online booking link is present");
    const launcherUrl = new URL(await launcher.getAttribute("href"));
    assert.equal(launcherUrl.origin + launcherUrl.pathname, `${bookingOrigin}/book`);
    assert.equal(launcherUrl.searchParams.get("lang"), "en");
    assert.equal(launcherUrl.searchParams.get("source"), "google");
    assert.equal(launcherUrl.searchParams.get("campaignName"), "test");
    assert.equal(launcherUrl.searchParams.get("content"), "ad-one");
    assert.equal(launcherUrl.searchParams.get("creativeId"), "456");
    assert.equal(launcherUrl.searchParams.get("clickId"), "test_click");
    const bookingPageUrl = page.url();
    await launcher.click();
    await page.waitForTimeout(100);
    assert.deepEqual(pageErrors, []);

    const dialog = page.locator("[data-reservation-dialog] .reservation-dialog");
    assert.equal(await dialog.isVisible(), true);
    await page.waitForFunction(() => document.querySelector("link[data-reservation-modal-styles]")?.sheet?.cssRules.length);
    assert.equal(page.url(), bookingPageUrl, "booking preserves the current page and menu anchor");
    const bounds = await dialog.boundingBox();
    assert.ok(bounds);
    assert.ok(bounds.x >= 0 && bounds.y >= 0, "booking stays inside the viewport");
    assert.ok(bounds.x + bounds.width <= viewportWidth + 1, "booking does not overflow horizontally");
    assert.ok(bounds.y + bounds.height <= viewportHeight + 1, "booking does not extend below the screen");
    if (viewportWidth <= 600) {
      assert.equal(Math.round(bounds.width), viewportWidth);
      assert.equal(Math.round(bounds.height), viewportHeight, "mobile booking uses the available screen height");
    } else {
      assert.ok(bounds.width <= 640, `desktop dialog width was ${bounds.width}px`);
      assert.equal(bounds.x > 0, true);
    }
    const embeddedUrl = new URL(await page.locator("[data-reservation-dialog] iframe").getAttribute("src"));
    assert.equal(embeddedUrl.origin + embeddedUrl.pathname, `${bookingOrigin}/embed/book`);
    assert.equal(embeddedUrl.searchParams.get("lang"), "en");
    await dialog.locator('button[lang="zh-Hant"]').click();
    assert.equal(await dialog.locator('h2').textContent(), "網上訂位");
    assert.equal(await dialog.locator('iframe').getAttribute("src"), embeddedUrl.href, "no reload on switch");
    assert.equal(new URL(await dialog.locator('[data-reservation-direct]').getAttribute("href")).searchParams.get("lang"), "zh-Hant");
    await dialog.locator('button[lang="en"]').click();
    assert.equal(embeddedUrl.searchParams.get("content"), "ad-one");
    assert.equal(await page.locator("[data-reservation-dialog] iframe").getAttribute("sandbox"), "allow-forms allow-scripts allow-same-origin allow-popups");
    assert.equal(await page.locator("[data-reservation-problem] a[data-reservation-direct]").getAttribute("data-reservation-direct"), "");
    assert.equal(await page.locator("[data-reservation-problem] a[href='tel:+14034553188']").count(), 1, "the loading fallback keeps phone booking available");
    assert.equal(await page.evaluate(() => document.body.style.position), "fixed");
    assert.equal(await page.locator("main").evaluate(element => element.inert), true, "background content cannot receive focus while booking");

    const privacyOpened = page.context().waitForEvent("page", { timeout: 4000 });
    await page.frameLocator("[data-reservation-dialog] iframe").getByRole("link", { name: "Booking privacy" }).click();
    const privacyPage = await privacyOpened;
    await privacyPage.waitForLoadState("load");
    assert.equal(privacyPage.url(), `${bookingOrigin}/booking-privacy.html`);
    assert.equal(await privacyPage.getByRole("heading", { name: "Booking privacy" }).isVisible(), true);
    assert.equal(await privacyPage.evaluate(() => window.opener === null), true, "privacy cannot control the booking window");
    await privacyPage.close();
    assert.equal(await dialog.isVisible(), true, "reading privacy keeps the booking dialog open");

    await page.locator("[data-reservation-dialog-backdrop]").dispatchEvent("click");
    assert.equal(await dialog.isVisible(), true);

    await page.frameLocator("[data-reservation-dialog] iframe").locator("#dirty").click();
    await page.waitForTimeout(50);
    await page.locator("[data-reservation-close]").focus();
    await page.keyboard.press("Escape");
    assert.equal(await page.locator("[data-reservation-discard]").isVisible(), true);
    await page.locator("[data-reservation-discard] button").last().click();
    assert.equal(await dialog.isVisible(), false);
    assert.equal(await page.locator("main").evaluate(element => element.inert), false, "closing booking restores background interaction");
    assert.equal(await page.evaluate(() => document.activeElement?.matches("a[data-reservation-launcher]")), true);

    await launcher.click();
    await page.waitForFunction(() => document.querySelector("link[data-reservation-modal-styles]")?.sheet?.cssRules.length);
    await page.evaluate(() => {
      window.__untrustedBookingCompletion = false;
      addEventListener("hotpot:booking-completed", () => { window.__untrustedBookingCompletion = true; }, { once: true });
    });
    await page.evaluate(() => window.postMessage({ source: "hotpot-booking", type: "booking:completed", status: "pending" }, "*"));
    await page.waitForTimeout(50);
    assert.equal(await page.evaluate(() => window.__untrustedBookingCompletion), false);
    await page.evaluate(() => {
      window.__unexpectedBookingCompletion = false;
      addEventListener("hotpot:booking-completed", () => { window.__unexpectedBookingCompletion = true; });
    });
    await page.frameLocator("[data-reservation-dialog] iframe").locator("#bad-done").click();
    await page.waitForTimeout(50);
    assert.equal(await page.evaluate(() => window.__unexpectedBookingCompletion), false, "rejects trusted-frame messages with extra fields");
    const completion = page.evaluate(() => new Promise((resolve) => {
      addEventListener("hotpot:booking-completed", (event) => resolve(event.detail), { once: true });
    }));
    await page.frameLocator("[data-reservation-dialog] iframe").locator("#done").click();
    assert.deepEqual(await completion, { status: "confirmed", partySize: 4 });
    assert.equal(await page.evaluate(() => window.dataLayer.some((entry) => entry?.[1] === "online_booking_completed" && entry?.[2]?.booking_source === "google" && entry?.[2]?.booking_medium === "cpc" && entry?.[2]?.party_size === 4)), true);
    await page.frameLocator("[data-reservation-dialog] iframe").locator("#done").click();
    await page.waitForTimeout(50);
    assert.equal(await page.evaluate(() => window.dataLayer.filter(entry => entry?.[1] === "online_booking_completed").length), 1, "repeated iframe success must not duplicate conversions");
    assert.equal(await page.evaluate(() => Object.keys(Array.from(window.dataLayer).find((entry) => entry?.[1] === "online_booking_completed")?.[2] || {}).length <= 25), true, "booking events must fit GA4's 25-parameter limit");
    assert.equal(await page.evaluate(() => window.dataLayer.some((entry) => entry?.[1] === "reservation_completed" && entry?.[2]?.party_size === 4)), true);
    assert.equal(await page.evaluate(() => JSON.stringify(window.dataLayer).includes("email")), false);
    await page.frameLocator("[data-reservation-dialog] iframe").locator("#request-close").click();
    await page.waitForTimeout(50);
    assert.equal(await dialog.isVisible(), false);
    assert.equal(await page.locator("main").evaluate(element => element.inert), false, "closing booking restores background interaction");
  } finally {
    await page.close();
    await browser.close();
    await new Promise((resolve) => server.close(resolve));
  }
});
