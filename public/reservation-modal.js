const BOOKING_ORIGIN = "https://reservation.centrestjhotpot.ca";
const BOOKING_URL = `${BOOKING_ORIGIN}/book`;
const EMBED_URL = `${BOOKING_ORIGIN}/embed/book`;
// The booking privacy link opens a new tab; keep navigation and sandbox escape restricted.
const SANDBOX = "allow-forms allow-scripts allow-same-origin allow-popups";
let modal;
const ATTRIBUTION_KEYS = ["source", "medium", "campaignName", "campaignId", "content", "term", "adGroupId", "assetGroupId", "creativeId", "network", "device", "matchType", "clickIdType", "clickId", "landingPage", "referrerHost"];

export function bookingUrlWithAttribution(base, attribution = {}) {
  const url = new URL(base);
  for (const key of ATTRIBUTION_KEYS) {
    const value = attribution[key];
    if (typeof value === "string" && value) url.searchParams.set(key, value.slice(0, 200));
  }
  return url.href;
}

function loadStyles() {
  if (document.querySelector("link[data-reservation-modal-styles]")) return;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = "/reservation-modal.css?v=20261230-language";
  link.dataset.reservationModalStyles = "";
  document.head.append(link);
}

function isMinimalLifecycleMessage(data) {
  if (!data || typeof data !== "object" || data.source !== "hotpot-booking") return false;
  const requiredKeys = {
    "booking:ready": ["source", "type"],
    "booking:dirty": ["source", "type", "dirty"],
    "booking:completed": ["source", "type", "status"],
    "booking:request-close": ["source", "type"],
  }[data.type];
  if (!requiredKeys) return false;
  const allowedKeys = data.type === "booking:completed" ? [...requiredKeys, "partySize"] : requiredKeys;
  if (!requiredKeys.every((key) => Object.hasOwn(data, key)) || !Object.keys(data).every((key) => allowedKeys.includes(key))) return false;
  return (data.type !== "booking:dirty" || typeof data.dirty === "boolean")
    && (data.type !== "booking:completed" || (["confirmed", "pending"].includes(data.status)
      && (!Object.hasOwn(data, "partySize") || (Number.isInteger(data.partySize) && data.partySize >= 1 && data.partySize <= 40))));
}

function isTrustedMessage(event, frame) {
  const data = event.data;
  return event.origin === BOOKING_ORIGIN
    && event.source === frame.contentWindow
    && isMinimalLifecycleMessage(data);
}

function closeModal() {
  if (!modal) return;
  const current = modal;
  modal = null;
  window.clearTimeout(current.timeout);
  window.removeEventListener("message", current.onMessage);
  window.removeEventListener("keydown", current.onKeydown);
  for (const [element, inert] of current.background) element.inert = inert;
  document.body.style.cssText = current.bodyStyle;
  current.root.remove();
  window.scrollTo(0, current.scrollY);
  current.trigger.focus({ preventScroll: true });
}

function requestClose() {
  if (!modal) return;
  if (!modal.dirty) return closeModal();
  modal.frame.inert = true;
  modal.root.querySelector("[data-reservation-close]").inert = true;
  modal.root.querySelector(".reservation-languages").inert = true;
  modal.discard.hidden = false;
  modal.discard.querySelector("button").focus();
}

function loadFrame(current) {
  current.loading.hidden = false;
  current.problem.hidden = true;
  current.frame.removeAttribute("src");
  current.frame.src = current.embedUrl;
  window.clearTimeout(current.timeout);
  current.timeout = window.setTimeout(() => {
    if (modal !== current || current.ready) return;
    current.loading.hidden = true;
    current.problem.hidden = false;
    window.dispatchEvent(new Event("hotpot:booking_load_timeout"));
  }, 15_000);
}

