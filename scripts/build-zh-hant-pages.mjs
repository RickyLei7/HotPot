import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const origin = "https://centrestjhotpot.ca";
const { directionsUrl, profileUrl } = JSON.parse(await readFile(path.join(root, "app", "map-links.json"), "utf8"));
const pages = JSON.parse(await readFile(path.join(root, "app", "zh-hant", "page-data.json"), "utf8"));

const orderingAssets = `
    <link rel="stylesheet" href="/order-online.css?v=20270101" />
    <script defer src="/order-online.js?v=20270101"></script>`;

function holidayBanner(route) {
  if (!["/zh-hant/", "/zh-hant/menu/", "/zh-hant/ayce-hot-pot-calgary/"].includes(route)) return "";
  return `
    <link rel="stylesheet" href="/december-feast.css?v=20261229-hours">
    <script defer src="/december-feast.js?v=20261229-hours"></script>`;
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function jsonLd(data) {
  const faqMainEntity = data.faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  }));
  const pageEntity = {
    "@type": data.schemaType,
    "@id": `${origin}${data.path}#webpage`,
    url: `${origin}${data.path}`,
    name: data.title,
    description: data.description,
    dateModified: data.dateModified || "2026-09-21",
    inLanguage: "zh-Hant-CA",
    isPartOf: { "@id": `${origin}/#website` },
    about: { "@id": `${origin}/#restaurant` },
  };
  if (data.schemaType === "Article") {
    pageEntity.headline = data.h1;
    pageEntity.datePublished = "2026-08-13";
    pageEntity.author = { "@id": `${origin}/#restaurant` };
    pageEntity.publisher = { "@id": `${origin}/#restaurant` };
  }
  if (data.schemaType === "FAQPage") pageEntity.mainEntity = faqMainEntity;

  if (data.path === "/zh-hant/menu/") {
    pageEntity.hasPart = {
      "@type": "Menu", name: "鼎鑽火鍋菜單", inLanguage: "zh-Hant-CA",
      hasMenuSection: data.sections.filter(section => section.items?.length || section.menuItems?.length).map(section => ({
        "@type": "MenuSection", name: section.title,
        hasMenuItem: section.menuItems ? section.menuItems.map(item => ({
          "@type": "MenuItem", name: item.name, description: item.description,
          offers: { "@type": "Offer", price: item.price, priceCurrency: "CAD" },
        })) : section.items.map(([name, price]) => ({
          "@type": "MenuItem", name,
          offers: { "@type": "Offer", price: price.replace(/[+$]/g, ""), priceCurrency: "CAD" },
        })),
      })),
    };
  }

  const graph = [
    {
      "@type": "WebSite",
      "@id": `${origin}/#website`,
      url: `${origin}/`,
      name: "Centre Street Japanese HotPot",
      alternateName: "鼎鑽火鍋",
      inLanguage: ["en-CA", "zh-Hant-CA"],
      publisher: { "@id": `${origin}/#restaurant` },
    },
    pageEntity,
    {
      "@type": "Restaurant",
      "@id": `${origin}/#restaurant`,
      name: "Centre Street Japanese HotPot",
      alternateName: ["鼎鑽火鍋", "Centre Street Japanese Hotpot"],
      url: `${origin}/`,
      inLanguage: ["en-CA", "zh-Hant-CA"],
      logo: `${origin}/assets/brand-logo-wide.webp`,
      telephone: "+1-403-455-3188",
      email: "info@centrestjhotpot.ca",
      image: [
        `${origin}/assets/dish-spicy.webp`,
        `${origin}/assets/soup-lineup.webp`,
        `${origin}/assets/light-meals/fried-chicken-rice-noodle-1024.webp`,
      ],
      servesCuisine: ["台式火鍋", "日式風格火鍋", "一人一鍋", "台式小吃", "奶茶"],
      priceRange: "$$",
      areaServed: { "@type": "City", name: "Calgary" },
      address: {
        "@type": "PostalAddress",
        streetAddress: "2213 Centre St N #2243",
        addressLocality: "Calgary",
        addressRegion: "AB",
        postalCode: "T2E 2T4",
        addressCountry: "CA",
      },
      geo: { "@type": "GeoCoordinates", latitude: 51.0722307, longitude: -114.0630498 },
      hasMap: profileUrl,
      menu: `${origin}/zh-hant/menu/`,
      hasMenu: `${origin}/zh-hant/menu/`,
      acceptsReservations: true,
      openingHoursSpecification: [
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "17:00", closes: "22:30" },
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Saturday", "Sunday"], opens: "12:00", closes: "22:30" },
      ],
      ...(data.path === "/zh-hant/" ? { hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "鼎鑽火鍋用餐選擇",
        itemListElement: [
          { "@type": "Offer", name: "個人火鍋", price: "19.99", priceCurrency: "CAD", description: "包含 15 款湯底任選一款、一份大份菜盤、一份肉和一份主食。" },
          { "@type": "Offer", name: "火鍋自助", price: "28.99", priceCurrency: "CAD", description: "包含鍋底，肉品由服務員協助下單。" },
          { "@type": "Offer", name: "19 款小吃任點升級", price: "5.99", priceCurrency: "CAD", description: "每位加價，同桌客人必須一起升級。" },
        ],
      } } : {}),
      sameAs: [
        "https://www.instagram.com/centrestreetjapanesehotpot/",
        "https://www.facebook.com/CentreStreetJapaneseHotPot",
        "https://www.threads.com/@centrestreetjapanesehotpot",
        "https://www.tiktok.com/@centrestjhotpot",
        "https://www.xiaohongshu.com/user/profile/65408e340000000030030828",
      ],
    },
  ];

  if (data.faqs.length && data.schemaType !== "FAQPage") {
    graph.push({
      "@type": "FAQPage",
      "@id": `${origin}${data.path}#faq`,
      inLanguage: "zh-Hant-CA",
      mainEntity: faqMainEntity,
    });
  }
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replaceAll("<", "\\u003c");
}

