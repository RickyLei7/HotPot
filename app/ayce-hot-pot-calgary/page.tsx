import { directionsUrl } from "../map-links.json";
import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav } from "../site-nav";

export const metadata: Metadata = {
  title: "$28.99 All-You-Can-Eat Hot Pot in Calgary | Centre Street",
  description:
    "AYCE hot pot at Centre Street includes one of 15 broths, AAA beef, lamb, pork and chicken. See kids’ prices, the $5.99 snack upgrade and available times.",
  alternates: {
    canonical: "/ayce-hot-pot-calgary/",
    languages: {
      "en-CA": "/ayce-hot-pot-calgary/",
      "zh-Hant-CA": "/zh-hant/ayce-hot-pot-calgary/",
      "x-default": "/ayce-hot-pot-calgary/",
    },
  },
  openGraph: {
    title: "$28.99 All-You-Can-Eat Hot Pot in Calgary | Centre Street",
    description:
      "AYCE hot pot at Centre Street includes one of 15 broths, AAA beef, lamb, pork and chicken. See kids’ prices, the $5.99 snack upgrade and available times.",
    url: "https://centrestjhotpot.ca/ayce-hot-pot-calgary/",
    images: ["/assets/ayce-menu-2026-08-25-fast-480.webp"],
  },
};

const ayceFaqs = [
  ["What does AYCE mean?", "AYCE means all you can eat. At Centre Street Japanese HotPot, it is $28.99 per person, with one of 15 soup bases included and meats ordered through your server."],
  [
    "Where can I find AYCE hot pot in Calgary?",
    "Centre Street Japanese HotPot serves AYCE hot pot at 2213 Centre St N #2243, Calgary, AB T2E 2T4. Book online or call (403) 455-3188 for larger groups."
  ],
  [
    "How much is all-you-can-eat hot pot for two adults?",
    "Two adults pay $57.98 for hot pot, including one broth each. With the optional 19-snack upgrade for both diners, the total is $69.96. Drinks are extra."
  ],
  [
    "What meats are included with AYCE hot pot?",
    "The AYCE meat selection includes AAA beef, lamb, pork, and chicken. Each serving is 100g and is ordered through your server."
  ],
  [
    "Can I add all-you-can-eat snacks?",
    "Yes. Add 19 all-you-can-eat appetizers for +$5.99 per person. Everyone at the same table must upgrade. Options include Taiwanese fried chicken, takoyaki, crispy chicken cutlet, golden fried buns, crispy squid legs, spring rolls, fries, and more."
  ],
  [
    "How do I order more meat during AYCE?",
    "Ask your server for another 100 g portion of AAA beef, lamb, pork or chicken. Order a little at a time to avoid waste. AYCE is for dine-in only."
  ],
  [
    "How do I reserve an AYCE table?",
    "Book online and check the result page. Your table is booked when it says “Confirmed”. If confirmation is pending, wait for our confirmation or call (403) 455-3188 before visiting."
  ],
  [
    "How much is AYCE for children?",
    "Under 100 cm: free. From 100–140 cm: $12.99. Over 140 cm: adult price."
  ],
  [
    "Can I come for a weekend hot pot lunch?",
    "Yes. We open at noon on Saturday and Sunday and at 5 PM on weekdays. We close at 10:30 PM every day."
  ]
];

const ayceSnackGroups = [
  {
    title: "Signature favourites",
    snacks: [
      "Signature Taiwanese Fried Chicken",
      "Takoyaki (6 pcs)",
      "Crispy Chicken Cutlet",
      "Crispy Squid Legs",
    ],
  },
  {
    title: "Dumplings & rolls",
    snacks: [
      "Crispy Wontons (8 pcs)",
      "Deep Fried Dumplings (8 pcs)",
      "Chicken Spring Rolls (6 pcs)",
      "Veggie Spring Rolls (5 pcs)",
    ],
  },
  {
    title: "Crispy sides",
    snacks: [
      "Golden Fried Buns",
      "Deep Fried King Mushroom",
      "Popcorn Chicken",
      "Chinese Donut",
      "French Fries",
      "Sweet Potato Fries",
      "Golden Onion Rings",
    ],
  },
  {
    title: "Hot pot extras",
    snacks: [
      "Fish Balls (6 pcs)",
      "Korean Fish Cake",
      "Luncheon Meat (Spam)",
      "Edamame",
    ],
  },
];

const ayceSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://centrestjhotpot.ca/ayce-hot-pot-calgary/#webpage",
      dateModified: "2027-01-01",
      name: "$28.99 All-You-Can-Eat Hot Pot in Calgary | Centre Street",
      description:
        "AYCE hot pot at Centre Street includes one of 15 broths, AAA beef, lamb, pork and chicken. See kids’ prices, the $5.99 snack upgrade and available times.",
      url: "https://centrestjhotpot.ca/ayce-hot-pot-calgary/",
      about: [
        "AYCE hot pot Calgary",
        "all you can eat hot pot Calgary",
        "hot pot Calgary",
        "hot pot near me",
      ],
      mainEntityOfPage: "https://centrestjhotpot.ca/ayce-hot-pot-calgary/",
      publisher: {
        "@id": "https://centrestjhotpot.ca/#restaurant",
      },
    },
    {
      "@type": "Offer",
      "@id": "https://centrestjhotpot.ca/ayce-hot-pot-calgary/#offer",
      name: "All-You-Can-Eat Hot Pot",
      price: "28.99",
      priceCurrency: "CAD",
      availability: "https://schema.org/InStock",
      itemOffered: {
        "@type": "MenuItem",
        name: "AYCE Hot Pot",
        description:
          "All-you-can-eat hot pot with soup base included and server-ordered meats.",
      },
      seller: {
        "@id": "https://centrestjhotpot.ca/#restaurant",
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://centrestjhotpot.ca/ayce-hot-pot-calgary/#faq",
      mainEntity: ayceFaqs.map(([question, answer]) => ({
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

export default function AyceHotPotCalgaryPage() {
  return (
    <main>
      <link rel="preload" as="image" href="/assets/dish-sukiyaki-540-menu.webp" media="(max-width: 760px)" fetchPriority="high" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ayceSchema) }}
      />
      <SiteNav currentPath="/ayce-hot-pot-calgary/" />

      <section className="page-hero menu-page-hero">
        <div>
          <p className="eyebrow">Centre Street · Tuxedo Park</p>
          <h1>All-You-Can-Eat Hot Pot in Calgary</h1>
          <p className="hero-text">
            <strong>$28.99 per adult · Soup base included.</strong> Everyone gets their own pot. Choose from 15 broths, then order AAA beef, lamb, pork or chicken through your server.
          </p>
          <div className="hero-actions">
            <a className="primary-action" href="https://reservation.centrestjhotpot.ca/book" data-track-label="online_booking" aria-haspopup="dialog" data-reservation-launcher>
              Book Online
            </a>
            <a className="secondary-action" href={directionsUrl} target="_blank" rel="noreferrer">
              Get Directions
            </a>
            <Link className="secondary-action" href="/menu/#ayce-hotpot">
              View AYCE Menu
            </Link>
          </div>
          <p className="hero-availability">Book online for your preferred date · 2213 Centre St N #2243</p>
        </div>
      </section>

      <section className="ayce-promo" id="ayce-details">
        <div className="ayce-copy">
          <p className="eyebrow">AYCE menu</p>
          <h2>What $28.99 includes</h2>
          <p>
            Try sukiyaki while a friend picks spicy or tomato broth. See all <Link href="/menu/#soup-bases">15 soup bases</Link>.
            Ask your server for more meat in 100 g portions. Drinks and the snack upgrade are extra.
          </p>
          <p><strong>Children’s prices by height.</strong> Under 100 cm: free. 100–140 cm: $12.99. Over 140 cm: adult price.</p>
          <div className="combo-price-grid">
            <article>
              <span>$28.99</span>
              <h3>AYCE Hot Pot</h3>
              <p>Soup base included. Meat is ordered through your server.</p>
            </article>
            <article>
              <span>+$5.99</span>
              <h3>Snack Upgrade</h3>
              <p>Choose from 19 all-you-can-eat appetizers. Everyone at the table must upgrade.</p>
            </article>
          </div>
          <div className="ayce-actions">
            <a className="secondary-action" href="#ayce-snacks">See All 19 Snacks</a>
          </div>
        </div>
        <a className="ayce-card poster-thumbnail" href="#ayce-poster" aria-label="View the complete AYCE menu poster">
          <span className="price-badge">$28.99</span>
          <picture>
            <source media="(max-width: 560px)" srcSet="/assets/ayce-menu-420-mobile.webp" />
            <img src="/assets/ayce-menu-2026-08-25-fast-360.webp" srcSet="/assets/ayce-menu-2026-08-25-fast-360.webp 360w, /assets/ayce-menu-2026-08-25-fast-480.webp 480w" sizes="(max-width: 760px) calc(100vw - 32px), 420px" alt="AYCE Hot Pot poster with $28.99 pricing and all 19 appetizer upgrade items" width="480" height="622" loading="lazy" decoding="async" />
          </picture>
          <strong className="poster-open-label">View full menu</strong>
        </a>
      </section>

      <section className="poster-modal" id="ayce-poster" role="dialog" aria-modal="true" aria-labelledby="ayce-poster-title" data-close-target="ayce-details">
        <a className="modal-backdrop" href="#ayce-details" aria-label="Close full AYCE menu" />
        <div className="poster-frame">
          <span className="modal-label" id="ayce-poster-title">Full AYCE menu</span>
          <a className="modal-close" href="#ayce-details" aria-label="Close full AYCE menu">Close</a>
          <img src="/assets/ayce-menu-2026-08-25-fast-360.webp" data-full-src="/assets/ayce-menu-2026-08-24-599.webp" alt="Complete AYCE Hot Pot menu with $28.99 pricing and 19 appetizer choices" width="1200" height="1553" loading="lazy" decoding="async" />
        </div>
      </section>

      <section className="ayce-reserve-strip" aria-label="AYCE reservations and location">
        <div>
          <strong>Planning AYCE today?</strong>
          <span>Mon-Fri 5-10:30 PM · Sat-Sun 12-10:30 PM</span>
        </div>
        <div className="ayce-reserve-actions">
          <a className="primary-action" href="https://reservation.centrestjhotpot.ca/book" data-track-label="online_booking" aria-haspopup="dialog" data-reservation-launcher>Book Online</a>
          <a className="secondary-action dark" href={directionsUrl} target="_blank" rel="noreferrer">Directions</a>
        </div>
      </section>

      <section className="menu-section" id="ayce-snacks">
        <div className="section-heading">
          <p className="eyebrow">All-you-can-eat snack upgrade</p>
          <h2>Add 19 AYCE Snacks for +$5.99</h2>
          <p>The upgrade is per person, and everyone at the table must join.</p>
        </div>
        <div className="ayce-snack-directory" aria-label="19 all-you-can-eat snack choices by category">
          {ayceSnackGroups.map((group) => (
            <section className="ayce-snack-group" key={group.title}>
              <h3>{group.title}<span>{group.snacks.length} choices</span></h3>
              <ul>
                {group.snacks.map((snack) => <li key={snack}>{snack}</li>)}
              </ul>
            </section>
          ))}
        </div>
        <div className="combo-actions">
          <a className="primary-action" href="/menu/centre-street-ayce-web-20261215.pdf" target="_blank" rel="noreferrer">View AYCE PDF</a>
          <a className="secondary-action dark" href="/menu/centre-street-ayce-menu-2026-08.pdf?v=20260824-599" download>Download original PDF</a>
        </div>
      </section>

      <section className="weekly-picks">
        <div>
          <p className="eyebrow">Snack upgrade</p>
          <h2>Add all-you-can-eat snacks to the hot pot table</h2>
        </div>
        <div className="weekly-picks-grid">
          <article>
            <img src="/assets/ayce-signature-fried-chicken-2026-09-21-320.webp" srcSet="/assets/ayce-signature-fried-chicken-2026-08-18-160.webp 160w, /assets/ayce-signature-fried-chicken-2026-09-21-224.webp 224w, /assets/ayce-signature-fried-chicken-2026-08-18-320.webp 320w, /assets/ayce-signature-fried-chicken-2026-08-18-640.webp 640w" sizes="(max-width: 560px) 112px, (max-width: 1100px) 50vw, 33vw" alt="Signature Taiwanese fried chicken for AYCE snack upgrade" width="640" height="360" loading="lazy" decoding="async" />
            <div>
              <h3>Signature Taiwanese Fried Chicken</h3>
              <p>Hot, crispy, and made to order as part of the AYCE snack upgrade.</p>
            </div>
          </article>
          <article>
            <picture><source media="(max-width: 560px)" srcSet="/assets/table-menu/takoyaki-320.webp" /><img src="/assets/table-menu/takoyaki-320.webp" srcSet="/assets/table-menu/takoyaki-320.webp 320w, /assets/table-menu/takoyaki-640.webp 640w" sizes="(max-width: 560px) 112px, (max-width: 1100px) 50vw, 33vw" alt="Takoyaki for AYCE snack upgrade in Calgary" width="320" height="240" loading="lazy" decoding="async" /></picture>
            <div>
              <h3>Takoyaki</h3>
              <p>Six-piece takoyaki with sauce and bonito flakes.</p>
            </div>
          </article>
          <article>
            <img src="/assets/ayce-snacks/crispy-chicken-cutlet-320.webp" srcSet="/assets/ayce-snacks/crispy-chicken-cutlet-200.webp 200w, /assets/ayce-snacks/crispy-chicken-cutlet-320.webp 320w" sizes="(max-width: 560px) 112px, (max-width: 1100px) 50vw, 33vw" alt="Crispy chicken cutlet" width="320" height="220" loading="lazy" decoding="async" />
            <div>
              <h3>More snack choices</h3>
              <p>Crispy chicken cutlet, golden fried buns, and crispy squid legs are also available.</p>
            </div>
          </article>
        </div>
      </section>

      <section className="content-section">
        <div className="faq-list">
          {ayceFaqs.map(([question, answer]) => (
            <article key={question}>
              <h2>{question}</h2>
              <p>{answer}</p>
            </article>
          ))}
          <article>
            <h2>Related Calgary hot pot pages</h2>
            <p>
              Browse the <Link href="/menu">full menu</Link>, read the{" "}
              <Link href="/calgary-hot-pot-guide">Calgary hot pot guide</Link>, or check{" "}
              <Link href="/contact">location and hours</Link>.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
