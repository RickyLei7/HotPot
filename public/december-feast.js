// Calgary is UTC−06 for this campaign. A tab can stay open across midnight.
(() => {
  const start = Date.parse("2026-12-01T00:00:00-06:00");
  const offerEnd = Date.parse("2027-01-01T00:00:00-06:00");
  const hoursEnd = Date.parse("2027-01-02T00:00:00-06:00");
  const main = document.querySelector("main");
  if (!main || Date.now() >= hoursEnd || document.getElementById("december-feast")) return;
  const zh = document.documentElement.lang.startsWith("zh");
  const box = document.createElement("aside");
  box.id = "december-feast";
  const hours = zh ? "聖誕及元旦營業時間" : "Christmas & New Year’s Hours";
  box.setAttribute("aria-label", zh ? "節日資訊" : "Holiday information");
  const label = zh ? "聖誕聚餐 · 4 位成人起" : "Christmas Special";
  const price = zh ? "每位成人 $36.99" : "$36.99 each · 4+ adults";
  const meal = zh ? "自助火鍋含鍋底、19 款小吃任點，每位成人可選一杯指定飲料，不續杯。" :
    "All-you-can-eat hot pot with broth, unlimited orders from 19 snacks and one select drink per adult. No drink refills.";
  const terms = zh ? "12 月營業時段限定，僅限堂食 90 分鐘。兒童價不計入 4 位成人，不與其他優惠併用。先訂座，到店再選餐。" :
    "December during opening hours. Dine-in only, 90 minutes. Child-rate guests do not count toward the four adults. No other offers apply. Book a table and choose your meal at the restaurant.";
  box.innerHTML = `
    <div class="feast-bar">
      <button type="button" aria-expanded="false" aria-controls="feast-details">
        <span>${label}</span><strong>${price}</strong><span class="feast-more">${zh ? "套餐內容" : "Details"}</span>
      </button>
      <button type="button" aria-expanded="false" aria-controls="holiday-hours">
        <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.9">
          <rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4M17 3v4M3 10h18M8 14h2m4 0h2m-8 3h2"/>
        </svg>
        <span class="hours-full">${hours}</span>
        <span class="hours-short">${zh ? "假日營業時間" : "Holiday Hours"}</span>
      </button>
    </div>
    <div id="feast-details" hidden>
      <p>${meal}</p><p>${terms}</p>
      <a href="https://reservation.centrestjhotpot.ca/book" data-track-label="online_booking" aria-haspopup="dialog" data-reservation-launcher>${zh ? "查看可訂時段" : "Check available times"}</a>
    </div>
    <div id="holiday-hours" hidden>
      <dl>
        <div><dt>${zh ? "12 月 24、25 日" : "Dec 24–25"}</dt><dd>${zh ? "17:00–22:30" : "5–10:30 PM"}</dd></div>
        <div><dt>${zh ? "12 月 26 日" : "Dec 26"}</dt><dd>${zh ? "12:00–22:30" : "Noon–10:30 PM"}</dd></div>
        <div><dt>${zh ? "12 月 31 日、1 月 1 日" : "Dec 31 & Jan 1"}</dt><dd>${zh ? "17:00–22:30" : "5–10:30 PM"}</dd></div>
      </dl>
    </div>`;
  const buttons = box.querySelectorAll("button");
  for (const button of buttons) {
    button.addEventListener("click", () => {
      for (const toggle of buttons) {
        const panel = box.querySelector("#" + toggle.getAttribute("aria-controls"));
        const show = toggle === button && panel.hidden;
        toggle.setAttribute("aria-expanded", String(show));
        panel.hidden = !show;
      }
    });
  }
  let timer;
  function refresh() {
    clearTimeout(timer);
    const now = Date.now();
    if (now >= hoursEnd) {
      box.remove();
      window.removeEventListener("pageshow", refresh);
      document.removeEventListener("visibilitychange", refresh);
      return;
    }
    if (now >= offerEnd && !box.classList.contains("new-year")) {
      box.classList.add("new-year");
      box.textContent = zh ? "元旦營業時間 · 17:00–22:30" : "New Year’s Day · 5–10:30 PM";
    }
    if (now >= start && !box.isConnected) main.prepend(box);
    const next = now < start ? start : now < offerEnd ? offerEnd : hoursEnd;
    timer = setTimeout(refresh, Math.min(2147483647, next - now));
  }
  window.addEventListener("pageshow", refresh);
  document.addEventListener("visibilitychange", refresh);
  refresh();
})();