function renderNav(data) {
  const links = [
    ["首頁", "/zh-hant/"],
    ["火鍋自助", "/zh-hant/ayce-hot-pot-calgary/"],
    ["菜單", "/zh-hant/menu/"],
  ];
  return `<nav class="site-nav" aria-label="主要導覽">
      <a class="brand-mark" href="/zh-hant/" aria-label="鼎鑽火鍋首頁"><img src="/assets/brand-logo-wide-300.webp" srcset="/assets/brand-logo-wide-300.webp 300w, /assets/brand-logo-wide-480.webp 480w, /assets/brand-logo-wide.webp 600w" sizes="(max-width: 760px) 34vw, 260px" alt="Centre Street Japanese HotPot 鼎鑽火鍋" width="600" height="184" /></a>
      <div class="nav-links">${links.map(([label, href]) => `<a href="${href}"${href === data.path ? ' aria-current="page"' : ""}>${label}</a>`).join("")}<details class="nav-more"><summary>更多</summary><div class="nav-more-links"><a href="/zh-hant/about/"${data.path === "/zh-hant/about/" ? ' aria-current="page"' : ""}>關於我們</a><a href="/zh-hant/faq/"${data.path === "/zh-hant/faq/" ? ' aria-current="page"' : ""}>常見問題</a><a href="/zh-hant/contact/"${data.path === "/zh-hant/contact/" ? ' aria-current="page"' : ""}>聯絡與地址</a><a href="/zh-hant/#visit">到店資訊</a><a href="tel:+14034553188">致電 (403) 455-3188</a></div></details></div>
      <div class="language-switch" aria-label="切換網站語言"><a class="language-option" hreflang="en-CA" lang="en-CA" href="${data.englishPath}">EN</a><a class="language-option is-active" aria-current="page" hreflang="zh-Hant-CA" lang="zh-Hant" href="${data.path}">中文</a></div>
      <div class="nav-actions"><a class="nav-call nav-book" href="https://reservation.centrestjhotpot.ca/book" data-track-label="online_booking" aria-haspopup="dialog" data-reservation-launcher>網上訂位</a></div>
    </nav>`;
}

function renderActions(actions) {
  return actions.map((action) => {
    const isBooking = action.href === "https://reservation.centrestjhotpot.ca/book";
    const external = action.href.startsWith("http") && !isBooking ? ' target="_blank" rel="noreferrer"' : "";
    const download = action.download ? ' download' : "";
    const booking = isBooking ? ' data-track-label="online_booking" aria-haspopup="dialog" data-reservation-launcher' : "";
    return `<a class="${action.style}" href="${escapeHtml(action.href)}"${external}${booking}${download}>${escapeHtml(action.label)}</a>`;
  }).join("");
}

const homeMeals = [
  ["braised-pork-rice", "台式滷肉飯", "$12.99", "香濃滷肉配白飯"],
  ["fried-chicken-rice-noodle", "台式鹽酥雞或雞排飯麵", "$14.99", "酥脆鹽酥雞或雞排搭配白飯或麵"],
  ["wonton-rice-noodle", "雲吞湯飯或麵", "$14.99", "暖心雲吞湯搭配白飯或麵"],
  ["unagi-rice", "日式蒲燒鰻魚飯", "$18.99", "蒲燒鰻魚配熱白飯"],
  ["beef-brisket-rice", "紅燒牛腩飯", "$16.99", "軟嫩入味的紅燒牛腩配白飯"],
  ["sukiyaki-beef-rice", "日式壽喜燒牛肉飯", "$16.99", "香甜壽喜燒牛肉配白飯"],
];

