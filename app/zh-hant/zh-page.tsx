import { directionsUrl, profileUrl } from "../map-links.json";
import type { Metadata } from "next";
import { SiteNav } from "../site-nav";
import rawPages from "./page-data.json";

type Action = { label: string; href: string; style: string; download?: boolean };
type Card = { title: string; text: string; href?: string; actionLabel?: string; posterId?: string; preview?: string };
type Section = { id?: string; navLabel?: string; eyebrow: string; title: string; paragraphs: string[]; cards?: Card[]; actions?: Action[]; items?: [string, string][]; itemLabel?: string; menuItems?: { name: string; price: string; description: string }[] };
type Faq = { question: string; answer: string; href?: string; label?: string };
type FeatureStory = { eyebrow: string; title: string; image: string; imageAlt: string; paragraphs: string[] };
export type ZhPageData = {
  path: string;
  englishPath: string;
  schemaType: string;
  dateModified?: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  lead: string;
  image: string;
  showHeroImage?: boolean;
  imageSrcSet?: string;
  imageSizes?: string;
  imageMobile?: string;
  imageFull?: string;
  imageActionLabel?: string;
  imageAlt: string;
  actions: Action[];
  facts: { value: string; label: string }[];
  sections: Section[];
  featureStory?: FeatureStory;
  faqs: Faq[];
};

export const zhPages = rawPages as Record<string, ZhPageData>;

export function makeZhMetadata(data: ZhPageData): Metadata {
  return {
    title: data.title,
    description: data.description,
    alternates: {
      canonical: data.path,
      languages: { "en-CA": data.englishPath, "zh-Hant-CA": data.path, "x-default": data.englishPath },
    },
    openGraph: {
      title: data.title,
      description: data.description,
      url: `https://centrestjhotpot.ca${data.path}`,
      locale: "zh_CA",
      alternateLocale: ["en_CA"],
      images: [data.image],
      type: data.schemaType === "Article" ? "article" : "website",
    },
  };
}

function schemaFor(data: ZhPageData) {
  const faqMainEntity = data.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } }));
  const pageEntity: Record<string, unknown> = {
    "@type": data.schemaType,
    "@id": `https://centrestjhotpot.ca${data.path}#webpage`,
    url: `https://centrestjhotpot.ca${data.path}`,
    name: data.title,
    description: data.description,
    dateModified: data.dateModified || "2026-09-21",
    inLanguage: "zh-Hant-CA",
    isPartOf: { "@id": "https://centrestjhotpot.ca/#website" },
    about: { "@id": "https://centrestjhotpot.ca/#restaurant" },
  };
  if (data.schemaType === "FAQPage") pageEntity.mainEntity = faqMainEntity;

  if (data.path === "/zh-hant/menu/") {
    pageEntity.hasPart = {
      "@type": "Menu", name: "鼎鑽火鍋菜單", inLanguage: "zh-Hant-CA",
      hasMenuSection: data.sections.filter(section => section.items?.length || section.menuItems?.length).map(section => ({
        "@type": "MenuSection", name: section.title,
        hasMenuItem: section.menuItems ? section.menuItems.map(item => ({
          "@type": "MenuItem", name: item.name, description: item.description,
          offers: { "@type": "Offer", price: item.price, priceCurrency: "CAD" },
        })) : section.items!.map(([name, price]) => ({
          "@type": "MenuItem", name,
          offers: { "@type": "Offer", price: price.replace(/[+$]/g, ""), priceCurrency: "CAD" },
        })),
      })),
    };
  }

  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebSite",
      "@id": "https://centrestjhotpot.ca/#website",
      url: "https://centrestjhotpot.ca/",
      name: "Centre Street Japanese HotPot",
      alternateName: "鼎鑽火鍋",
      inLanguage: ["en-CA", "zh-Hant-CA"],
      publisher: { "@id": "https://centrestjhotpot.ca/#restaurant" },
    },
    pageEntity,
    {
      "@type": "Restaurant",
      "@id": "https://centrestjhotpot.ca/#restaurant",
      name: "Centre Street Japanese HotPot",
      alternateName: ["鼎鑽火鍋", "Centre Street Japanese Hotpot"],
      url: "https://centrestjhotpot.ca/",
      logo: "https://centrestjhotpot.ca/assets/brand-logo-wide.webp",
      image: [
        "https://centrestjhotpot.ca/assets/dish-spicy.webp",
        "https://centrestjhotpot.ca/assets/soup-lineup.webp",
        "https://centrestjhotpot.ca/assets/light-meals/fried-chicken-rice-noodle-1024.webp",
      ],
      inLanguage: ["en-CA", "zh-Hant-CA"],
      telephone: "+1-403-455-3188",
      email: "info@centrestjhotpot.ca",
      servesCuisine: ["台式火鍋", "日式風格火鍋", "一人一鍋", "台式小吃", "奶茶"],
      priceRange: "$$",
      areaServed: { "@type": "City", name: "Calgary" },
      address: { "@type": "PostalAddress", streetAddress: "2213 Centre St N #2243", addressLocality: "Calgary", addressRegion: "AB", postalCode: "T2E 2T4", addressCountry: "CA" },
      geo: { "@type": "GeoCoordinates", latitude: 51.0722307, longitude: -114.0630498 },
      hasMap: profileUrl,
      openingHoursSpecification: [
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "17:00", closes: "22:30" },
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Saturday", "Sunday"], opens: "12:00", closes: "22:30" },
      ],
      menu: "https://centrestjhotpot.ca/zh-hant/menu/",
      hasMenu: "https://centrestjhotpot.ca/zh-hant/menu/",
      acceptsReservations: true,
    },
  ];
  if (data.faqs.length && data.schemaType !== "FAQPage") graph.push({ "@type": "FAQPage", "@id": `https://centrestjhotpot.ca${data.path}#faq`, inLanguage: "zh-Hant-CA", mainEntity: faqMainEntity });
  return { "@context": "https://schema.org", "@graph": graph };
}

