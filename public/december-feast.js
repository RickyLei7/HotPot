// Calgary is UTC−06 during these holidays. A tab can stay open across midnight.
(() => {
  const start = Date.parse("2026-12-01T00:00:00-06:00");
  const newYear = Date.parse("2027-01-01T00:00:00-06:00");
  const hoursEnd = Date.parse("2027-01-02T00:00:00-06:00");
  const main = document.querySelector("main");
  if (!main || Date.now() >= hoursEnd || document.getElementById("december-feast")) return;
  const zh = document.documentElement.lang.startsWith("zh");
  const box = document.createElement("aside");
  box.id = "december-feast";
  const hours = zh ? "節日營業時間" : "Holiday Hours";
  box.setAttribute("aria-label", hours);
  box.innerHTML = `
    <button type="button" aria-expanded="false" aria-controls="holiday-hours">
      <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.9">
        <rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4M17 3v4M3 10h18M8 14h2m4 0h2m-8 3h2"/>
      </svg>
      ${hours}
    </button>
    <div id="holiday-hours" hidden>
      <dl>
        <div><dt>${zh ? "12 月 24、25 日" : "Dec 24–25"}</dt><dd>${zh ? "17:00–22:30" : "5–10:30 PM"}</dd></div>
        <div><dt>${zh ? "12 月 26 日" : "Dec 26"}</dt><dd>${zh ? "12:00–22:30" : "Noon–10:30 PM"}</dd></div>
        <div><dt>${zh ? "12 月 31 日、1 月 1 日" : "Dec 31 & Jan 1"}</dt><dd>${zh ? "17:00–22:30" : "5–10:30 PM"}</dd></div>
      </dl>
    </div>`;
  const button = box.querySelector("button");
  const panel = box.querySelector("#holiday-hours");
  button.addEventListener("click", () => {
    panel.hidden = !panel.hidden;
    button.setAttribute("aria-expanded", String(!panel.hidden));
  });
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
    if (now >= newYear && !box.classList.contains("new-year")) {
      box.classList.add("new-year");
      box.textContent = zh ? "元旦營業時間 · 17:00–22:30" : "New Year’s Day · 5–10:30 PM";
    }
    if (now >= start && !box.isConnected) main.prepend(box);
    const next = now < start ? start : now < newYear ? newYear : hoursEnd;
    timer = setTimeout(refresh, Math.min(2147483647, next - now));
  }
  window.addEventListener("pageshow", refresh);
  document.addEventListener("visibilitychange", refresh);
  refresh();
})();
