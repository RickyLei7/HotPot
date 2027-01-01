import type { Metadata } from "next";
import { SiteNav } from "../site-nav";

export const metadata: Metadata = {
  title: "Calgary Hot Pot FAQ | Prices, Hours & Online Booking",
  description:
    "Compare $28.99 all-you-can-eat and $19.99 personal hot pot at Centre Street in Calgary. Check kids’ prices, group seating, hours and how to book.",
  alternates: {
    canonical: "/faq/",
    languages: {
      "en-CA": "/faq/",
      "zh-Hant-CA": "/zh-hant/faq/",
      "x-default": "/faq/",
    },
  },
  openGraph: {
    title: "Calgary Hot Pot FAQ | Prices, Hours & Online Booking",
    description:
      "Compare $28.99 all-you-can-eat and $19.99 personal hot pot at Centre Street in Calgary. Check kids’ prices, group seating, hours and how to book.",
    url: "https://centrestjhotpot.ca/faq/",
    images: ["/assets/dish-spicy-640-perf.webp"],
  },
};

const faqs = [
  [
    "How much is all-you-can-eat hot pot in Calgary?",
    "At Centre Street Japanese HotPot in Calgary, all-you-can-eat hot pot is $28.99 per person. Each guest chooses one of 15 included soup bases. Order AAA beef, lamb, pork or chicken through your server.",
    "/ayce-hot-pot-calgary/",
    "See AYCE details"
  ],
  [
    "How much is personal hot pot?",
    "Personal hot pot is $19.99. It includes one soup base, a large vegetable set, one meat and one rice or noodle side.",
    "/menu/#hotpot-set",
    "View personal hot pot"
  ],
  [
    "What does the $5.99 snack upgrade include?",
    "Add 19 all-you-can-eat snacks for $5.99 per person. Everyone at the same table must upgrade. Choices include Taiwanese fried chicken, takoyaki and golden fried buns.",
    "/ayce-hot-pot-calgary/#ayce-snacks",
    "See all 19 snacks"
  ],
  [
    "How much is AYCE for children?",
    "Children under 100 cm eat free. Children 100–140 cm are $12.99. Over 140 cm, the adult price applies.",
    "/ayce-hot-pot-calgary/",
    "View AYCE pricing"
  ],
  [
    "How do I book a table?",
    "Book online and check the result page. Your table is booked when it says “Confirmed”. If confirmation is pending, wait for our confirmation or call (403) 455-3188 before visiting.",
    "https://reservation.centrestjhotpot.ca/book",
    "Book Online"
  ],
  [
    "Can our group sit together?",
    "Our tables are fixed, so groups of 5 or more may be seated at separate tables. Add a seating request when you book or call us to discuss your group.",
    "tel:+14034553188",
    "Call (403) 455-3188"
  ],
  [
    "How long will you hold my table?",
    "We hold your table for 10 minutes after your confirmed booking time. If you’re running late, please call us.",
    "tel:+14034553188",
    "Call the restaurant"
  ],
  [
    "What are your opening hours?",
    "Monday–Friday: 5:00–10:30 PM. Saturday–Sunday: noon–10:30 PM.",
    "/contact/",
    "Location and hours"
  ],
  [
    "Where is Centre Street Japanese HotPot?",
    "Find us at 2213 Centre St N #2243, Calgary, AB T2E 2T4.",
    "/contact/",
    "Get directions"
  ],
  [
    "What soup bases can I choose?",
    "Choose from 15 soup bases, including Sukiyaki, Tomato, Miso, Spicy and Tom Yum Kung. Each guest can choose their own soup base.",
    "/menu/#soup-bases",
    "View soup bases"
  ],
  [
    "Do you have solo and couple combos?",
    "The $24.99 Solo Combo includes one personal hot pot and one drink. The $58.99 Couple Combo includes two personal hot pots, two drinks and one appetizer.",
    "/menu/#combo-specials",
    "View combos"
  ],
  [
    "What should I order on my first visit?",
    "Choose the $19.99 personal hot pot for a complete set, or $28.99 AYCE if you want to order more meat. Then choose your soup base.",
    "/first-time-hot-pot-calgary/",
    "Read the first-visit guide"
  ]
];

export default function FaqPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    dateModified: "2027-01-01",
    mainEntity: faqs.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <SiteNav currentPath="/faq/" />

      <section className="page-hero faq-page-hero">
        <div>
          <p className="eyebrow">FAQ</p>
          <h1>Hot Pot Prices &amp; Reservations</h1>
          <p className="hero-text">
            Check kids’ prices, group seating and opening hours before you book.
          </p>
        </div>
      </section>

      <section className="content-section">
        <div className="faq-list">
          {faqs.map(([question, answer, href, label]) => (
            <article key={question}>
              <h2>{question}</h2>
              <p>{answer}</p>
              <a className="card-action" href={href} {...(href.startsWith("https://reservation.") ? { "data-track-label": "online_booking", "aria-haspopup": "dialog" as const, "data-reservation-launcher": true } : {})}>{label}</a>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
