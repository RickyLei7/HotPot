(function () {
  var measurementId = "G-JN2E0S7E36";
  var googleAdsId = "AW-18149812430";
  var metaPixelId = "1108307461722381";
  var attributionStorageKey = "hotpot_campaign_attribution_v3";
  var legacyAttributionStorageKey = "hotpot_campaign_attribution_v2";
  var landingStorageKey = "hotpot_session_landing_v1";
  var trafficStorageKey = "hotpot_session_source_v1";
  var attributionLifetimeMs = 30 * 24 * 60 * 60 * 1000;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () {
    window.dataLayer.push(arguments);
  };

  window.fbq = window.fbq || function () {
    window.fbq.callMethod
      ? window.fbq.callMethod.apply(window.fbq, arguments)
      : window.fbq.queue.push(arguments);
  };
  if (!window._fbq) window._fbq = window.fbq;
  window.fbq.push = window.fbq;
  window.fbq.loaded = true;
  window.fbq.version = "2.0";
  window.fbq.queue = window.fbq.queue || [];

  function cleanValue(value, limit) {
    return String(value || "")
      .replace(/[^\p{L}\p{N} _.-]/gu, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, limit || 100);
  }

  function numericValue(value) {
    return String(value || "").replace(/\D/g, "").slice(0, 24);
  }

  function readSession(key) {
    try {
      return window.sessionStorage.getItem(key) || "";
    } catch (_error) {
      return "";
    }
  }

  function writeSession(key, value) {
    try {
      window.sessionStorage.setItem(key, value);
    } catch (_error) {
      // Tracking must never block the page when storage is unavailable.
    }
  }

  function readLocal(key) {
    try {
      return window.localStorage.getItem(key) || "";
    } catch (_error) {
      return "";
    }
  }

  function writeLocal(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_error) {
      // Tracking must never block the page when storage is unavailable.
    }
  }

  function removeLocal(key) {
    try {
      window.localStorage.removeItem(key);
    } catch (_error) {
      // Tracking must never block the page when storage is unavailable.
    }
  }

  function pageLanguage() {
    return document.documentElement.lang === "zh-Hant" ? "zh-Hant" : "en";
  }

  function pageType() {
    var path = window.location.pathname.replace(/\/zh-hant(?=\/|$)/, "") || "/";
    if (path === "/") return "home";
    if (path.indexOf("/google-ads-") === 0) return "ads_landing";
    if (path.indexOf("/ayce-hot-pot-calgary") === 0) return "ayce";
    if (path.indexOf("/menu") === 0) return "menu";
    if (path.indexOf("/contact") === 0) return "contact";
    if (path.indexOf("/restaurant-info") === 0) return "restaurant_info";
    if (path.indexOf("/calgary-taiwanese-hot-pot") === 0) return "taiwanese_hot_pot";
    if (path.indexOf("/calgary-hot-pot-guide") === 0) return "calgary_guide";
    if (path.indexOf("/first-time-hot-pot-calgary") === 0) return "first_time_guide";
    if (path.indexOf("/faq") === 0) return "faq";
    if (path.indexOf("/about") === 0) return "about";
    return "content";
  }

  function referrerHost() {
    if (!document.referrer) return "";
    try {
      return new URL(document.referrer).hostname.replace(/^www\./, "").slice(0, 100);
    } catch (_error) {
      return "";
    }
  }

  function clickIdType(params) {
    if (params.get("gclid")) return "gclid";
    if (params.get("gbraid")) return "gbraid";
    if (params.get("wbraid")) return "wbraid";
    return "";
  }

  function campaignFromUrl(params) {
    var source = cleanValue(params.get("utm_source"), 50).toLowerCase();
    if (source === "google_ads") source = "google";
    if (source === "ig") source = "instagram";
    if (source === "fb") source = "facebook";
    if (source === "applemaps" || source === "apple-maps") source = "apple_maps";
    if (source === "openai" || source === "chatgpt.com") source = "chatgpt";
    var googleClickType = clickIdType(params);
    var metaClickId = cleanValue(params.get("fbclid"), 200);
    if (!source && googleClickType) source = "google";
    if (!source && metaClickId) source = "facebook";
    var medium = cleanValue(params.get("utm_medium"), 50).toLowerCase();
    if (!medium && googleClickType) medium = "cpc";
    if (!medium && metaClickId) medium = "social";
    var result = {
      campaign_source: source,
      campaign_medium: medium,
      campaign_name: cleanValue(params.get("utm_campaign"), 100),
      campaign_id: cleanValue(params.get("utm_id"), 100),
      campaign_content: cleanValue(params.get("utm_content"), 100),
      campaign_term: cleanValue(params.get("utm_term"), 100),
      ads_campaign_id: numericValue(params.get("campaign_id") || params.get("campaignid") || params.get("utm_id")),
      ads_ad_group_id: numericValue(params.get("ad_group_id") || params.get("adgroupid")),
      ads_asset_group_id: numericValue(params.get("asset_group_id") || params.get("assetgroupid")),
      ads_creative_id: numericValue(params.get("creative")),
      ads_network: cleanValue(params.get("network"), 20).toLowerCase(),
      ads_device: cleanValue(params.get("device"), 20).toLowerCase(),
      ads_match_type: cleanValue(params.get("matchtype"), 20).toLowerCase(),
      ads_click_id_type: googleClickType,
      ads_click_id: cleanValue(params.get("gclid") || params.get("gbraid") || params.get("wbraid"), 200),
      meta_click_id: metaClickId,
    };
    return result;
  }

  function hasCampaignData(data) {
    return Boolean(data.campaign_source || data.campaign_medium || data.campaign_name || data.campaign_id || data.ads_click_id_type || data.meta_click_id);
  }

  function isGooglePaid(data) {
    var paidMedium = data.campaign_medium === "cpc" || data.campaign_medium === "ppc" || data.campaign_medium === "paid";
    return Boolean(data.ads_click_id_type || (data.campaign_source === "google" && paidMedium));
  }

  function trafficSourceAttribution() {
    var host = referrerHost();
    if (!host || host === window.location.hostname.replace(/^www\./, "") || host === "reservation.centrestjhotpot.ca") {
      return { campaign_source: "direct", campaign_medium: "none" };
    }
    if (/(^|\.)google\.(com|ca|co\.uk|com\.au|co\.jp|de|fr|com\.tw|com\.hk)$/.test(host)) return { campaign_source: "google", campaign_medium: "organic" };
    if (/(^|\.)bing\.com$/.test(host)) return { campaign_source: "bing", campaign_medium: "organic" };
    if (/(^|\.)(facebook|instagram)\.com$/.test(host)) {
      return { campaign_source: host.indexOf("instagram") !== -1 ? "instagram" : "facebook", campaign_medium: "social" };
    }
    if (/(^|\.)maps\.apple\.com$/.test(host)) return { campaign_source: "apple_maps", campaign_medium: "referral" };
    if (/(^|\.)(chatgpt\.com|chat\.openai\.com)$/.test(host)) return { campaign_source: "chatgpt", campaign_medium: "referral" };
    if (/(^|\.)nextdoor\.(com|ca)$/.test(host)) return { campaign_source: "nextdoor", campaign_medium: "referral" };
    return { campaign_source: host, campaign_medium: "referral" };
  }

  function attributionRecord(data, landingPage, referringHost) {
    return {
      capturedAt: Date.now(),
      landingPage: landingPage || window.location.pathname,
      referrerHost: referringHost || "",
      data: data,
    };
  }

  function storedAttributionRecord() {
    var raw = readLocal(attributionStorageKey) || readSession(attributionStorageKey);
    try {
      var record = raw ? JSON.parse(raw) : null;
      if (record && Number.isFinite(record.capturedAt) && Date.now() - record.capturedAt <= attributionLifetimeMs && hasCampaignData(record.data || {})) {
        return record;
      }
    } catch (_error) {
      // Invalid or obsolete records are discarded below.
    }
    removeLocal(attributionStorageKey);
    var legacyRaw = readSession(legacyAttributionStorageKey);
    if (!legacyRaw) return null;
    try {
      var legacyData = JSON.parse(legacyRaw);
      if (!hasCampaignData(legacyData)) return null;
      var migrated = attributionRecord(legacyData, readSession(landingStorageKey), referrerHost());
      writeLocal(attributionStorageKey, JSON.stringify(migrated));
      return migrated;
    } catch (_error) {
      return null;
    }
  }

  var campaignParams = new URLSearchParams(window.location.search);
  var directAttribution = campaignFromUrl(campaignParams);
  var storedRecord = storedAttributionRecord();
  var directRecord = hasCampaignData(directAttribution)
    ? attributionRecord(directAttribution, window.location.pathname, referrerHost())
    : null;
  var traffic = trafficSourceAttribution();
  var sessionRecord = null;
  try {
    var cachedTraffic = JSON.parse(readSession(trafficStorageKey) || "null");
    if (cachedTraffic && Number.isFinite(cachedTraffic.capturedAt)
      && Date.now() - cachedTraffic.capturedAt <= 30 * 60 * 1000
      && hasCampaignData(cachedTraffic.data || {})) sessionRecord = cachedTraffic;
  } catch (_error) {
    // A malformed cache must not prevent booking.
  }
  var incomingRecord = traffic.campaign_source !== "direct"
    ? attributionRecord(traffic, window.location.pathname, referrerHost()) : null;
  // Latest explicit campaign or fresh external referral supersedes an older campaign.
  var activeRecord = directRecord || incomingRecord || storedRecord || sessionRecord;
  var attribution = activeRecord ? activeRecord.data : traffic;
  var freshRecord = directRecord || incomingRecord;
  if (freshRecord) {
    writeLocal(attributionStorageKey, JSON.stringify(freshRecord));
    writeSession(attributionStorageKey, JSON.stringify(freshRecord));
  }
  var trafficRecord = incomingRecord || sessionRecord || attributionRecord(traffic, window.location.pathname, referrerHost());
  writeSession(trafficStorageKey, JSON.stringify(Object.assign({}, trafficRecord, { capturedAt: Date.now() })));

  var sessionLandingPage = readSession(landingStorageKey);
  if (!sessionLandingPage) {
    sessionLandingPage = window.location.pathname;
    writeSession(landingStorageKey, sessionLandingPage);
  }

  function attributionParams() {
    var params = {};
    [
      ["campaign_source", "booking_source"],
      ["campaign_medium", "booking_medium"],
      ["campaign_name", "booking_campaign_name"],
      ["campaign_id", "booking_campaign_id"],
      ["campaign_content", "booking_campaign_content"],
      "ads_campaign_id",
      "ads_ad_group_id",
      "ads_asset_group_id",
      "ads_network",
      "ads_device",
      "ads_match_type",
      "ads_click_id_type",
    ].forEach(function (field) {
      var key = Array.isArray(field) ? field[0] : field;
      var name = Array.isArray(field) ? field[1] : field;
      if (attribution[key]) params[name] = attribution[key];
    });
    return params;
  }

  function bookingAttribution() {
    return {
      source: attribution.campaign_source || (attribution.meta_click_id ? "facebook" : ""),
      medium: attribution.campaign_medium || (attribution.meta_click_id ? "social" : ""),
      campaignName: attribution.campaign_name || "",
      campaignId: attribution.campaign_id || attribution.ads_campaign_id || "",
      content: attribution.campaign_content || "",
      term: attribution.campaign_term || "",
      adGroupId: attribution.ads_ad_group_id || "",
      assetGroupId: attribution.ads_asset_group_id || "",
      creativeId: attribution.ads_creative_id || "",
      network: attribution.ads_network || "",
      device: attribution.ads_device || "",
      matchType: attribution.ads_match_type || "",
      clickIdType: attribution.ads_click_id_type || (attribution.meta_click_id ? "fbclid" : ""),
      clickId: attribution.ads_click_id || attribution.meta_click_id || "",
      landingPage: activeRecord ? activeRecord.landingPage : sessionLandingPage || "",
      referrerHost: activeRecord ? activeRecord.referrerHost : referrerHost(),
    };
  }

  function baseParams() {
    return Object.assign({
      page_path: window.location.pathname,
      page_type: pageType(),
      site_language: pageLanguage(),
      page_language: document.documentElement.lang || "en-CA",
      session_landing_page: sessionLandingPage,
    }, attributionParams());
  }

  function loadGoogleTag() {
    if (window.__hotpotGoogleTagLoading) return;

    // Cloudflare can insert this same tag before the site's script runs.
    var gatewayTag = document.querySelector('script[src="/t662/"]');
    if (gatewayTag && document.readyState !== "complete") {
      window.addEventListener("load", loadGoogleTag, { once: true });
      return;
    }
    window.__hotpotGoogleTagLoading = true;

    if (gatewayTag && window.google_tag_manager && window.google_tag_manager[measurementId]) {
      return;
    }
    if (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") {
      return;
    }

    var script = document.createElement("script");
    script.async = true;
    script.src = "/t662/";
    document.head.appendChild(script);
  }

  function configureMetaPixel() {
    if (window.__hotpotMetaPixelConfigured) return;
    window.__hotpotMetaPixelConfigured = true;

    window.fbq("init", metaPixelId);
    window.fbq("track", "PageView");
  }

  function loadMetaPixel() {
    if (window.__hotpotMetaPixelLoading) return;
    window.__hotpotMetaPixelLoading = true;

    if (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") {
      return;
    }

    var script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
  }

  function scheduleMarketingTags() {
    var loadTags = function () {
      loadGoogleTag();
      loadMetaPixel();
    };
    var loadFromIntent = function () {
      loadTags();
      window.removeEventListener("pointerdown", loadFromIntent);
      window.removeEventListener("keydown", loadFromIntent);
      window.removeEventListener("scroll", loadFromIntent);
    };

    window.addEventListener("pointerdown", loadFromIntent, { passive: true, once: true });
    window.addEventListener("keydown", loadFromIntent, { once: true });
    window.addEventListener("scroll", loadFromIntent, { passive: true, once: true });

    var loadWhenPageSettles = function () {
      window.setTimeout(function () {
        if ("requestIdleCallback" in window) window.requestIdleCallback(loadTags, { timeout: 1500 });
        else loadTags();
      }, 5000);
    };

    if (document.readyState === "complete") {
      loadWhenPageSettles();
    } else {
      window.addEventListener("load", loadWhenPageSettles, { once: true });
    }
  }

  if (!window.__hotpotGaConfigured) {
    var sharedConfig = baseParams();
    window.gtag("js", new Date());
    window.gtag("set", sharedConfig);
    window.gtag("config", measurementId, sharedConfig);
    window.gtag("config", googleAdsId, sharedConfig);
    window.__hotpotGaConfigured = true;
  }
  window.__hotpotAnalyticsReady = true;
  configureMetaPixel();
  scheduleMarketingTags();

  if (hasCampaignData(directAttribution) && !window.__hotpotCampaignLandingSent) {
    window.gtag("event", "campaign_landing", Object.assign(baseParams(), {
      landing_page: window.location.pathname,
      referrer_host: referrerHost(),
      booking_campaign_term: directAttribution.campaign_term,
      ads_creative_id: directAttribution.ads_creative_id,
      attribution_version: "v3",
    }));
    window.__hotpotCampaignLandingSent = true;
  }
  if (isGooglePaid(directAttribution) && !window.__hotpotGoogleAdsLandingSent) {
    window.gtag("event", "google_ads_landing", Object.assign(baseParams(), {
      landing_page: window.location.pathname,
      referrer_host: referrerHost(),
      campaign_term: directAttribution.campaign_term,
      ads_creative_id: directAttribution.ads_creative_id,
      ads_click_id_present: Boolean(directAttribution.ads_click_id_type),
      attribution_version: "v3",
    }));
    window.__hotpotGoogleAdsLandingSent = true;
  }

  function getText(link) {
    return (link.textContent || "").replace(/\s+/g, " ").trim();
  }

  function getLocation(link) {
    if (link.classList && link.classList.contains("reserve-sticky")) return "sticky_reserve";
    if (link.classList && link.classList.contains("poster-book")) return "menu_preview";
    var section = link.closest && link.closest("section");
    if (section) return cleanValue(section.id || section.className.split(/\s+/)[0] || "section", 60);
    var nav = link.closest && link.closest("nav");
    if (nav) return "navigation";
    var footer = link.closest && link.closest("footer");
    if (footer) return "footer";
    return "page";
  }

  function safeDestination(link) {
    var href = link.getAttribute("href") || "";
    if (href.indexOf("tel:") === 0) return "phone";
    if (href.indexOf("mailto:") === 0) return "email";
    try {
      var url = new URL(link.href, window.location.href);
      if (url.origin === window.location.origin) return (url.pathname || "/") + (url.hash || "");
      return url.hostname.replace(/^www\./, "").slice(0, 100);
    } catch (_error) {
      return "unknown";
    }
  }

  function isGoogleReviewLink(link) {
    try {
      var url = new URL(link.getAttribute("href") || "", window.location.href);
      if (url.hostname === "g.page" && /\/review\/?$/.test(url.pathname)) return true;
      return (url.hostname === "google.com" || url.hostname === "www.google.com") &&
        url.pathname.indexOf("/maps") === 0 && /review|評論|评论/.test(getText(link).toLowerCase());
    } catch (_error) {
      return false;
    }
  }

  function ctaName(link) {
    var href = link.getAttribute("href") || "";
    var text = getText(link).toLowerCase();
    if (href.indexOf("tel:") === 0) return /reserve|reservation|book|订位|預訂|預約|预约/.test(text) ? "reserve_by_phone" : "call_restaurant";
    if (href.indexOf("mailto:") === 0) return "email_restaurant";
    if (isGoogleReviewLink(link)) return "google_review";
    if (href.indexOf("google.com/maps") !== -1) return "google_maps_directions";
    return cleanValue(link.getAttribute("data-track-label") || getText(link), 80).toLowerCase();
  }

  function offerType(link) {
    var haystack = ((link.getAttribute("href") || "") + " " + getText(link) + " " + getLocation(link)).toLowerCase();
    if (/ayce|all.you.can.eat|火鍋自助|火锅自助/.test(haystack)) return "ayce";
    if (/personal|19\.99|個人火鍋|个人火锅/.test(haystack)) return "personal_hot_pot";
    if (/beef.noodle|牛肉麵|牛肉面/.test(haystack)) return "beef_noodle";
    if (/light.meal|飯|饭|rice|noodle/.test(haystack)) return "light_meals";
    if (/drink|tea|奶茶|飲料|饮料/.test(haystack)) return "drinks";
    return "";
  }

  function sendEvent(name, link, params) {
    var eventParams = Object.assign(baseParams(), {
      cta_name: ctaName(link),
      link_destination: safeDestination(link),
      cta_location: getLocation(link),
    }, params || {});
    if (name === "online_booking_submitted" || name === "online_booking_completed" || name === "reservation_completed" || name === "generate_lead") {
      delete eventParams.ads_network;
      delete eventParams.ads_device;
      delete eventParams.ads_match_type;
    }
    window.gtag("event", name, eventParams);

    if (window.__hotpotMetaStandaloneEvents) return;

    if (name === "phone_click") {
      window.fbq("track", "Contact", {
        content_name: "Phone Reservation",
        content_category: "contact",
      });
    } else if (name === "directions_click") {
      window.fbq("track", "FindLocation", {
        content_name: "Centre Street Japanese HotPot",
        content_category: "restaurant_location",
      });
    } else if (
      name === "menu_click" ||
      name === "menu_pdf_open" ||
      name === "menu_download" ||
      name === "menu_image_open"
    ) {
      window.fbq("track", "ViewContent", {
        content_name: "Restaurant Menu",
        content_category: "menu",
        content_ids: ["restaurant_menu"],
        content_type: "product",
      });
    }
  }

  var reservationModalPromise;
  var lastBookingLink = null;
  var bookingUrl = "https://reservation.centrestjhotpot.ca/book";

  function attributedBookingUrl() {
    var url = new URL(bookingUrl);
    url.searchParams.set("lang", pageLanguage());
    var details = bookingAttribution();
    Object.keys(details).forEach(function (key) {
      if (details[key]) url.searchParams.set(key, details[key]);
    });
    return url.href;
  }

  function isBookingLink(link) {
    if (!link || link.hasAttribute("data-reservation-direct")) return false;
    try {
      var url = new URL(link.href, window.location.href);
      return url.origin === "https://reservation.centrestjhotpot.ca" && url.pathname.replace(/\/$/, "") === "/book";
    } catch (_error) {
      return false;
    }
  }

  function openReservationDialog(event, link) {
    event.preventDefault();
    lastBookingLink = link;
    var returnTrigger = link.closest("[data-dining-helper]") ? document.querySelector("[data-chat-launcher]") || link : link;
    document.dispatchEvent(new Event("hotpot:booking-opening"));
    if (!reservationModalPromise) reservationModalPromise = import("/reservation-modal.js?v=20261230-language");
    reservationModalPromise.then(function (module) {
      module.openReservationModal({ trigger: returnTrigger, language: pageLanguage(), attribution: bookingAttribution() });
    }).catch(function () {
      window.location.assign(attributedBookingUrl());
    });
  }

  function prepareBookingLink(link) {
    link.href = attributedBookingUrl();
    link.setAttribute("data-track-label", "online_booking");
    link.setAttribute("aria-haspopup", "dialog");
    link.setAttribute("data-reservation-launcher", "");
  }

  document.querySelectorAll("a[href]").forEach(function (link) {
    if (isBookingLink(link)) prepareBookingLink(link);
  });

  // Diagnostics go only to GA4. They never count as leads or reservations.
  ["booking_form_ready", "booking_form_started", "booking_load_timeout"].forEach(function (name) {
    window.addEventListener("hotpot:" + name, function () {
      if (lastBookingLink) sendEvent(name, lastBookingLink, { send_to: measurementId });
    });
  });

  window.addEventListener("hotpot:booking-completed", function (event) {
    var status = event.detail && event.detail.status === "confirmed" ? "confirmed" : "pending";
    var partySize = Number(event.detail && event.detail.partySize);
    var validPartySize = Number.isInteger(partySize) && partySize >= 1 && partySize <= 40 ? partySize : 0;
    var link = lastBookingLink || document.querySelector("a[data-reservation-launcher]");
    if (!link) return;
    sendEvent("online_booking_submitted", link, {
      method: "website",
      cta_intent: "reservation",
      booking_status: status,
      booking_count: 1,
      party_size: validPartySize,
    });
    sendEvent("generate_lead", link, { method: "website", lead_type: "online_booking", booking_status: status, party_size: validPartySize });
    if (status === "confirmed") {
      sendEvent("online_booking_completed", link, { method: "website", cta_intent: "reservation", booking_status: status, booking_count: 1, party_size: validPartySize });
      sendEvent("reservation_completed", link, { booking_status: status, booking_count: 1, party_size: validPartySize });
      window.fbq("track", "Schedule", { content_name: "Online reservation", status: status, party_size: validPartySize });
    } else {
      window.fbq("trackCustom", "ReservationRequest", { status: status, party_size: validPartySize });
    }
  });

  function sendAdsCallConversion(event, link) {
    var navigated = false;
    var followLink = function () {
      if (navigated) return;
      navigated = true;
      window.location.href = link.href;
    };

    event.preventDefault();
    window.gtag("event", "conversion", {
      send_to: "AW-18149812430/gbFACOTUn9QcEM7RwM5D",
      value: 1.0,
      currency: "CAD",
      event_callback: followLink,
      event_timeout: 800,
    });
    window.setTimeout(followLink, 850);
  }

  function isMenuPdf(href) {
    return href.indexOf("centre-street-japanese-hotpot-menu.pdf") !== -1 || /\.pdf($|\?)/.test(href);
  }

  function socialPlatform(href) {
    if (href.indexOf("instagram.com") !== -1) return "instagram";
    if (href.indexOf("facebook.com") !== -1) return "facebook";
    if (href.indexOf("threads.com") !== -1) return "threads";
    if (href.indexOf("tiktok.com") !== -1) return "tiktok";
    if (href.indexOf("xiaohongshu.com") !== -1) return "xiaohongshu";
    return "";
  }

  function setupNavigationOffset() {
    var navigation = document.querySelector(".site-nav");
    if (!navigation) return;
    var update = function () {
      var current = document.querySelector(".site-nav");
      if (!current) return;
      var sticky = window.getComputedStyle(current).position === "sticky";
      var offset = sticky ? Math.ceil(current.getBoundingClientRect().height) + 12 : 12;
      document.documentElement.style.setProperty("--site-nav-offset", offset + "px");
    };
    update();
    if ("ResizeObserver" in window) new window.ResizeObserver(update).observe(navigation);
    window.addEventListener("resize", update, { passive: true });
    document.addEventListener("hotpot:page-ready", update);
  }

  function setupStickyReserve() {
    var stickyButtons = document.querySelectorAll(".reserve-sticky");
    if (!stickyButtons.length) return;
    var setVisible = function (visible) {
      stickyButtons.forEach(function (button) {
        button.classList.toggle("is-visible", visible);
      });
    };

    var heroRegion = document.querySelector(".hero, .page-hero, .ads-hero, .homepage-ayce, .localized-hero");
    if (!heroRegion || !("IntersectionObserver" in window)) {
      var updateFromScroll = function () {
        var revealAt = Math.min(360, window.innerHeight * 0.45);
        setVisible(window.scrollY > revealAt);
      };
      window.addEventListener("scroll", updateFromScroll, { passive: true });
      updateFromScroll();
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      setVisible(!entries[0].isIntersecting);
    }, { threshold: 0.05 });
    observer.observe(heroRegion);
  }

  function sectionOfferType(section) {
    var identity = ((section.id || "") + " " + (section.className || "")).toLowerCase();
    if (/homepage-ayce|ayce-promo|ads-hero|ads-menu-summary/.test(identity)) return "ayce";
    if (/ayce-snack/.test(identity)) return "ayce_snacks";
    if (/personal-value|personal-hot-pot/.test(identity)) return "personal_hot_pot";
    if (/beef-noodle/.test(identity)) return "beef_noodle";
    if (/light-meals/.test(identity)) return "light_meals";
    if (/drink-feature/.test(identity)) return "drinks";
    if (/homepage-visit|localized-visit|ayce-reserve/.test(identity)) return "visit";
    return "";
  }

  function setupOfferViews() {
    if (!("IntersectionObserver" in window)) return;
    var seen = {};
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var type = sectionOfferType(entry.target);
        if (!type || seen[type] || !entry.isIntersecting || entry.intersectionRatio < 0.45) return;
        seen[type] = true;
        window.gtag("event", "offer_view", Object.assign(baseParams(), {
          offer_type: type,
          section_id: cleanValue(entry.target.id || entry.target.className.split(/\s+/)[0], 60),
        }));
        observer.unobserve(entry.target);
      });
    }, { threshold: [0.45] });

    document.querySelectorAll("main section").forEach(function (section) {
      if (sectionOfferType(section)) observer.observe(section);
    });
  }

  function setupPosterModals() {
    var lastTrigger = null;
    var returnY = 0;
    var zoomIn = pageLanguage() === "zh-Hant" ? "放大" : "Zoom in";
    var zoomOut = pageLanguage() === "zh-Hant" ? "縮小" : "Zoom out";

    // Without JavaScript the menu cards still link straight to the original JPGs.
    function setupMenuLinks() {
      document.querySelectorAll("a[data-poster-id]").forEach(function (link) {
        var id = link.dataset.posterId;
        if (!document.getElementById(id)) return;
        link.href = "#" + id;
        link.removeAttribute("target");
        link.classList.add("poster-thumbnail");
        link.setAttribute("aria-haspopup", "dialog");
      });
    }
    setupMenuLinks();
    document.addEventListener("hotpot:page-ready", setupMenuLinks);

    function preparePoster(modal) {
      var frame = modal.querySelector(".poster-frame");
      var image = frame.querySelector("img");
      if (!image) return;
      var viewport = frame.querySelector(".poster-viewport");
      if (!viewport) {
        setupZoom(frame, image);
      } else {
        viewport.classList.remove("is-zoomed");
        viewport.scrollTop = viewport.scrollLeft = 0;
        frame.querySelector(".poster-zoom").textContent = zoomIn;
      }
      var full = image.dataset.fullSrc;
      if (!full) return;
      var preview = image.src;
      image.addEventListener("error", function () {
        image.src = preview;
        image.dataset.fullSrc = full;
      }, { once: true });
      image.src = full;
      delete image.dataset.fullSrc;
    }

    function setupZoom(frame, image) {
      frame.classList.add("has-zoom");
      var viewport = document.createElement("div");
      viewport.className = "poster-viewport";
      viewport.tabIndex = 0;
      viewport.setAttribute("role", "region");
      viewport.setAttribute("aria-label", image.alt);
      image.replaceWith(viewport);
      viewport.append(image);
      var zoom = document.createElement("button");
      zoom.className = "poster-zoom";
      zoom.type = "button";
      zoom.textContent = zoomIn;
      frame.querySelector(".modal-close").before(zoom);
      if (frame.closest(".poster-modal").id !== "beef-noodle-story-image") {
        var book = document.createElement("a");
        book.className = "poster-book";
        book.textContent = pageLanguage() === "zh-Hant" ? "網上訂位" : "Book Online";
        prepareBookingLink(book);
        zoom.before(book);
        frame.classList.add("has-booking");
      }

      function toggleZoom(event) {
        var bounds = image.getBoundingClientRect();
        var zoomed = viewport.classList.toggle("is-zoomed");
        zoom.textContent = zoomed ? zoomOut : zoomIn;
        if (zoomed && event.target === image) {
          // Center the selected dish, keeping the controls outside the scroll area.
          viewport.scrollLeft = (event.clientX - bounds.left) / bounds.width * image.offsetWidth - viewport.clientWidth / 2;
          viewport.scrollTop = (event.clientY - bounds.top) / bounds.height * image.offsetHeight - viewport.clientHeight / 2;
        } else {
          viewport.scrollLeft = viewport.scrollTop = 0;
        }
      }
      zoom.addEventListener("click", toggleZoom);
      image.addEventListener("click", toggleZoom);
    }

    function activeModal() {
      if (!window.location.hash) return null;
      var target = document.getElementById(window.location.hash.slice(1));
      return target && target.classList.contains("poster-modal") ? target : null;
    }

    function syncModalState() {
      var modal = activeModal();
      document.body.classList.toggle("poster-open", Boolean(modal));
      if (modal) {
        preparePoster(modal);
        var close = modal.querySelector(".modal-close");
        if (close) close.focus({ preventScroll: true });
      } else if (lastTrigger) {
        lastTrigger.focus({ preventScroll: true });
        window.scrollTo({ top: returnY, behavior: "instant" });
        lastTrigger = null;
      }
    }

    document.addEventListener("click", function (event) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      var trigger = event.target.closest && event.target.closest(".poster-thumbnail");
      if (trigger && trigger.hash && trigger.hash !== window.location.hash) {
        lastTrigger = trigger;
        returnY = window.scrollY;
      }
      var close = event.target.closest && event.target.closest(".poster-modal .modal-close, .poster-modal .modal-backdrop");
      if (!close || !activeModal()) return;
      event.preventDefault();
      // Undo only a thumbnail navigation made here. A shared URL may have no prior page.
      if (lastTrigger && lastTrigger.hash === window.location.hash) window.history.back();
      else window.location.replace(close.href);
    });
    document.addEventListener("keydown", function (event) {
      var modal = activeModal();
      // The booking dialog owns focus and Escape until the guest returns to the menu.
      if (!modal || document.querySelector("[data-reservation-dialog]")) return;
      if (event.key === "Tab") {
        var controls = modal.querySelectorAll(".poster-frame a[href], .poster-frame button:not([disabled]), .poster-viewport");
        if (!controls.length) return;
        var first = controls[0];
        var last = controls[controls.length - 1];
        var outside = !modal.contains(document.activeElement);
        if (event.shiftKey && (document.activeElement === first || outside)) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (document.activeElement === last || outside)) {
          event.preventDefault();
          first.focus();
        }
        return;
      }
      if (event.key !== "Escape") return;
      var close = modal.querySelector(".modal-close");
      if (close) {
        event.preventDefault();
        close.click();
      }
    });
    window.addEventListener("hashchange", syncModalState);
    syncModalState();
  }

  setupNavigationOffset();
  setupStickyReserve();
  setupOfferViews();
  setupPosterModals();

  document.addEventListener("keydown", function (event) {
    if (event.defaultPrevented || event.key !== "Escape") return;
    var more = event.target.closest && event.target.closest(".nav-more[open]");
    if (!more) return;
    event.preventDefault();
    more.open = false;
    more.querySelector("summary").focus({ preventScroll: true });
  });

  document.addEventListener("click", function (event) {
    var openMore = document.querySelector(".nav-more[open]");
    if (openMore && !(event.target.closest && event.target.closest(".nav-more"))) {
      openMore.removeAttribute("open");
    }

    var link = event.target.closest && event.target.closest("a");
    if (!link) return;
    if (link.closest && link.closest(".nav-more-links") && openMore) openMore.removeAttribute("open");

    var href = link.getAttribute("href") || "";
    var text = getText(link).toLowerCase();
    var platform = socialPlatform(href);
    var offer = offerType(link);

    if (isBookingLink(link)) {
      sendEvent("online_booking_click", link, { method: "website", cta_intent: "reservation" });
      if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) openReservationDialog(event, link);
      return;
    }

    if (link.classList && link.classList.contains("language-option")) {
      sendEvent("language_switch", link, {
        from_language: pageLanguage(),
        to_language: link.getAttribute("hreflang") === "zh-Hant-CA" ? "zh-Hant" : "en",
        destination_path: new URL(link.href, window.location.href).pathname,
      });
      return;
    }

    if (href.indexOf("tel:") === 0) {
      loadGoogleTag();
      var intent = /reserve|reservation|book|订位|預訂|預約|预约/.test(text) ? "reservation" : "phone";
      sendEvent("phone_click", link, { method: "phone", cta_intent: intent });
      sendAdsCallConversion(event, link);
    } else if (href.indexOf("mailto:") === 0) {
      sendEvent("email_click", link, { method: "email" });
    } else if (isMenuPdf(href)) {
      sendEvent(link.hasAttribute("download") ? "menu_download" : "menu_pdf_open", link, { document_type: "menu" });
    } else if (isGoogleReviewLink(link)) {
      sendEvent("google_review_click", link);
    } else if (href.indexOf("google.com/maps") !== -1) {
      sendEvent("directions_click", link, { method: "directions" });
    } else if (platform) {
      sendEvent("social_click", link, { platform: platform });
      sendEvent(platform + "_click", link, { platform: platform });
    } else if (link.classList && link.classList.contains("poster-thumbnail")) {
      sendEvent("menu_image_open", link, { document_type: href.indexOf("ayce") !== -1 ? "ayce_menu" : "menu_page" });
    } else if (href.indexOf("/menu") === 0 || href.indexOf("menu/") === 0 || href.indexOf("/zh-hant/menu") === 0) {
      sendEvent("menu_click", link, { menu_context: offer || "full_menu", offer_type: offer || "menu" });
      if (offer) sendEvent("offer_interest_click", link, { offer_type: offer });
    } else if (offer === "ayce") {
      sendEvent("ayce_interest_click", link, { offer_type: "ayce" });
      sendEvent("offer_interest_click", link, { offer_type: "ayce" });
    } else if (offer) {
      sendEvent("offer_interest_click", link, { offer_type: offer });
    }
  });
})();