export function ZhPage({ data }: { data: ZhPageData }) {
  const showHeroImage = data.path !== "/zh-hant/menu/" && data.showHeroImage !== false;
  return (
    <main id="top">
      {data.path === "/zh-hant/menu/" && <link rel="preload" as="image" href="/assets/dish-sukiyaki-540-menu.webp" media="(max-width: 760px)" fetchPriority="high" />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFor(data)) }} />
      <SiteNav currentPath={data.path} language="zh-Hant" />
      <section className={`localized-hero${data.path === "/zh-hant/menu/" ? " menu-page-hero" : !showHeroImage ? " localized-hero-text-only" : ""}`}>
        <div className="localized-hero-copy">
          <p className="eyebrow">{data.eyebrow}</p><h1>{data.path === "/zh-hant/ayce-hot-pot-calgary/" ? data.h1.split(" ").map((unit, index) => <span key={unit}>{index > 0 ? " " : ""}<span className="heading-unit">{unit}</span></span>) : data.h1}</h1><p className="hero-text">{data.lead}</p>
          {data.path === "/zh-hant/menu/" ? <nav className="menu-quick-links" aria-label="菜單分類">{data.sections.map(section => <a href={`#${section.id}`} key={section.id}>{section.navLabel}</a>)}</nav> : null}
          {data.path === "/zh-hant/menu/" ? <aside className="table-menu-notice" data-table-menu-notice aria-label="店內點單說明"><strong>菜單僅供查看</strong><span>請向服務員點單。</span></aside> : null}
          <div className="hero-actions">{data.actions.map((action) => <a className={action.style} href={action.href} key={action.label}>{action.label}</a>)}</div>
        </div>
        {showHeroImage && (
          data.imageFull && data.imageActionLabel ? (
            <a className="localized-hero-media poster-thumbnail" href="#localized-menu-poster" aria-label={data.imageActionLabel}>
              <picture>
                {data.imageMobile && <source media="(max-width: 560px)" srcSet={data.imageMobile} />}
                <img src={data.image} alt={data.imageAlt} width="480" height="622" fetchPriority="high" decoding="async" />
              </picture>
              <strong className="poster-open-label">{data.imageActionLabel}</strong>
            </a>
          ) : (
            <div className="localized-hero-media">
              <picture>
                {data.imageMobile && <source media="(max-width: 560px)" srcSet={data.imageMobile} />}
                <img src={data.image} srcSet={data.imageSrcSet} sizes={data.imageSizes} alt={data.imageAlt} width="1024" height="910" fetchPriority="high" decoding="async" />
              </picture>
            </div>
          )
        )}
      </section>
      {data.imageFull && data.imageActionLabel ? <section className="poster-modal" id="localized-menu-poster" role="dialog" aria-modal="true" aria-labelledby="localized-menu-poster-title" data-close-target="top"><a className="modal-backdrop" href="#top" aria-label="關閉完整菜單" /><div className="poster-frame"><span className="modal-label" id="localized-menu-poster-title">完整火鍋自助菜單</span><a className="modal-close" href="#top" aria-label="關閉完整菜單">關閉</a><img src={data.imageFull} alt={data.imageAlt} width="1200" height="1553" loading="lazy" decoding="async" /></div></section> : null}
      <section className="quick-info" aria-label="餐廳重點">{data.facts.map((fact) => <div key={fact.label}><span>{fact.value}</span>{fact.label}</div>)}</section>
      {data.sections.map((section, index) => <section className={`content-section localized-section${index % 2 ? " is-dark" : ""}`} id={section.id} key={section.title}>
        <div className="section-heading compact"><p className="eyebrow">{section.eyebrow}</p><h2>{section.title}</h2></div>
        <div className="localized-copy">{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
        {section.items?.length ? <details className="localized-menu-list" open><summary>{section.itemLabel || "品項與價格"}</summary><div className="price-list">{section.items.map(([name, price]) => <div key={name}><span>{name}</span><strong>{price}</strong></div>)}</div></details> : null}
        {section.actions?.length ? <div className="menu-download-actions localized-section-actions">{section.actions.map((action) => <a className={action.style} href={action.href} download={action.download} key={action.label} {...(action.href.startsWith("http") && !action.href.startsWith("https://reservation.centrestjhotpot.ca/") ? { target: "_blank", rel: "noreferrer" } : {})}>{action.label}</a>)}</div> : null}
        {section.cards?.length ? <div className="recommendation-grid localized-card-grid">{section.cards.map((card) => <article key={card.title}><h3>{card.title}</h3><p>{card.text}</p>{card.href && card.actionLabel ? <a className="card-action" data-poster-id={card.posterId} href={card.href} target="_blank" rel="noreferrer">{card.actionLabel}</a> : null}</article>)}</div> : null}
      </section>)}
      {data.sections.map(section => section.cards?.map(card => card.posterId && card.preview && (
        <section className="poster-modal" key={card.posterId} id={card.posterId} role="dialog" aria-modal="true" aria-labelledby={card.posterId + "-title"} data-close-target="full-menu">
          <a className="modal-backdrop" href="#full-menu" aria-label="關閉菜單" />
          <div className="poster-frame">
            <span className="modal-label" id={card.posterId + "-title"}>{card.title}</span>
            <a className="modal-close" href="#full-menu">關閉</a>
            <img src={card.preview} data-full-src={card.href} alt={card.title} width="1202" height="1800" loading="lazy" decoding="async" />
          </div>
        </section>
      )))}
      {data.featureStory ? <section className="beef-noodle-story" aria-label="台灣傳統牛肉麵故事">
        <div className="beef-noodle-story-media"><img src={data.featureStory.image} alt={data.featureStory.imageAlt} width="1122" height="1402" loading="lazy" decoding="async" /></div>
        <div className="beef-noodle-story-copy"><p className="eyebrow">{data.featureStory.eyebrow}</p><h2>{data.featureStory.title}</h2><div className="story-language">{data.featureStory.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></div>
      </section> : null}
      {data.faqs.length ? <section className="content-section localized-faq" id="faq"><div className="section-heading compact"><p className="eyebrow">常見問題</p><h2>快速找到用餐前需要的答案</h2></div><div className="faq-list">{data.faqs.map((faq) => <article key={faq.question}><h2>{faq.question}</h2><p>{faq.answer}</p>{faq.href ? <a className="card-action" href={faq.href} {...(faq.href.startsWith("https://reservation.") ? { "data-track-label": "online_booking", "aria-haspopup": "dialog" as const, "data-reservation-launcher": true } : {})}>{faq.label}</a> : null}</article>)}</div></section> : null}
      <section className="localized-visit" id="visit"><div><p className="eyebrow">到店用餐</p><h2>2213 Centre St N #2243, Calgary</h2><p>週一至週五 17:00-22:30｜週六、週日 12:00-22:30</p></div><div className="hero-actions"><a className="primary-action" href="https://reservation.centrestjhotpot.ca/book" data-track-label="online_booking" aria-haspopup="dialog" data-reservation-launcher>網上訂位</a><a className="secondary-action" href={directionsUrl} target="_blank" rel="noreferrer">Google 地圖導航</a></div></section>
    </main>
  );
}