const homeDrinks = [
  ["經典茶飲", "$4.95"], ["調味紅茶或綠茶", "$5.95"], ["奶茶系列", "$5.95"],
  ["海鹽奶蓋系列", "$6.95"], ["特調茶飲", "$5.95"], ["優格飲品", "$5.95"],
  ["冰沙系列", "$7.95"], ["特調氣泡飲", "$6.95"], ["汽水", "$2.00"],
];

function renderSocialLinks() {
  return `<div class="social-links" aria-label="社群平台連結"><a class="social-link social-instagram" href="https://www.instagram.com/centrestreetjapanesehotpot/" target="_blank" rel="noreferrer"><span class="social-icon" aria-hidden="true">◎</span><span>Instagram</span></a><a class="social-link social-facebook" href="https://www.facebook.com/CentreStreetJapaneseHotPot" target="_blank" rel="noreferrer"><span class="social-icon" aria-hidden="true">f</span><span>Facebook</span></a><a class="social-link social-threads" href="https://www.threads.com/@centrestreetjapanesehotpot" target="_blank" rel="noreferrer"><span class="social-icon" aria-hidden="true">@</span><span>Threads</span></a><a class="social-link social-tiktok" href="https://www.tiktok.com/@centrestjhotpot" target="_blank" rel="noreferrer"><span class="social-icon" aria-hidden="true">♪</span><span>TikTok</span></a><a class="social-link social-red" href="https://www.xiaohongshu.com/user/profile/65408e340000000030030828" target="_blank" rel="noreferrer"><span class="social-icon" aria-hidden="true">XHS</span><span>小紅書</span></a></div>`;
}

