// Calgary is UTC−06 for this campaign. A tab can stay open across midnight.
(() => {
  const start = Date.parse("2026-12-01T00:00:00-06:00");
  const end = Date.parse("2027-01-01T00:00:00-06:00");
  const main = document.querySelector("main");
  if (!main || Date.now() >= end || document.getElementById("december-feast")) return;
  const zh = document.documentElement.lang.startsWith("zh");
  const box = document.createElement("aside");
  box.id = "december-feast";
  box.setAttribute("aria-label", zh ? "十二月聖誕聚餐" : "December Christmas Special");
  const label = zh ? "聖誕聚餐 · 4 位成人起" : "Christmas Special · 4+ adults";
  const price = zh ? "每位成人 $36.99 另加稅" : "$36.99 per adult + tax";
  const meal = zh ? "自助火鍋含鍋底、19 款小吃任點，每位成人可選一杯指定飲料，不續杯。" :
    "All-you-can-eat hot pot with broth, unlimited orders from 19 snacks and one select drink per adult. No drink refills.";
  const terms = zh ? "12 月營業時段限定，僅限堂食 90 分鐘。兒童價不計入 4 位成人，不與其他優惠併用。先訂座，到店再選餐。" :
    "December during opening hours. Dine-in only, 90 minutes. Child-rate guests do not count toward the four adults. No other offers apply. Book a table and choose your meal at the restaurant.";
  box.innerHTML = `<details><summary><span>${label}</span><strong>${price}</strong><span class="feast-more">${zh ? "套餐內容" : "Details"}</span></summary>
    <div><p>${meal}</p><p>${terms}</p><a href="https://reservation.centrestjhotpot.ca/book" data-track-label="online_booking" aria-haspopup="dialog" data-reservation-launcher>${zh ? "查看可訂時段" : "Check available times"}</a></div></details>`;
  let timer;
  function refresh() {
    clearTimeout(timer);
    const now = Date.now();
    if (now >= end) {
      box.remove();
      window.removeEventListener("pageshow",refresh);
      document.removeEventListener("visibilitychange",refresh);
      return;
    }
    if (now >= start && !box.isConnected) main.prepend(box);
    timer = setTimeout(refresh, Math.min(2147483647,(now < start ? start : end) - now));
  }
  window.addEventListener("pageshow", refresh);
  document.addEventListener("visibilitychange", refresh);
  refresh();
})();
