import { directionsUrl } from "./map-links.json";
import Link from "next/link";
import { homepageContent, type HomepageLanguage } from "./homepage-content";
import { SiteNav } from "./site-nav";
import { SocialLinks } from "./social-links";

const googleReviewUrl = "https://g.page/r/CbP5h_QDhEEaEBM/review";

export function HomepageMenu({ language }: { language: HomepageLanguage }) {
  const isZh = language === "zh-Hant";
  const content = homepageContent[isZh ? "zhHant" : "en"];
  const menuPath = isZh ? "/zh-hant/menu/" : "/menu/";
  const restaurantInfoPath = isZh ? "/zh-hant/restaurant-info/" : "/restaurant-info/";
  const localGuideLinks = isZh
    ? [
        { href: "/zh-hant/calgary-hot-pot-guide/", label: "卡加利火鍋指南" },
        { href: "/zh-hant/calgary-taiwanese-hot-pot/", label: "卡加利台灣美食與火鍋" },
        { href: "/zh-hant/first-time-hot-pot-calgary/", label: "第一次吃火鍋指南" },
        { href: "/zh-hant/ayce-hot-pot-calgary/", label: "卡加利火鍋吃到飽" },
      ]
    : [
        { href: "/calgary-hot-pot-guide/", label: "Calgary Hot Pot Guide" },
        { href: "/calgary-taiwanese-hot-pot/", label: "Taiwanese Food & Hot Pot Calgary" },
        { href: "/first-time-hot-pot-calgary/", label: "First-Time Hot Pot Guide" },
        { href: "/ayce-hot-pot-calgary/", label: "All-You-Can-Eat Hot Pot Calgary" },
      ];
  const snackImages = [
    { src: "/assets/ayce-signature-fried-chicken-2026-09-21-320.webp", srcSet: "/assets/ayce-signature-fried-chicken-2026-09-21-224.webp 224w, /assets/ayce-signature-fried-chicken-2026-09-21-320.webp 320w, /assets/ayce-signature-fried-chicken-2026-09-21-480.webp 480w", height: 180 },
    { mobilePreview: true, src: "/assets/table-menu/takoyaki-320.webp", srcSet: "/assets/table-menu/takoyaki-320.webp 320w, /assets/table-menu/takoyaki-640.webp 640w", height: 240 },
    { src: "/assets/ayce-snacks/crispy-chicken-cutlet-320.webp", srcSet: "/assets/ayce-snacks/crispy-chicken-cutlet-200.webp 200w, /assets/ayce-snacks/crispy-chicken-cutlet-320.webp 320w" },
    { src: "/assets/ayce-snacks/golden-fried-buns-320.webp", srcSet: "/assets/ayce-snacks/golden-fried-buns-200.webp 200w, /assets/ayce-snacks/golden-fried-buns-320.webp 320w" },
    { src: "/assets/ayce-snacks/crispy-squid-legs-320.webp", srcSet: "/assets/ayce-snacks/crispy-squid-legs-200.webp 200w, /assets/ayce-snacks/crispy-squid-legs-320.webp 320w" },
  ];

  return (
    <main>
      <SiteNav currentPath={content.navPath} language={language} />

      <section id="ayce" className="homepage-ayce">
        <div className="homepage-ayce-copy">
          <p className="eyebrow">{content.ayce.eyebrow}</p>
          <h1>{isZh ? <><span className="heading-unit">$28.99</span>{" "}<span className="heading-unit">火鍋吃到飽</span></> : content.ayce.title.split(/(Hot Pot)/).map((part, index) => part === "Hot Pot" ? <span className="heading-unit" key={index}>{part}</span> : part)}</h1><p className="offer-tax">{isZh ? "每位 · 鍋底已包含" : "Per person · Soup base included"}</p>
          <p className="homepage-lead">{content.ayce.lead}</p>

          <div className="hero-actions booking-actions">
            <a className="primary-action" href="https://reservation.centrestjhotpot.ca/book" data-track-label="online_booking" aria-haspopup="dialog" data-reservation-launcher>{content.ayce.reserve}</a>
            <Link className="secondary-action" href={menuPath}>{content.ayce.menu}</Link>
          </div>
          <a className="home-chat-entry" href="#visit" data-chat-open aria-controls="dining-chat-panel" aria-expanded="false">{isZh ? "有問題？餐廳小幫手" : "Questions? Chat with us"}</a>
          <a className="hero-phone" href="tel:+14034553188">{isZh ? "致電 (403) 455-3188" : "Call (403) 455-3188"}</a>
          <div className="hero-visit"><a href={directionsUrl} target="_blank" rel="noreferrer">2213 Centre St N #2243 · {isZh ? "導航" : "Directions"}</a><p>{isZh ? "週一至週五 17:00–22:30 · 週六及週日 12:00–22:30" : "Mon–Fri 5–10:30 PM · Sat–Sun noon–10:30 PM"}</p></div>
        </div>
        <a className="homepage-ayce-media poster-thumbnail homepage-food-preview" href="#homepage-ayce-image">
          <img src="/assets/dish-sukiyaki-640.webp" srcSet="/assets/dish-sukiyaki-320.webp 320w, /assets/dish-sukiyaki-640.webp 640w, /assets/dish-sukiyaki-768.webp 768w, /assets/dish-sukiyaki-1024-home.webp 1024w" sizes="(max-width: 560px) calc(100vw - 32px), (max-width: 622px) 90vw, (max-width: 1100px) 560px, (max-width: 1333px) 42vw, 560px" alt={isZh ? "鼎鑽火鍋日式壽喜鍋" : "Sukiyaki hot pot at Centre Street Japanese HotPot"} width="1024" height="910" fetchPriority="high" loading="eager" decoding="async" />
          <span>15 {isZh ? "款湯底" : "soup bases"}</span>
          <strong className="poster-open-label">{isZh ? "查看自助菜單" : "View AYCE Menu"}</strong>
        </a>
      </section>

      <section className="poster-modal" id="homepage-ayce-image" role="dialog" aria-modal="true" aria-labelledby="homepage-ayce-image-title" data-close-target="ayce">
        <a className="modal-backdrop" href="#ayce" aria-label={isZh ? "關閉完整火鍋自助圖片" : "Close complete AYCE image"} />
        <div className="poster-frame"><span className="modal-label" id="homepage-ayce-image-title">{isZh ? "火鍋自助完整圖片" : "Complete AYCE image"}</span><a className="modal-close" href="#ayce">{isZh ? "關閉" : "Close"}</a><img src="/assets/ayce-menu-2026-09-21-360.webp" data-full-src="/assets/ayce-menu-2026-08-24-599.webp" alt={isZh ? "鼎鑽火鍋火鍋自助完整圖片" : "Complete AYCE hot pot image at Centre Street Japanese HotPot"} width="1200" height="1553" loading="lazy" decoding="async" /></div>
      </section>

      <section className="ayce-snack-feature" aria-labelledby="snack-title">
        <div className="section-heading compact">
          <p className="eyebrow">{content.ayce.snackEyebrow}</p>
          <h2 id="snack-title">{content.ayce.snackTitle}</h2>
          <p>{content.ayce.snackLead}</p>
        </div>
        <div className="snack-showcase">
          {content.ayce.snackNames.map((name, index) => (
            <article className={index === 0 ? "snack-card is-featured" : "snack-card"} key={name}>
              <picture>
                {snackImages[index].mobilePreview && <source media="(max-width: 440px)" srcSet={snackImages[index].src} />}
                <img src={snackImages[index].src} srcSet={snackImages[index].srcSet} sizes="(max-width: 760px) calc((100vw - 42px) / 2), (max-width: 1100px) calc((100vw - 74px) / 4), 220px" alt={name} width="320" height={snackImages[index].height ?? 220} loading="lazy" decoding="async" />
              </picture>
              <h3>{name}</h3>
            </article>
          ))}
        </div>
        <p className="snack-rule"><strong>{content.ayce.snackRule}</strong> {content.ayce.individualNote}</p>
        <Link className="text-action" href={isZh ? "/zh-hant/ayce-hot-pot-calgary/" : "/ayce-hot-pot-calgary/"}>{isZh ? "查看吃到飽價格與內容" : "See AYCE prices & inclusions"}</Link>
        <Link className="text-action" href={menuPath}>{content.lightMeals.menu}</Link>
      </section>

      <section id="personal-hot-pot" className="personal-value">
        <div className="personal-value-copy">
          <p className="eyebrow">{content.personal.eyebrow}</p>
          <h2>{content.personal.title}</h2>
          <p className="homepage-lead">{content.personal.lead}</p>
          <details className="home-details"><summary>{isZh ? "套餐內容與升級選擇" : "Combos and upgrades"}</summary>
          <div className="inclusion-grid">
            {content.personal.inclusions.map((item, index) => <article key={item}><span>{index + 1}</span><p>{item}</p></article>)}
          </div>
          <p className="split-pot-note">{content.personal.splitPot}</p>
          <small>{content.personal.comboNote}</small></details>
          <div className="hero-actions"><Link className="primary-action" href={`${menuPath}#hotpot-set`}>{content.personal.menu}</Link></div>
          <Link className="text-action" href={isZh ? "/zh-hant/calgary-hot-pot-guide/" : "/calgary-hot-pot-guide/"}>{isZh ? "比較個人鍋與火鍋自助" : "Compare personal hot pot and AYCE"}</Link>
        </div>
        <a className="soup-preview-strip poster-thumbnail" href="#personal-menu-image">
          <picture><source media="(max-width: 560px)" srcSet="/assets/personal-hot-pot-menu-full-560-preview.webp" /><img src="/assets/personal-hot-pot-menu-full-480-perf.webp" srcSet="/assets/personal-hot-pot-menu-full-280.webp 280w, /assets/personal-hot-pot-menu-full-480-perf.webp 480w, /assets/personal-hot-pot-menu-full-560-preview.webp 560w, /assets/personal-hot-pot-menu-full-800-home.webp 800w, /assets/personal-hot-pot-menu-full.webp 1400w" sizes="(max-width: 560px) 258px, 478px" alt={isZh ? "鼎鑽火鍋完整個人火鍋菜單與 15 款湯底" : "Full personal hot pot menu with fifteen soup base choices at Centre Street Japanese HotPot"} width="1400" height="2096" loading="lazy" decoding="async" /></picture>
          <strong className="poster-open-label">{isZh ? "查看完整菜單" : "View full menu"}</strong>
        </a>
      </section>

      <section className="poster-modal" id="personal-menu-image" role="dialog" aria-modal="true" aria-labelledby="personal-menu-image-title" data-close-target="personal-hot-pot">
        <a className="modal-backdrop" href="#personal-hot-pot" aria-label={isZh ? "關閉個人火鍋菜單" : "Close personal hot pot menu"} />
        <div className="poster-frame"><span className="modal-label" id="personal-menu-image-title">{isZh ? "完整個人火鍋菜單" : "Full personal hot pot menu"}</span><a className="modal-close" href="#personal-hot-pot">{isZh ? "關閉" : "Close"}</a><img src="/assets/personal-hot-pot-menu-full-480.webp" data-full-src="/assets/personal-hot-pot-menu-full.webp" alt={isZh ? "鼎鑽火鍋完整個人火鍋菜單與 15 款湯底" : "Full personal hot pot menu with fifteen soup base choices"} width="1400" height="2096" loading="lazy" decoding="async" /></div>
      </section>

      <section id="beef-noodle" className="beef-noodle-feature">
        <a className="beef-noodle-feature-media poster-thumbnail" href="#beef-noodle-story-image">
          <picture><source media="(max-width: 560px)" srcSet="/assets/taiwanese-beef-noodle-story-480-perf.webp" /><img src="/assets/taiwanese-beef-noodle-story-480-perf.webp" srcSet="/assets/taiwanese-beef-noodle-story-280.webp 280w, /assets/taiwanese-beef-noodle-story-480-perf.webp 480w, /assets/taiwanese-beef-noodle-story-560-preview.webp 560w, /assets/taiwanese-beef-noodle-story-720-home.webp 720w" sizes="(max-width: 560px) 250px, (max-width: 577px) 90vw, 520px" alt={content.beefNoodle.alt} width="1122" height="1402" loading="lazy" decoding="async" /></picture>
          <strong className="poster-open-label">{isZh ? "查看完整圖片" : "View full image"}</strong>
        </a>
        <div className="beef-noodle-feature-copy">
          <p className="eyebrow">{content.beefNoodle.eyebrow}</p>
          <h2>{content.beefNoodle.title}</h2>
          <strong className="menu-price">{content.beefNoodle.price}</strong>
          <h3>{content.beefNoodle.storyTitle}</h3>
          {content.beefNoodle.paragraphs.map((text) => <p key={text}>{text}</p>)}
        </div>
      </section>

      <section className="poster-modal" id="beef-noodle-story-image" role="dialog" aria-modal="true" aria-labelledby="beef-noodle-story-image-title" data-close-target="beef-noodle">
        <a className="modal-backdrop" href="#beef-noodle" aria-label={isZh ? "關閉牛肉麵故事圖片" : "Close beef noodle story image"} />
        <div className="poster-frame"><span className="modal-label" id="beef-noodle-story-image-title">{isZh ? "台灣傳統牛肉麵" : "Traditional Taiwanese beef noodle soup"}</span><a className="modal-close" href="#beef-noodle">{isZh ? "關閉" : "Close"}</a><img src="/assets/taiwanese-beef-noodle-story-360.webp" data-full-src="/assets/taiwanese-beef-noodle-story.webp" alt={content.beefNoodle.alt} width="1122" height="1402" loading="lazy" decoding="async" /></div>
      </section>

      <section id="light-meals" className="light-meals-section">
        <div className="section-heading compact">
          <p className="eyebrow">{content.lightMeals.eyebrow}</p>
          <h2>{content.lightMeals.title}</h2>
          <p>{content.lightMeals.lead}</p>
        </div>
        <div className="light-meal-grid">
          {content.lightMeals.items.map((meal) => (
            <article className="light-meal-card" key={meal.slug}>
              <img src={`/assets/light-meals/${meal.slug}-320.webp`} srcSet={`/assets/light-meals/${meal.slug}-224.webp 224w, /assets/light-meals/${meal.slug}-320.webp 320w, /assets/light-meals/${meal.slug}-480.webp 480w, /assets/light-meals/${meal.slug}-640.webp 640w, /assets/light-meals/${meal.slug}-1024.webp 1024w`} sizes="(max-width: 560px) 44vw, (max-width: 1100px) 45vw, 30vw" alt={meal.alt} width="1024" height="704" loading="lazy" decoding="async" />
              <div><h3>{meal.name}</h3><strong>{meal.price}</strong><p>{meal.description}</p></div>
            </article>
          ))}
        </div>
        <div className="menu-download-actions">
          <Link className="primary-action" href={menuPath}>{content.lightMeals.menu}</Link>
          <Link className="secondary-action dark" href={isZh ? "/zh-hant/calgary-taiwanese-hot-pot/" : "/calgary-taiwanese-hot-pot/"}>{isZh ? "探索台式飯麵與小吃" : "Explore Taiwanese Food & Snacks"}</Link>
        </div>
      </section>

      <section id="drinks" className="drink-feature">
        <div className="drink-feature-copy">
          <p className="eyebrow">{content.drinks.eyebrow}</p>
          <h2>{content.drinks.title}</h2>
          <p>{content.drinks.lead}</p>
          <strong className="drink-discount">{content.drinks.discount}</strong>
          <details className="home-details"><summary>{isZh ? "飲品種類與價格" : "Drink selection and prices"}</summary><div className="drink-category-grid">
            {content.drinks.categories.map((drink) => <p key={drink.name}><span>{drink.name}</span><strong>{drink.price}</strong></p>)}
          </div></details>
        </div>
        <img src="/assets/milk-tea-photo-480-perf.webp" srcSet="/assets/milk-tea-photo-320.webp 320w, /assets/milk-tea-photo-480-perf.webp 480w, /assets/milk-tea-photo-640.webp 640w, /assets/milk-tea-photo-768-home.webp 768w, /assets/milk-tea-photo.webp 900w" sizes="(max-width: 560px) min(72vw, 250px), (max-width: 666px) 90vw, (max-width: 1100px) 600px, 430px" alt={content.drinks.alt} width="900" height="1200" loading="lazy" decoding="async" />
      </section>

      <section id="visit" className="homepage-visit">
        <div className="section-heading compact"><p className="eyebrow">{content.visit.eyebrow}</p><h2>{content.visit.title}</h2></div>
        <p className="visit-intro">{isZh ? <>鼎鑽火鍋位於卡加利 Tuxedo Park 的 Centre Street North。平日下午 5 點、週末中午 12 點開門。出發前可<Link href="/zh-hant/calgary-hot-pot-guide/">比較吃到飽與個人鍋</Link>，或<Link href="/zh-hant/first-time-hot-pot-calgary/">了解點餐方式</Link>。</> : <>Join us on Centre Street North in Tuxedo Park, Calgary. We open at 5 PM on weekdays and noon on weekends. <Link href="/calgary-hot-pot-guide/">Compare AYCE and personal hot pot</Link>, or <Link href="/first-time-hot-pot-calgary/">see how ordering works</Link> before your visit.</>}</p>
        <div className="visit-grid">
          <article><h3>{content.visit.hoursTitle}</h3>{content.visit.hours.map((hours) => <p key={hours}>{hours}</p>)}<Link href={restaurantInfoPath}>{content.visit.details}</Link></article>
          <article><h3>{content.visit.contactTitle}</h3><p>{content.visit.contactCopy}</p><a href="https://reservation.centrestjhotpot.ca/book" data-track-label="online_booking" aria-haspopup="dialog" data-reservation-launcher>{content.visit.reserve}</a><p><a href="tel:+14034553188">{language === "zh-Hant" ? "致電 (403) 455-3188" : "Call (403) 455-3188"}</a></p></article>
          <article><h3>{content.visit.directions}</h3><p>2213 Centre St N #2243, Calgary, AB T2E 2T4</p><a href={directionsUrl} target="_blank" rel="noreferrer">{content.visit.directions}</a></article>
          <article><h3>{content.visit.reviewTitle}</h3><p>{content.visit.reviewCopy}</p><a href={googleReviewUrl} target="_blank" rel="noreferrer">{content.visit.review}</a></article>
        </div>
        <div className="social-follow"><div><p className="eyebrow">{content.visit.socialEyebrow}</p><h3>{content.visit.socialTitle}</h3></div><SocialLinks /></div>
        <nav className="local-guide-links" aria-label={isZh ? "卡加利火鍋相關資訊" : "Calgary hot pot resources"}>
          <strong>{isZh ? "卡加利火鍋相關資訊" : "Calgary Hot Pot Resources"}</strong>
          <div>{localGuideLinks.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}</div>
        </nav>
      </section>
    </main>
  );
}