function renderHomePage(data) {
  const snackCards = [
    ["招牌台式鹽酥雞", "/assets/ayce-signature-fried-chicken-2026-09-21-320.webp", "/assets/ayce-signature-fried-chicken-2026-09-21-224.webp 224w, /assets/ayce-signature-fried-chicken-2026-09-21-320.webp 320w, /assets/ayce-signature-fried-chicken-2026-09-21-480.webp 480w", true, 180],
    ["章魚小丸子", "/assets/table-menu/takoyaki-320.webp", "/assets/table-menu/takoyaki-320.webp 320w, /assets/table-menu/takoyaki-640.webp 640w", false, 240, true],
    ["香酥雞排", "/assets/ayce-snacks/crispy-chicken-cutlet-320.webp", "/assets/ayce-snacks/crispy-chicken-cutlet-200.webp 200w, /assets/ayce-snacks/crispy-chicken-cutlet-320.webp 320w", false],
    ["黃金炸饅頭", "/assets/ayce-snacks/golden-fried-buns-320.webp", "/assets/ayce-snacks/golden-fried-buns-200.webp 200w, /assets/ayce-snacks/golden-fried-buns-320.webp 320w", false],
    ["酥炸魷魚鬚", "/assets/ayce-snacks/crispy-squid-legs-320.webp", "/assets/ayce-snacks/crispy-squid-legs-200.webp 200w, /assets/ayce-snacks/crispy-squid-legs-320.webp 320w", false],
  ];
  const story = data.featureStory;
  return `<!doctype html>
<html lang="zh-Hant">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <title>${escapeHtml(data.title)}</title>
    <meta name="description" content="${escapeHtml(data.description)}" />
    <link rel="canonical" href="${origin}${data.path}" />
    <link rel="alternate" hreflang="en-CA" href="${origin}${data.englishPath}" />
    <link rel="alternate" hreflang="zh-Hant-CA" href="${origin}${data.path}" />
    <link rel="alternate" hreflang="x-default" href="${origin}${data.englishPath}" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="zh_CA" />
    <meta property="og:locale:alternate" content="en_CA" />
    <meta property="og:title" content="${escapeHtml(data.title)}" />
    <meta property="og:description" content="${escapeHtml(data.description)}" />
    <meta property="og:url" content="${origin}${data.path}" />
    <meta property="og:image" content="${origin}/assets/dish-sukiyaki-1024-perf.webp" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="icon" href="/favicon.ico" sizes="any" />
    <link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <link rel="preload" as="image" fetchpriority="high" href="/assets/dish-sukiyaki-640.webp" imagesrcset="/assets/dish-sukiyaki-320.webp 320w, /assets/dish-sukiyaki-640.webp 640w, /assets/dish-sukiyaki-768.webp 768w, /assets/dish-sukiyaki-1024-home.webp 1024w" imagesizes="(max-width: 560px) calc(100vw - 32px), (max-width: 622px) 90vw, (max-width: 1100px) 560px, (max-width: 1333px) 42vw, 560px" />
    <link rel="stylesheet" href="/site.css?v=20261211-menu-booking" />
    <script defer src="/language-routes.js?v=20260813-bilingual"></script>
    <script defer src="/site-events.js?v=20261211-menu-booking"></script>${orderingAssets}
    <script type="application/ld+json">${jsonLd(data)}</script>${holidayBanner(data.path)}
  </head>
  <body>
    ${renderNav(data)}
    <main>
      <section id="ayce" class="homepage-ayce"><div class="homepage-ayce-copy"><p class="eyebrow">${escapeHtml(data.eyebrow)}</p><h1><span class="heading-unit">$28.99</span> <span class="heading-unit">火鍋吃到飽</span></h1><p class="offer-tax">每位 · 鍋底已包含</p><p class="homepage-lead">一人一鍋，15 款湯底各自選。涮 AAA 牛肉、羊肉、豬肉或雞肉。</p><div class="hero-actions booking-actions"><a class="primary-action" href="https://reservation.centrestjhotpot.ca/book">查看空位</a><a class="secondary-action" href="/zh-hant/menu/">查看菜單</a></div><div class="hero-visit"><a href="${escapeHtml(directionsUrl)}" target="_blank" rel="noreferrer">2213 Centre St N #2243 · 導航</a><p>週一至週五 17:00–22:30 · 週六及週日 12:00–22:30</p></div></div><a class="homepage-ayce-media poster-thumbnail homepage-food-preview" href="#homepage-ayce-image"><img src="/assets/dish-sukiyaki-640.webp" srcset="/assets/dish-sukiyaki-320.webp 320w, /assets/dish-sukiyaki-640.webp 640w, /assets/dish-sukiyaki-768.webp 768w, /assets/dish-sukiyaki-1024-home.webp 1024w" sizes="(max-width: 560px) calc(100vw - 32px), (max-width: 622px) 90vw, (max-width: 1100px) 560px, (max-width: 1333px) 42vw, 560px" alt="鼎鑽火鍋日式壽喜鍋" width="1024" height="910" fetchpriority="high" loading="eager" decoding="async" /><span>15 款湯底</span><strong class="poster-open-label">查看自助菜單</strong></a></section>
      <section class="poster-modal" id="homepage-ayce-image" role="dialog" aria-modal="true" aria-labelledby="homepage-ayce-image-title" data-close-target="ayce"><a class="modal-backdrop" href="#ayce" aria-label="關閉完整火鍋自助圖片"></a><div class="poster-frame"><span class="modal-label" id="homepage-ayce-image-title">火鍋自助完整圖片</span><a class="modal-close" href="#ayce">關閉</a><img src="/assets/ayce-menu-2026-09-21-360.webp" data-full-src="/assets/ayce-menu-2026-08-24-599.webp" alt="鼎鑽火鍋火鍋自助完整圖片" width="1200" height="1553" loading="lazy" decoding="async" /></div></section>
      <section class="ayce-snack-feature" aria-labelledby="snack-title"><div class="section-heading compact"><p class="eyebrow">加點小吃</p><h2 id="snack-title">19 款小吃任點 · 每位 +$5.99</h2><p>可點鹽酥雞、章魚小丸子、香酥雞排、黃金炸饅頭、酥炸魷魚鬚等小吃。</p></div><div class="snack-showcase">${snackCards.map(([name, src, srcset, featured, height = 220, mobilePreview]) => `<article class="snack-card${featured ? " is-featured" : ""}"><picture>${mobilePreview ? `<source media="(max-width: 440px)" srcset="${src}" />` : ""}<img src="${src}"${srcset ? ` srcset="${srcset}"` : ""} sizes="${featured ? "(max-width: 560px) calc((100vw - 42px) / 2), (max-width: 760px) 21vw, (max-width: 1100px) 45vw, 420px" : "(max-width: 560px) calc((100vw - 42px) / 2), (max-width: 1100px) 21vw, 220px"}" alt="${name}" width="320" height="${height}" loading="lazy" decoding="async" /></picture><h3>${name}</h3></article>`).join("")}</div><p class="snack-rule"><strong>升級費每位 +$5.99，同桌客人須一起升級。</strong> 不升級也可單點小吃。</p><a class="text-action" href="/zh-hant/ayce-hot-pot-calgary/">查看吃到飽價格與內容</a><a class="text-action" href="/zh-hant/menu/">查看完整菜單</a></section>
      <section id="personal-hot-pot" class="personal-value"><div class="personal-value-copy"><p class="eyebrow">一人一鍋 剛好一餐</p><h2>$19.99 個人火鍋</h2><p class="homepage-lead">$19.99 包含 15 款湯底任選一款、一份大份菜盤、一份肉和一份主食。</p><details class="home-details"><summary>套餐內容與升級選擇</summary><div class="inclusion-grid"><article><span>1</span><p>15 款湯底任選一款</p></article><article><span>2</span><p>一份大份菜盤</p></article><article><span>3</span><p>一份肉可選 AAA 牛肉 羊肉 豬肉或雞肉</p></article><article><span>4</span><p>一份主食可選白飯或麵</p></article></div><p class="split-pot-note">想同時吃兩款湯底，可加 $2 升級鴛鴦鍋。</p><small>另有 $24.99 單人套餐配一杯飲料，以及 $58.99 雙人套餐配兩杯飲料和一份小吃。</small></details><div class="hero-actions"><a class="primary-action" href="/zh-hant/menu/#hotpot-set">查看個人火鍋菜單</a></div><a class="text-action" href="/zh-hant/calgary-hot-pot-guide/">比較個人鍋與火鍋自助</a></div><a class="soup-preview-strip poster-thumbnail" href="#personal-menu-image"><picture><source media="(max-width: 560px)" srcset="/assets/personal-hot-pot-menu-full-560-preview.webp" /><img src="/assets/personal-hot-pot-menu-full-480-perf.webp" srcset="/assets/personal-hot-pot-menu-full-280.webp 280w, /assets/personal-hot-pot-menu-full-480-perf.webp 480w, /assets/personal-hot-pot-menu-full-560-preview.webp 560w, /assets/personal-hot-pot-menu-full-800-home.webp 800w, /assets/personal-hot-pot-menu-full.webp 1400w" sizes="(max-width: 560px) 258px, 478px" alt="鼎鑽火鍋完整個人火鍋菜單與 15 款湯底" width="1400" height="2096" loading="lazy" decoding="async" /></picture><strong class="poster-open-label">查看完整菜單</strong></a></section>
      <section class="poster-modal" id="personal-menu-image" role="dialog" aria-modal="true" aria-labelledby="personal-menu-image-title" data-close-target="personal-hot-pot"><a class="modal-backdrop" href="#personal-hot-pot" aria-label="關閉個人火鍋菜單"></a><div class="poster-frame"><span class="modal-label" id="personal-menu-image-title">完整個人火鍋菜單</span><a class="modal-close" href="#personal-hot-pot">關閉</a><img src="/assets/personal-hot-pot-menu-full-480.webp" data-full-src="/assets/personal-hot-pot-menu-full.webp" alt="鼎鑽火鍋完整個人火鍋菜單與 15 款湯底" width="1400" height="2096" loading="lazy" decoding="async" /></div></section>
      <section id="beef-noodle" class="beef-noodle-feature"><a class="beef-noodle-feature-media poster-thumbnail" href="#beef-noodle-story-image"><picture><source media="(max-width: 560px)" srcset="/assets/taiwanese-beef-noodle-story-480-perf.webp" /><img src="${story.image}" srcset="/assets/taiwanese-beef-noodle-story-360.webp 360w, /assets/taiwanese-beef-noodle-story-480.webp 480w, /assets/taiwanese-beef-noodle-story-560-preview.webp 560w, /assets/taiwanese-beef-noodle-story-720-home.webp 720w" sizes="(max-width: 560px) 250px, (max-width: 577px) 90vw, 520px" alt="${escapeHtml(story.imageAlt)}" width="1122" height="1402" loading="lazy" decoding="async" /></picture><strong class="poster-open-label">查看完整圖片</strong></a><div class="beef-noodle-feature-copy"><p class="eyebrow">讓人想起家的經典味道</p><h2>招牌台式紅燒牛肉麵</h2><strong class="menu-price">$16.99</strong><h3>${escapeHtml(story.title)}</h3>${story.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph.replaceAll("「", "").replaceAll("」", ""))}</p>`).join("")}</div></section>
      <section class="poster-modal" id="beef-noodle-story-image" role="dialog" aria-modal="true" aria-labelledby="beef-noodle-story-image-title" data-close-target="beef-noodle"><a class="modal-backdrop" href="#beef-noodle" aria-label="關閉牛肉麵故事圖片"></a><div class="poster-frame"><span class="modal-label" id="beef-noodle-story-image-title">台灣傳統牛肉麵</span><a class="modal-close" href="#beef-noodle">關閉</a><img src="/assets/taiwanese-beef-noodle-story-360.webp" data-full-src="/assets/taiwanese-beef-noodle-story.webp" alt="${escapeHtml(story.imageAlt)}" width="1122" height="1402" loading="lazy" decoding="async" /></div></section>
      <section id="light-meals" class="light-meals-section"><div class="section-heading compact"><p class="eyebrow">不只火鍋</p><h2>台式招牌飯麵</h2><p>想吃得快又有飽足感，可選台式飯麵。</p></div><div class="light-meal-grid">${homeMeals.map(([slug, name, price, description]) => `<article class="light-meal-card"><img src="/assets/light-meals/${slug}-320.webp" srcset="/assets/light-meals/${slug}-224.webp 224w, /assets/light-meals/${slug}-320.webp 320w, /assets/light-meals/${slug}-480.webp 480w, /assets/light-meals/${slug}-640.webp 640w, /assets/light-meals/${slug}-1024.webp 1024w" sizes="(max-width: 560px) 44vw, (max-width: 1100px) 45vw, 30vw" alt="鼎鑽火鍋${name}" width="1024" height="704" loading="lazy" decoding="async" /><div><h3>${name}</h3><strong>${price}</strong><p>${description}</p></div></article>`).join("")}</div><div class="menu-download-actions"><a class="primary-action" href="/zh-hant/menu/">查看完整菜單</a><a class="secondary-action dark" href="/zh-hant/calgary-taiwanese-hot-pot/">探索台式飯麵與小吃</a></div></section>
      <section id="drinks" class="drink-feature"><div class="drink-feature-copy"><p class="eyebrow">茶飲 奶茶與特色飲品</p><h2>選一杯喜歡的飲料</h2><p>甜度和冰量都可以選擇，茶飲與奶茶也可以做熱飲。</p><strong class="drink-discount">任點火鍋或招牌餐點 飲料可享九折優惠</strong><details class="home-details"><summary>飲品種類與價格</summary><div class="drink-category-grid">${homeDrinks.map(([name, price]) => `<p><span>${name}</span><strong>${price}</strong></p>`).join("")}</div></details></div><img src="/assets/milk-tea-photo-480-perf.webp" srcset="/assets/milk-tea-photo-320.webp 320w, /assets/milk-tea-photo-480-perf.webp 480w, /assets/milk-tea-photo-640.webp 640w, /assets/milk-tea-photo-768-home.webp 768w, /assets/milk-tea-photo.webp 900w" sizes="(max-width: 560px) min(72vw, 250px), (max-width: 666px) 90vw, (max-width: 1100px) 600px, 430px" alt="鼎鑽火鍋奶茶與特色飲品" width="900" height="1200" loading="lazy" decoding="async" /></section>
      <section id="visit" class="homepage-visit"><div class="section-heading compact"><p class="eyebrow">到店用餐</p><h2>位於卡加利 Centre Street</h2></div><p class="visit-intro">鼎鑽火鍋位於卡加利 Tuxedo Park 的 Centre Street North。平日下午 5 點、週末中午 12 點開門。出發前可<a href="/zh-hant/calgary-hot-pot-guide/">比較吃到飽與個人鍋</a>，或<a href="/zh-hant/first-time-hot-pot-calgary/">了解點餐方式</a>。</p><div class="visit-grid"><article><h3>營業時間</h3><p>週一至週五 5:00 PM-10:30 PM</p><p>週六及週日 12:00 PM-10:30 PM</p><a href="/zh-hant/restaurant-info/">查看完整餐廳資料</a></article><article><h3>預訂座位</h3><p>選擇日期、人數和時段。團體聚餐可致電餐廳。</p><a class="primary-action" href="https://reservation.centrestjhotpot.ca/book">查看空位</a><p><a class="hero-phone" href="tel:+14034553188">致電 (403) 455-3188</a></p></article><article><h3>Google 地圖導航</h3><p>2213 Centre St N #2243, Calgary, AB T2E 2T4</p><a href="${escapeHtml(directionsUrl)}" target="_blank" rel="noreferrer">Google 地圖導航</a></article><article><h3>分享用餐體驗</h3><p>歡迎在 Google 分享用餐體驗。</p><a href="https://g.page/r/CbP5h_QDhEEaEBM/review" target="_blank" rel="noreferrer">前往 Google 留下評論</a></article></div><div class="social-follow"><div><p class="eyebrow">追蹤我們</p><h3>新菜品 優惠與店內消息</h3></div>${renderSocialLinks()}</div><nav class="local-guide-links" aria-label="卡加利火鍋相關資訊"><strong>卡加利火鍋相關資訊</strong><div><a href="/zh-hant/calgary-hot-pot-guide/">卡加利火鍋指南</a><a href="/zh-hant/calgary-taiwanese-hot-pot/">卡加利台灣美食與火鍋</a><a href="/zh-hant/first-time-hot-pot-calgary/">第一次吃火鍋指南</a><a href="/zh-hant/ayce-hot-pot-calgary/">卡加利火鍋吃到飽</a></div></nav></section>
    </main>
    <a class="reserve-sticky reserve-sticky-book" href="https://reservation.centrestjhotpot.ca/book" data-track-label="online_booking" aria-haspopup="dialog" data-reservation-launcher>網上訂位</a><a class="reserve-sticky reserve-sticky-phone" href="tel:+14034553188" aria-label="致電 (403) 455-3188">致電</a>
  </body>
