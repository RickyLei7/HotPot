import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav } from "../site-nav";

export const metadata: Metadata = {
  title: "Calgary Hot Pot Prices for One or Two | AYCE vs Personal",
  description:
    "Compare $19.99 personal hot pot, $28.99 all-you-can-eat and the $58.99 Couple Combo. See what two adults would pay at Centre Street Japanese HotPot in Calgary.",
  alternates: {
    canonical: "/calgary-hot-pot-guide/",
    languages: {
      "en-CA": "/calgary-hot-pot-guide/",
      "zh-Hant-CA": "/zh-hant/calgary-hot-pot-guide/",
      "x-default": "/calgary-hot-pot-guide/",
    },
  },
  openGraph: {
    title: "Calgary Hot Pot Prices for One or Two | AYCE vs Personal",
    description:
      "Compare $19.99 personal hot pot, $28.99 all-you-can-eat and the $58.99 Couple Combo. See what two adults would pay at Centre Street Japanese HotPot in Calgary.",
    url: "https://centrestjhotpot.ca/calgary-hot-pot-guide/",
    images: ["/assets/dish-sukiyaki.webp"],
  },
};

const guideFaqs = [
  [
    "What is the difference between AYCE and personal hot pot?",
    "AYCE is $28.99 with soup base included and server-ordered meats. The $19.99 personal hot pot includes one soup base, a large vegetable set, one meat, and rice or noodles.",
  ],
  [
    "Which Calgary hot pot option should I choose?",
    "Choose personal hot pot for a complete set with your own soup and portions. Choose AYCE when you want to order more meat during the meal.",
  ],
  [
    "Is Centre Street Japanese HotPot good for group dining?",
    "Yes. The restaurant is suitable for friends gatherings, family meals, celebrations, and group dining. Call ahead for larger groups.",
  ],
  [
    "How do I reserve a table?",
    "Book online. For group dining or today's table availability, call (403) 455-3188.",
  ],
];

const guideSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": "https://centrestjhotpot.ca/calgary-hot-pot-guide/#article",
      headline: "Hot Pot Prices for One or Two",
      description:
        "A practical Calgary guide comparing $28.99 AYCE and $19.99 personal hot pot, including what each option includes, soup bases, snacks, reservations, and location.",
      url: "https://centrestjhotpot.ca/calgary-hot-pot-guide/",
      datePublished: "2026-08-08",
      dateModified: "2026-12-15",
      author: { "@id": "https://centrestjhotpot.ca/#restaurant" },
      image: "https://centrestjhotpot.ca/assets/dish-sukiyaki.webp",
      inLanguage: "en-CA",
      about: [
        "Calgary hot pot guide",
        "AYCE vs personal hot pot Calgary",
        "Calgary individual hot pot",
      ],
      mainEntityOfPage: "https://centrestjhotpot.ca/calgary-hot-pot-guide/",
      publisher: {
        "@id": "https://centrestjhotpot.ca/#restaurant",
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://centrestjhotpot.ca/calgary-hot-pot-guide/#faq",
      mainEntity: guideFaqs.map(([question, answer]) => ({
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

export default function CalgaryHotPotGuidePage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(guideSchema) }}
      />
      <SiteNav currentPath="/calgary-hot-pot-guide/" />

      <section className="page-hero guide-page-hero">
        <div>
          <p className="eyebrow">Calgary hot pot guide</p>
          <h1>Hot Pot Prices for One or Two</h1>
          <p className="hero-text">
            Compare $28.99 AYCE and $19.99 personal hot pot at <Link href="/">Centre Street Japanese HotPot in Calgary</Link>. Each guest gets a pot and a choice of 15 broths.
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
            <p className="eyebrow">Compare the two options</p>
            <h2>Choose Your Hot Pot</h2>
            <h3>$28.99 AYCE · per person</h3>
            <p>Choose one of 15 soup bases, included in the price. Order AAA beef, lamb, pork or chicken through your server during the meal.</p>
            <p>Add 19 all-you-can-eat snacks for +$5.99 per person when everyone at the table upgrades.</p>
            <p><Link className="text-action" href="/ayce-hot-pot-calgary/">See AYCE details and children&apos;s prices</Link></p>
            <h3>$19.99 Personal Hot Pot</h3>
            <p>A complete set: one of 15 soup bases, a large vegetable set, one meat, and rice or noodles.</p>
            <p>The $24.99 Solo Combo adds one drink. The $58.99 Couple Combo includes two personal hot pots, two drinks and one appetizer.</p>
            <p><Link className="text-action" href="/menu/#hotpot-set">See personal hot pot and combos</Link></p>
          </article>
          <aside className="guide-card">
            <h2>Dinner for Two</h2>
            <p><strong>$39.98</strong> · Two personal hot pot sets</p>
            <p><strong>$58.99</strong> · Couple Combo with two personal pots, two drinks and one appetizer</p>
            <h3>All-you-can-eat for two</h3>
            <p><strong>$57.98</strong> · Two adults, no drinks</p>
            <p><strong>$66.99</strong> · AYCE for Two with two drinks</p>
            <p><strong>$69.96</strong> · Both get unlimited snacks, no drinks</p>
            <p><strong>$76.99</strong> · AYCE for Two Plus with two drinks and unlimited snacks for both</p>
            <p><strong>Reserve:</strong> <a href="https://reservation.centrestjhotpot.ca/book" data-track-label="online_booking" aria-haspopup="dialog" data-reservation-launcher>Book online</a> or <a href="tel:+14034553188">call (403) 455-3188</a></p>
          </aside>
        </div>
      </section>

      <section className="weekly-picks">
        <div>
          <p className="eyebrow">What to order</p>
          <h2>A Simple First Order</h2>
        </div>
        <div className="weekly-picks-grid">
          <article>
            <img src="/assets/dish-sukiyaki-640.webp" srcSet="/assets/dish-sukiyaki-320.webp 320w, /assets/dish-sukiyaki-640.webp 640w, /assets/dish-sukiyaki.webp 1024w" sizes="(max-width: 560px) 112px, (max-width: 1100px) 50vw, 33vw" alt="Sukiyaki hot pot soup base in Calgary" width="900" height="675" loading="lazy" decoding="async" />
            <div>
              <h3>Start with hot pot</h3>
              <p>Choose a soup base such as Sukiyaki, Spicy, Tomato, Miso, or Tom Yum Kung.</p>
            </div>
          </article>
          <article>
            <img src="/assets/dish-popcorn-chicken-640.webp" srcSet="/assets/dish-popcorn-chicken-320.webp 320w, /assets/dish-popcorn-chicken-640.webp 640w, /assets/dish-popcorn-chicken.webp 1024w" sizes="(max-width: 560px) 112px, (max-width: 1100px) 50vw, 33vw" alt="Taiwanese snack at Centre Street Japanese HotPot" width="900" height="675" loading="lazy" decoding="async" />
            <div>
              <h3>Add Taiwanese snacks</h3>
              <p>Pair the hot pot with fried chicken, takoyaki, spring rolls, or other shareable sides.</p>
            </div>
          </article>
          <article>
            <img src="/assets/milk-tea-photo-640.webp" srcSet="/assets/milk-tea-photo-320.webp 320w, /assets/milk-tea-photo-640.webp 640w, /assets/milk-tea-photo.webp 900w" sizes="(max-width: 560px) 112px, (max-width: 1100px) 50vw, 33vw" alt="Milk tea at Centre Street Japanese HotPot" width="900" height="1200" loading="lazy" decoding="async" />
            <div>
              <h3>Finish with milk tea</h3>
              <p>Milk tea and drinks make the meal work for casual dinners and group gatherings.</p>
            </div>
          </article>
        </div>
      </section>

      <section className="content-section">
        <div className="faq-list">
          {guideFaqs.map(([question, answer]) => (
            <article key={question}>
              <h2>{question}</h2>
              <p>{answer}</p>
            </article>
          ))}
          <article>
            <h2>Next step</h2>
            <p>
              Read the focused <Link href="/calgary-taiwanese-hot-pot">Taiwanese hot pot guide</Link>,
              compare <Link href="/ayce-hot-pot-calgary">AYCE hot pot in Calgary</Link>,
              see the <Link href="/first-time-hot-pot-calgary">first-time hot pot guide</Link>,
              view the <Link href="/menu">menu</Link>, check <Link href="/contact">location and hours</Link>,
              or call <a href="tel:+14034553188">(403) 455-3188</a> to reserve a table.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
