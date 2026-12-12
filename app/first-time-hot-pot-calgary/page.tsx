import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav } from "../site-nav";

export const metadata: Metadata = {
  title: "Individual Hot Pot in Calgary | How to Order & Choose a Broth",
  description:
    "New to hot pot? See how individual pots work, compare sukiyaki and spicy broths, and choose a $19.99 set or $28.99 all-you-can-eat at Centre Street in Calgary.",
  alternates: {
    canonical: "/first-time-hot-pot-calgary/",
    languages: {
      "en-CA": "/first-time-hot-pot-calgary/",
      "zh-Hant-CA": "/zh-hant/first-time-hot-pot-calgary/",
      "x-default": "/first-time-hot-pot-calgary/",
    },
  },
  openGraph: {
    title: "Individual Hot Pot in Calgary | How to Order & Choose a Broth",
    description:
      "New to hot pot? See how individual pots work, compare sukiyaki and spicy broths, and choose a $19.99 set or $28.99 all-you-can-eat at Centre Street in Calgary.",
    url: "https://centrestjhotpot.ca/first-time-hot-pot-calgary/",
    images: ["/assets/dish-sukiyaki.webp"],
  },
};

const faqs = [
  [
    "How does shabu-shabu compare with individual hot pot?",
    "Shabu-shabu is a Japanese style of hot pot where diners swish thin slices of meat in broth. At Centre Street, each guest chooses an individual pot and one of 15 broths. The menu includes sukiyaki, miso and spicy broth.",
  ],
  [
    "How does individual hot pot work?",
    "Each guest chooses a personal soup base, then enjoys meats, vegetables, and rice or noodles cooked in the pot. Guests can also add snacks and drinks.",
  ],
  [
    "What should I order for my first hot pot visit?",
    "Start with a soup base you enjoy, choose a hot pot set or AYCE Hot Pot, then add meats, vegetables, rice or noodles, and a snack or milk tea if you like.",
  ],
  [
    "Does Centre Street Japanese HotPot have all-you-can-eat hot pot?",
    "Yes. AYCE Hot Pot is $28.99 with soup base included. Meat is ordered through the server, and a 19-item snack upgrade is available for +$5.99 per person when everyone at the table upgrades.",
  ],
  [
    "Is hot pot suitable for a group or a first-time guest?",
    "Yes. Individual hot pot lets each guest choose their own soup base and meal, which makes it practical for friends, families, groups, and first-time hot pot guests.",
  ],
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": "https://centrestjhotpot.ca/first-time-hot-pot-calgary/#article",
      headline: "How Individual Hot Pot Works in Calgary",
      description:
        "A practical guide to individual hot pot, first-time ordering, AYCE hot pot, soup bases, reservations, and location details at Centre Street Japanese HotPot in Calgary.",
      url: "https://centrestjhotpot.ca/first-time-hot-pot-calgary/",
      datePublished: "2026-08-08",
      dateModified: "2026-12-11",
      author: { "@id": "https://centrestjhotpot.ca/#restaurant" },
      about: [
        "first time hot pot Calgary",
        "how does hot pot work",
        "what to order at hot pot",
        "Calgary individual hot pot",
      ],
      mainEntityOfPage: "https://centrestjhotpot.ca/first-time-hot-pot-calgary/",
      publisher: { "@id": "https://centrestjhotpot.ca/#restaurant" },
    },
    {
      "@type": "FAQPage",
      "@id": "https://centrestjhotpot.ca/first-time-hot-pot-calgary/#faq",
      mainEntity: faqs.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

export default function FirstTimeHotPotCalgaryPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SiteNav currentPath="/first-time-hot-pot-calgary/" />

      <section className="page-hero guide-page-hero">
        <div>
          <p className="eyebrow">Your first visit</p>
          <h1>How Individual Hot Pot Works</h1>
          <p className="hero-text">Each guest gets a pot. Pick your own broth, then choose a $19.99 personal set or $28.99 all-you-can-eat.</p>
          <div className="hero-actions"><a className="primary-action" href="https://reservation.centrestjhotpot.ca/book" data-track-label="online_booking" aria-haspopup="dialog" data-reservation-launcher>Book Online</a><Link className="secondary-action" href="/menu">View Menu</Link></div>
        </div>
      </section>

      <section className="content-section">
        <div className="guide-layout">
          <article className="guide-copy">
            <p className="eyebrow">15 soup bases</p>
            <h2>Choosing Your Broth</h2>
            <p>At <Link href="/">Centre Street Japanese HotPot in Calgary</Link>, you can order sukiyaki for a sweet, savoury broth while a friend orders spicy hot pot at the same table.</p>
            <p>Try miso or chicken soup for a milder start. For something tangy, try pickled cabbage.</p><Link className="text-action" href="/menu/#soup-bases">See all 15 soup bases</Link>
          </article>
          <aside className="guide-card">
            <h2>First-visit facts</h2>
            <p><strong>Style:</strong> Taiwanese and Japanese-style individual hot pot</p>
            <p><strong>Soup bases:</strong> 15 choices</p>
            <p><strong>AYCE:</strong> $28.99, soup base included</p>
            <p><strong>Address:</strong> 2213 Centre St N #2243, Calgary, AB T2E 2T4</p>
            <p><strong>Reserve:</strong> <a href="tel:+14034553188">(403) 455-3188</a></p>
          </aside>
        </div>
      </section>

      <section className="weekly-picks">
        <div><p className="eyebrow">How to order</p><h2>Three Easy Steps</h2></div>
        <div className="weekly-picks-grid">
          <article><img src="/assets/dish-sukiyaki-640.webp" srcSet="/assets/dish-sukiyaki-320.webp 320w, /assets/dish-sukiyaki-640.webp 640w, /assets/dish-sukiyaki.webp 1024w" sizes="(max-width: 560px) 112px, (max-width: 1100px) 50vw, 33vw" alt="Individual hot pot soup base at Centre Street Japanese HotPot in Calgary" width="900" height="675" loading="lazy" decoding="async" /><div><h3>Step 1 Pick a soup base</h3><p>Choose a flavour that sounds good to you, then enjoy your own personal pot.</p></div></article>
          <article><img src="/assets/ayce-menu-2026-08-25-fast-360.webp" srcSet="/assets/ayce-menu-2026-08-25-fast-360.webp 360w, /assets/ayce-menu-2026-08-25-fast-480.webp 480w" sizes="(max-width: 560px) 112px, (max-width: 1100px) 50vw, 33vw" alt="All-you-can-eat hot pot menu in Calgary" width="480" height="622" loading="lazy" decoding="async" /><div><h3>Step 2 Choose your meal</h3><p>Pick a Hot Pot Set or AYCE Hot Pot, then order meats through your server for AYCE.</p></div></article>
          <article><img src="/assets/dish-popcorn-chicken-640.webp" srcSet="/assets/dish-popcorn-chicken-320.webp 320w, /assets/dish-popcorn-chicken-640.webp 640w, /assets/dish-popcorn-chicken.webp 1024w" sizes="(max-width: 560px) 112px, (max-width: 1100px) 50vw, 33vw" alt="Taiwanese fried chicken snack for a Calgary hot pot table" width="900" height="675" loading="lazy" decoding="async" /><div><h3>Step 3 Add a shareable side</h3><p>Taiwanese snacks and milk tea are easy additions for friends and family tables.</p></div></article>
        </div>
      </section>

      <section className="content-section">
        <div className="faq-list">
          {faqs.map(([question, answer]) => <article key={question}><h2>{question}</h2><p>{answer}</p></article>)}
          <article><h2>Plan your visit</h2><p>See the <Link href="/calgary-hot-pot-guide">Calgary hot pot guide</Link>, read <Link href="/calgary-taiwanese-hot-pot">Taiwanese hot pot details</Link>, view the <Link href="/ayce-hot-pot-calgary">AYCE Hot Pot page</Link>, or call <a href="tel:+14034553188">(403) 455-3188</a> for today&apos;s availability.</p></article>
        </div>
      </section>
    </main>
  );
}