</html>
`;
}

function renderPage(data) {
  const sections = data.sections.map((section, index) => `<section class="content-section localized-section${index % 2 ? " is-dark" : ""}"${section.id ? ` id="${escapeHtml(section.id)}"` : ""}>
      <div class="section-heading compact"><p class="eyebrow">${escapeHtml(section.eyebrow)}</p><h2>${escapeHtml(section.title)}</h2></div>
      <div class="localized-copy">${section.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}</div>
      ${section.items?.length ? `<details class="localized-menu-list" open><summary>${escapeHtml(section.itemLabel || "品項與價格")}</summary><div class="price-list">${section.items.map(([name, price]) => `<div><span>${escapeHtml(name)}</span><strong>${escapeHtml(price)}</strong></div>`).join("")}</div></details>` : ""}
      ${section.actions?.length ? `<div class="menu-download-actions localized-section-actions">${renderActions(section.actions)}</div>\n      ` : ""}${section.cards?.length ? `<div class="recommendation-grid localized-card-grid">${section.cards.map((card) => `<article><h3>${escapeHtml(card.title)}</h3><p>${escapeHtml(card.text)}</p>${card.href && card.actionLabel ? `<a class="card-action"${card.posterId ? ` data-poster-id="${escapeHtml(card.posterId)}"` : ""} href="${escapeHtml(card.href)}" target="_blank" rel="noreferrer">${escapeHtml(card.actionLabel)}</a>` : ""}</article>`).join("")}</div>` : ""}
    </section>`).join("\n");
  const menuPosters = data.sections.flatMap(section => section.cards || []).filter(card => card.posterId && card.preview).map(card => {
    const id = escapeHtml(card.posterId);
    const title = escapeHtml(card.title);
    return `
      <section class="poster-modal" id="${id}" role="dialog" aria-modal="true" aria-labelledby="${id}-title" data-close-target="full-menu"><a class="modal-backdrop" href="#full-menu" aria-label="關閉菜單"></a><div class="poster-frame"><span class="modal-label" id="${id}-title">${title}</span><a class="modal-close" href="#full-menu">關閉</a><img src="${escapeHtml(card.preview)}" data-full-src="${escapeHtml(card.href)}" alt="${title}" width="1202" height="1800" loading="lazy" decoding="async" /></div></section>`;
  }).join("");
  const faqSection = data.faqs.length ? `<section class="content-section localized-faq" id="faq"><div class="section-heading compact"><p class="eyebrow">常見問題</p><h2>快速找到用餐前需要的答案</h2></div><div class="faq-list">${data.faqs.map((faq) => `<article><h2>${escapeHtml(faq.question)}</h2><p>${escapeHtml(faq.answer)}</p>${faq.href ? renderActions([{href: faq.href, label: faq.label, style: "card-action"}]) : ""}</article>`).join("")}</div></section>` : "";
  const featureStory = data.featureStory ? `<section class="beef-noodle-story" aria-label="台灣傳統牛肉麵故事"><div class="beef-noodle-story-media"><img src="${escapeHtml(data.featureStory.image)}" alt="${escapeHtml(data.featureStory.imageAlt)}" width="1122" height="1402" loading="lazy" decoding="async" /></div><div class="beef-noodle-story-copy"><p class="eyebrow">${escapeHtml(data.featureStory.eyebrow)}</p><h2>${escapeHtml(data.featureStory.title)}</h2><div class="story-language">${data.featureStory.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}</div></div></section>` : "";
  const showHeroImage = data.path !== "/zh-hant/menu/" && data.showHeroImage !== false;
  const heroMedia = data.imageFull && data.imageActionLabel
    ? `<a class="localized-hero-media poster-thumbnail" href="#localized-menu-poster" aria-label="${escapeHtml(data.imageActionLabel)}"><picture>${data.imageMobile ? `<source media="(max-width: 560px)" srcset="${escapeHtml(data.imageMobile)}" />` : ""}<img src="${escapeHtml(data.image)}" alt="${escapeHtml(data.imageAlt)}" width="480" height="622" fetchpriority="high" loading="eager" decoding="async" /></picture><strong class="poster-open-label">${escapeHtml(data.imageActionLabel)}</strong></a>`
    : `<div class="localized-hero-media"><picture>${data.imageMobile ? `<source media="(max-width: 560px)" srcset="${escapeHtml(data.imageMobile)}" />` : ""}<img src="${escapeHtml(data.image)}"${data.imageSrcSet ? ` srcset="${escapeHtml(data.imageSrcSet)}" sizes="${escapeHtml(data.imageSizes)}"` : ""} alt="${escapeHtml(data.imageAlt)}" width="1024" height="910" fetchpriority="high" loading="eager" decoding="async" /></picture></div>`;
  const posterModal = data.imageFull && data.imageActionLabel
    ? `<section class="poster-modal" id="localized-menu-poster" role="dialog" aria-modal="true" aria-labelledby="localized-menu-poster-title" data-close-target="top"><a class="modal-backdrop" href="#top" aria-label="關閉完整菜單"></a><div class="poster-frame"><span class="modal-label" id="localized-menu-poster-title">完整火鍋自助菜單</span><a class="modal-close" href="#top" aria-label="關閉完整菜單">關閉</a><img src="${escapeHtml(data.image)}" data-full-src="${escapeHtml(data.imageFull)}" alt="${escapeHtml(data.imageAlt)}" width="1200" height="1553" loading="lazy" decoding="async" /></div></section>`
    : "";

  return `<!doctype html>