export function openReservationModal({ trigger, language = "en", attribution = {} }) {
  if (modal) return modal.root;
  loadStyles();
  const initial = language === "zh-Hant" ? "zh-Hant" : "en";
  const scrollY = window.scrollY;
  const directUrl = bookingUrlWithAttribution(BOOKING_URL + "?lang=" + initial, attribution);
  const embedUrl = bookingUrlWithAttribution(EMBED_URL + "?lang=" + initial, attribution);
  const root = document.createElement("div");
  root.className = "reservation-dialog-root";
  root.dataset.reservationDialog = "";
  root.innerHTML = `
    <div class="reservation-dialog-backdrop" data-reservation-dialog-backdrop=""></div>
    <section class="reservation-dialog" role="dialog" aria-modal="true" aria-labelledby="reservation-dialog-title" tabindex="-1">
      <h2 id="reservation-dialog-title"></h2>
      <div class="reservation-languages" role="group">
        <button type="button" lang="en" aria-label="English">EN</button>
        <button type="button" lang="zh-Hant" aria-label="繁體中文">中文</button>
      </div>
      <button class="reservation-dialog-close" type="button" data-reservation-close="" aria-label="">×</button>
      <p class="reservation-dialog-loading" data-reservation-loading=""></p>
      <div class="reservation-dialog-problem" data-reservation-problem="" hidden>
        <p></p>
        <button type="button" data-reservation-retry=""></button>
        <a href="${directUrl}" data-reservation-direct></a>
        <a href="tel:+14034553188"></a>
      </div>
      <iframe title="" sandbox="${SANDBOX}"></iframe>
      <div class="reservation-dialog-discard" data-reservation-discard="" role="alertdialog" aria-modal="true" aria-labelledby="reservation-discard-title" hidden>
        <p id="reservation-discard-title"></p>
        <button type="button"></button>
        <button type="button"></button>
      </div>
    </section>`;
  document.body.append(root);

  const frame = root.querySelector("iframe");
  const current = {
    background: [...document.body.children].filter(element => element !== root).map(element => [element, element.inert]),
    root,
    frame,
    trigger,
    scrollY,
    bodyStyle: document.body.style.cssText,
    loading: root.querySelector("[data-reservation-loading]"),
    problem: root.querySelector("[data-reservation-problem]"),
    discard: root.querySelector("[data-reservation-discard]"),
    dirty: false,
    ready: false,
    started: false,
    timeout: 0,
    embedUrl,
  };
  modal = current;
  for (const [element] of current.background) element.inert = true;
  document.body.style.position = "fixed";
  document.body.style.top = `-${scrollY}px`;
  document.body.style.width = "100%";
  document.body.style.overflow = "hidden";

  // The iframe owns the fields. Never reload it to change language.
  const languages = root.querySelector(".reservation-languages");
  const direct = current.problem.querySelector("[data-reservation-direct]");
  function setLanguage(lang) {
    const zh = lang === "zh-Hant";
    current.language = lang;
    root.lang = lang;
    languages.setAttribute("aria-label", zh ? "語言" : "Language");
    for (const button of languages.children) button.setAttribute("aria-pressed", String(button.lang === lang));
    root.querySelector("h2").textContent = zh ? "網上訂位" : "Reserve a table";
    root.querySelector("[data-reservation-close]").setAttribute("aria-label", zh ? "關閉訂位視窗" : "Close booking dialog");
    frame.title = zh ? "網上訂位" : "Online booking";
    current.loading.textContent = zh ? "正在載入訂位系統…" : "Loading booking…";
    current.problem.querySelector("p").textContent = zh ? "訂位系統載入時間較長。" : "Booking is taking longer than expected.";
    current.problem.querySelector("button").textContent = zh ? "再試一次" : "Try again";
    current.problem.querySelector("a[href^='tel:']").textContent = zh ? "致電 (403) 455-3188" : "Call (403) 455-3188";
    direct.textContent = zh ? "直接開啟訂位頁" : "Open booking page";
    current.discard.querySelector("p").textContent = zh ? "要放棄尚未完成的訂位嗎？" : "Discard your unfinished booking?";
    current.discard.querySelector("button").textContent = zh ? "繼續訂位" : "Continue booking";
    current.discard.querySelector("button:last-child").textContent = zh ? "放棄填寫" : "Discard form";
    const fallback = new URL(directUrl);
    fallback.searchParams.set("lang", lang);
    direct.href = fallback.href;
    if (current.ready) frame.contentWindow.postMessage({type: "booking:language", lang}, BOOKING_ORIGIN);
  }
  for (const button of languages.children) button.onclick = () => setLanguage(button.lang);
  setLanguage(initial);
  current.onMessage = (event) => {
    if (!isTrustedMessage(event, frame)) return;
    const data = event.data;
    if (data.type === "booking:ready") {
      if (current.ready) return;
      current.ready = true;
      current.problem.hidden = true;
      setLanguage(current.language);
      current.loading.hidden = true;
      window.clearTimeout(current.timeout);
      window.dispatchEvent(new Event("hotpot:booking_form_ready"));
    } else if (data.type === "booking:dirty" && typeof data.dirty === "boolean") {
      current.dirty = data.dirty;
      if (data.dirty && !current.started && !current.completed) {
        current.started = true;
        window.dispatchEvent(new Event("hotpot:booking_form_started"));
      }
    } else if (data.type === "booking:completed" && (data.status === "confirmed" || data.status === "pending")) {
      current.dirty = false;
      // One result per opened form, even if the iframe repeats its success message.
      if (current.completed) return;
      current.completed = true;
      window.dispatchEvent(new CustomEvent("hotpot:booking-completed", { detail: { status: data.status, partySize: data.partySize } }));
    } else if (data.type === "booking:request-close") {
      requestClose();
    }
  };
  current.onKeydown = (event) => {
    if (event.key === "Escape") requestClose();
    if (event.key === "Tab" && !current.discard.hidden) {
      const buttons = current.discard.querySelectorAll("button");
      const target = event.shiftKey ? buttons[0] : buttons[1];
      if (document.activeElement === target) {
        event.preventDefault();
        buttons[event.shiftKey ? 1 : 0].focus();
      }
    }
  };
  window.addEventListener("message", current.onMessage);
  window.addEventListener("keydown", current.onKeydown);
  root.querySelector("[data-reservation-close]").addEventListener("click", requestClose);
  root.querySelector("[data-reservation-retry]").addEventListener("click", () => loadFrame(current));
  current.discard.querySelector("button").addEventListener("click", () => { current.discard.hidden = true; languages.inert = false; current.frame.inert = false; current.root.querySelector("[data-reservation-close]").inert = false; current.frame.focus(); });
  current.discard.querySelectorAll("button")[1].addEventListener("click", closeModal);
  root.querySelector(".reservation-dialog").focus({ preventScroll: true });
  loadFrame(current);
  return root;
}
