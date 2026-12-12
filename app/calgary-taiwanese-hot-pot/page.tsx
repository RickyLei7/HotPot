import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav } from "../site-nav";

export const metadata: Metadata = {
  title: "Taiwanese Food in Calgary | Beef Noodle Soup & Hot Pot",
  description:
    "Try Taiwanese beef noodle soup for $16.99, braised pork rice for $12.99 or a $19.99 individual hot pot in Tuxedo Park, Calgary. Browse the menu and book online.",
  alternates: {
    canonical: "/calgary-taiwanese-hot-pot/",
    languages: {
      "en-CA": "/calgary-taiwanese-hot-pot/",
      "zh-Hant-CA": "/zh-hant/calgary-taiwanese-hot-pot/",
      "x-default": "/calgary-taiwanese-hot-pot/",
    },
  },
  openGraph: {
    title: "Taiwanese Food in Calgary | Beef Noodle Soup & Hot Pot",
    description:
      "Try Taiwanese beef noodle soup for $16.99, braised pork rice for $12.99 or a $19.99 individual hot pot in Tuxedo Park, Calgary. Browse the menu and book online.",
    url: "https://centrestjhotpot.ca/calgary-taiwanese-hot-pot/",
    images: ["/assets/dish-sukiyaki.webp"],
  },
};

const taiwaneseHotPotFaqs = [
  [
    "Where can I find Taiwanese hot pot in Calgary?",
    "Centre Street Japanese HotPot serves Taiwanese-style and Japanese-style individual hot pot at 2213 Centre St N #2243 in Calgary.",
  ],
  [
    "Can I order Taiwanese food without having hot pot?",
    "Yes. Order Taiwanese beef noodle soup for $16.99, braised pork rice for $12.99, or Taiwanese fried chicken with rice or noodles for $14.99. Snacks and drinks can also be ordered individually.",
  ],
  [
    "How does personal hot pot work?",
    "The $19.99 personal hot pot includes one of 15 soup bases, a large vegetable set, one meat, and rice or noodles. Each guest can choose a different soup and spice level.",
  ],
  [
    "Does Centre Street Japanese HotPot offer all-you-can-eat hot pot?",
    "Yes. All-You-Can-Eat Hot Pot is available for $28.99, with soup base included, server-ordered meats, and an optional +$5.99 snack upgrade for the whole table.",
  ],
  [
    "How do I reserve a table?",
    "Book online. For larger groups or today's table availability, call (403) 455-3188.",
  ],
];

const pageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": "https://centrestjhotpot.ca/calgary-taiwanese-hot-pot/#article",
      headline: "Taiwanese Food & Hot Pot in Calgary",
      description:
        "Taiwanese food and hot pot in Calgary, including personal hot pot, AYCE, beef noodle soup, rice bowls, fried snacks, milk tea, and reservations.",
      url: "https://centrestjhotpot.ca/calgary-taiwanese-hot-pot/",
      datePublished: "2026-08-08",
      dateModified: "2026-12-11",
      author: { "@id": "https://centrestjhotpot.ca/#restaurant" },
      image: "https://centrestjhotpot.ca/assets/dish-sukiyaki.webp",
      inLanguage: "en-CA",
      about: [
        "Taiwanese hot pot Calgary",
        "Taiwanese individual hot pot Calgary",
        "Taiwanese food Calgary",
        "Taiwanese restaurant Calgary",
      ],
      mainEntityOfPage: "https://centrestjhotpot.ca/calgary-taiwanese-hot-pot/",
      publisher: {
        "@id": "https://centrestjhotpot.ca/#restaurant",
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://centrestjhotpot.ca/calgary-taiwanese-hot-pot/#faq",
      mainEntity: taiwaneseHotPotFaqs.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: {
          "@type": "Answer",
          text: answer,
        },
      })),
    },
  ],
};

export default function CalgaryTaiwaneseHotPotPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />
      <SiteNav currentPath="/calgary-taiwanese-hot-pot/" />

      <section className="page-hero guide-page-hero">
        <div>
          <p className="eyebrow">Centre Street · Tuxedo Park</p>
          <h1>Taiwanese Food & Hot Pot in Calgary</h1>
          <p className="hero-text">
            Try our $16.99 Taiwanese beef noodle soup or $12.99 braised pork rice. Both are available on their own, with no hot pot order needed.
          </p>
          <div className="hero-actions">
            <a className="primary-action" href="https://reservation.centrestjhotpot.ca/book" data-track-label="online_booking" aria-haspopup="dialog" data-reservation-launcher>
              Book Online
            </a>
            <Link className="secondary-action" href="/menu">
              View Menu
            </Link>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="guide-layout">
          <article className="guide-copy">
            <p className="eyebrow">More than one way to eat</p>
            <h2>Hot Pot and Taiwanese Comfort Food</h2>
            <p>
              The $19.99 personal hot pot includes one of 15 soup bases, a large vegetable set,
              one meat, and rice or noodles. Personal pots let everyone choose a different flavour and spice level.
            </p>
            <p>
              If you do not want hot pot, choose Taiwanese beef noodle soup, braised pork rice,
              fried chicken with rice or noodles, wonton soup, fried snacks, or milk tea.
            </p>
          </article>
          <aside className="guide-card">
            <h2>Restaurant facts</h2>
            <p><strong>Name:</strong> Centre Street Japanese HotPot</p>
            <p><strong>Focus:</strong> Taiwanese-style and Japanese-style individual hot pot</p>
            <p><strong>Personal hot pot:</strong> $19.99</p>
            <p><strong>AYCE:</strong> $28.99, soup base included</p>
            <p><strong>Address:</strong> 2213 Centre St N #2243, Calgary, AB T2E 2T4</p>
            <p><strong>Reserve:</strong> <a href="https://reservation.centrestjhotpot.ca/book" data-track-label="online_booking" aria-haspopup="dialog" data-reservation-launcher>Book online</a> or <a href="tel:+14034553188">call (403) 455-3188</a></p>
          </aside>
        </div>
      </section>

      <section className="weekly-picks">
        <div>
          <p className="eyebrow">Taiwanese favourites</p>
          <h2>Beef Noodles and Rice Bowls</h2>
          <p>Order these dishes on their own.</p>
        </div>
        <div className="weekly-picks-grid">
          <article>
            <img src="/assets/taiwanese-beef-noodle-story-480.webp" srcSet="/assets/taiwanese-beef-noodle-story-360.webp 360w, /assets/taiwanese-beef-noodle-story-480.webp 480w, /assets/taiwanese-beef-noodle-story-720.webp 720w" sizes="(max-width: 560px) 112px, (max-width: 1100px) 50vw, 33vw" alt="Taiwanese braised beef noodle soup at Centre Street Japanese HotPot" width="480" height="600" loading="lazy" decoding="async" />
            <div><h3>Taiwanese Beef Noodle Soup · $16.99</h3><p>Braised beef, noodles and a slow-simmered broth.</p></div>
          </article>
          <article>
            <img src="/assets/light-meals/braised-pork-rice-640.webp" srcSet="/assets/light-meals/braised-pork-rice-320.webp 320w, /assets/light-meals/braised-pork-rice-640.webp 640w, /assets/light-meals/braised-pork-rice-1024.webp 1024w" sizes="(max-width: 560px) 112px, (max-width: 1100px) 50vw, 33vw" alt="Taiwanese braised pork rice bowl in Calgary" width="640" height="440" loading="lazy" decoding="async" />
            <div><h3>Braised Pork Rice · $12.99</h3><p>Braised pork over steamed rice.</p></div>
          </article>
          <article>
            <img src="/assets/light-meals/fried-chicken-rice-noodle-640.webp" srcSet="/assets/light-meals/fried-chicken-rice-noodle-320.webp 320w, /assets/light-meals/fried-chicken-rice-noodle-640.webp 640w, /assets/light-meals/fried-chicken-rice-noodle-1024.webp 1024w" sizes="(max-width: 560px) 112px, (max-width: 1100px) 50vw, 33vw" alt="Taiwanese fried chicken with rice or noodles in Calgary" width="640" height="440" loading="lazy" decoding="async" />
            <div><h3>Taiwanese Fried Chicken Rice or Noodle · $14.99</h3><p>Crispy fried chicken with your choice of rice or noodles.</p></div>
          </article>
        </div>
        <div className="menu-download-actions"><Link className="text-action" href="/menu/#rice-noodles">See all rice and noodle dishes</Link></div>
      </section>

      <section className="weekly-picks" id="snacks-and-milk-tea" aria-labelledby="taiwanese-snacks-title">
        <div>
          <p className="eyebrow">Add a snack or drink</p>
          <h2 id="taiwanese-snacks-title">Taiwanese Snacks &amp; Milk Tea</h2>
          <p>Share a snack or enjoy one with your rice or noodles. These are individual menu prices.</p>
        </div>
        <div className="weekly-picks-grid">
          <article>
            <img src="/assets/ayce-signature-fried-chicken-2026-09-21-320.webp" srcSet="/assets/ayce-signature-fried-chicken-2026-09-21-224.webp 224w, /assets/ayce-signature-fried-chicken-2026-09-21-320.webp 320w, /assets/ayce-signature-fried-chicken-2026-09-21-480.webp 480w" sizes="(max-width: 560px) 112px, (max-width: 1100px) 50vw, 33vw" alt="Signature Taiwanese fried chicken at Centre Street Japanese HotPot" width="320" height="180" loading="lazy" decoding="async" />
            <div><h3>Signature Taiwanese Fried Chicken · $9.89</h3><p>Crispy, bite-sized chicken to share or enjoy as a snack.</p></div>
          </article>
          <article>
            <img src="/assets/table-menu/takoyaki-320.webp" srcSet="/assets/table-menu/takoyaki-320.webp 320w, /assets/table-menu/takoyaki-640.webp 640w" sizes="(max-width: 560px) 112px, (max-width: 1100px) 50vw, 33vw" alt="Takoyaki snack at Centre Street Japanese HotPot" width="320" height="240" loading="lazy" decoding="async" />
            <div><h3>Takoyaki · $8.89</h3><p>Six pieces for a side dish or a shared snack.</p></div>
          </article>
          <article>
            <img src="/assets/milk-tea-photo-320.webp" srcSet="/assets/milk-tea-photo-320.webp 320w, /assets/milk-tea-photo-640.webp 640w, /assets/milk-tea-photo.webp 900w" sizes="(max-width: 560px) 112px, (max-width: 1100px) 50vw, 33vw" alt="Milk tea served with Taiwanese food in Calgary" width="320" height="427" loading="lazy" decoding="async" />
            <div><h3>Milk Tea · $5.95</h3><p>Choose your sweetness and ice level. Toppings are extra.</p></div>
          </article>
        </div>
        <div className="menu-download-actions"><a className="text-action" href="/menu/#appetizers">See all snacks and prices</a><a className="text-action" href="/menu/#drinks">Browse drinks and toppings</a></div>
      </section>

      <section className="content-section">
        <div className="faq-list">
          {taiwaneseHotPotFaqs.map(([question, answer]) => (
            <article key={question}>
              <h2>{question}</h2>
              <p>{answer}</p>
            </article>
          ))}
          <article>
            <h2>Related pages</h2>
            <p>
              See the <Link href="/calgary-hot-pot-guide">Calgary hot pot guide</Link>,
              read the <Link href="/ayce-hot-pot-calgary">AYCE hot pot Calgary page</Link>,
              view the <Link href="/menu">menu</Link>, or check{" "}
              <Link href="/contact">location and hours</Link>.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