<html lang="zh-Hant">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <title>${escapeHtml(data.title)}</title>
    <meta name="description" content="${escapeHtml(data.description)}" />
    <link rel="canonical" href="${origin}${data.path}" />
    <link rel="alternate" hreflang="en-CA" href="${origin}${data.englishPath}" />
    <link rel="alternate" hreflang="zh-Hant-CA" href="${origin}${data.path}" />
    <link rel="alternate" hreflang="x-default" href="${origin}${data.englishPath}" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="zh_CA" />
    <meta property="og:locale:alternate" content="en_CA" />
    <meta property="og:title" content="${escapeHtml(data.title)}" />
    <meta property="og:description" content="${escapeHtml(data.description)}" />
    <meta property="og:url" content="${origin}${data.path}" />
    <meta property="og:image" content="${origin}${data.image}" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="icon" href="/favicon.ico" sizes="any" />
    <link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    ${data.path === "/zh-hant/menu/" ? '<link rel="preload" as="image" href="/assets/dish-sukiyaki-540-menu.webp" media="(max-width: 760px)" fetchpriority="high" />\n    ' : ""}<link rel="stylesheet" href="/site.css?v=20261211-menu-booking" />
    <script defer src="/language-routes.js?v=20260813-bilingual"></script>
    <script defer src="/site-events.js?v=20261211-menu-booking"></script>${data.path === "/zh-hant/menu/" ? orderingAssets : ""}
    <script type="application/ld+json">${jsonLd(data)}</script>${holidayBanner(data.path)}
  </head>
  <body>
    ${renderNav(data)}
    <main id="top">
      <section class="localized-hero${data.path === "/zh-hant/menu/" ? " menu-page-hero" : !showHeroImage ? " localized-hero-text-only" : ""}">
        <div class="localized-hero-copy"><p class="eyebrow">${escapeHtml(data.eyebrow)}</p><h1>${data.path === "/zh-hant/ayce-hot-pot-calgary/" ? data.h1.split(" ").map(unit => `<span class="heading-unit">${escapeHtml(unit)}</span>`).join(" ") : escapeHtml(data.h1)}</h1><p class="hero-text">${escapeHtml(data.lead)}</p>${data.path === "/zh-hant/menu/" ? `<nav class="menu-quick-links" aria-label="菜單分類">${data.sections.map(section => `<a href="#${escapeHtml(section.id)}">${escapeHtml(section.navLabel)}</a>`).join("")}</nav>` : ""}${data.path === "/zh-hant/menu/" ? '<aside class="table-menu-notice" data-table-menu-notice aria-label="店內點單說明"><strong>菜單僅供查看</strong><span>請向服務員點單。</span></aside>' : ""}<div class="hero-actions">${renderActions(data.actions)}</div></div>
        ${showHeroImage ? heroMedia : ""}
      </section>
      ${posterModal}
      <section class="quick-info" aria-label="餐廳重點">${data.facts.map((fact) => `<div><span>${escapeHtml(fact.value)}</span>${escapeHtml(fact.label)}</div>`).join("")}</section>
      ${sections}${menuPosters}${featureStory ? `\n      ${featureStory}` : ""}
      ${faqSection}
      <section class="localized-visit" id="visit"><div><p class="eyebrow">到店用餐</p><h2>2213 Centre St N #2243, Calgary</h2><p>週一至週五 17:00-22:30｜週六、週日 12:00-22:30</p></div><div class="hero-actions"><a class="primary-action" href="https://reservation.centrestjhotpot.ca/book">網上訂位</a><a class="secondary-action" href="${escapeHtml(directionsUrl)}" target="_blank" rel="noreferrer">Google 地圖導航</a></div></section>
    </main>
    <a class="reserve-sticky reserve-sticky-book" href="https://reservation.centrestjhotpot.ca/book" data-track-label="online_booking" aria-haspopup="dialog" data-reservation-launcher>網上訂位</a><a class="reserve-sticky reserve-sticky-phone" href="tel:+14034553188" aria-label="致電 (403) 455-3188">致電</a>
  </body>
</html>
`;
}

const requestedPages = process.argv.slice(2);
for (const key of requestedPages) if (!pages[key]) throw new Error("Unknown page: " + key);
for (const [key, data] of Object.entries(pages)) {
  if (requestedPages.length && !requestedPages.includes(key)) continue;
  const directory = path.join(root, "public", data.path.slice(1));
  await mkdir(directory, { recursive: true });
  const html = (key === "home" ? renderHomePage(data) : renderPage(data)).replace(/[ \t]+$/gm, "");
  await writeFile(path.join(directory, "index.html"), html);
}

console.log(`Built ${requestedPages.length || Object.keys(pages).length} Traditional Chinese pages.`);
