import { HomepageMenu } from "./homepage-menu";

const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://centrestjhotpot.ca/#website",
      url: "https://centrestjhotpot.ca/",
      name: "Centre Street Japanese HotPot",
      alternateName: "鼎鑽火鍋",
      inLanguage: ["en-CA", "zh-Hant-CA"],
      publisher: { "@id": "https://centrestjhotpot.ca/#restaurant" },
    },
    {
      "@type": "WebPage",
      "@id": "https://centrestjhotpot.ca/#webpage",
      url: "https://centrestjhotpot.ca/",
      name: "Japanese Hot Pot in Calgary | $28.99 AYCE at Centre Street",
      description: "All-you-can-eat hot pot in Calgary for $28.99 per person. Choose one of 15 broths for your own pot, or try a $19.99 personal set. See the menu and book online.",
      inLanguage: "en-CA",
      isPartOf: { "@id": "https://centrestjhotpot.ca/#website" },
      about: { "@id": "https://centrestjhotpot.ca/#restaurant" },
      mainEntity: { "@id": "https://centrestjhotpot.ca/#restaurant" },
      primaryImageOfPage: { "@type": "ImageObject", url: "https://centrestjhotpot.ca/assets/dish-sukiyaki.webp" },
      dateModified: "2026-12-11",
    },
    {
      "@type": "Restaurant",
      "@id": "https://centrestjhotpot.ca/#restaurant",
      name: "Centre Street Japanese HotPot",
      alternateName: ["Centre Street Japanese Hotpot", "鼎鑽火鍋"],
      description: "Calgary restaurant serving $28.99 AYCE hot pot, $19.99 personal hot pot, Taiwanese beef noodle soup, rice and noodle meals, snacks, and milk tea.",
      url: "https://centrestjhotpot.ca/",
      logo: "https://centrestjhotpot.ca/assets/brand-logo-wide.webp",
      telephone: "+1-403-455-3188",
      email: "info@centrestjhotpot.ca",
      image: [
        "https://centrestjhotpot.ca/assets/dish-spicy.webp",
        "https://centrestjhotpot.ca/assets/soup-lineup.webp",
        "https://centrestjhotpot.ca/assets/light-meals/fried-chicken-rice-noodle-1024.webp",
      ],
      inLanguage: ["en-CA", "zh-Hant-CA"],
      servesCuisine: ["Taiwanese Hot Pot", "Japanese-style Hot Pot", "Hot Pot", "Taiwanese", "Bubble Tea"],
      priceRange: "$$",
      areaServed: { "@type": "City", name: "Calgary" },
      address: { "@type": "PostalAddress", streetAddress: "2213 Centre St N #2243", addressLocality: "Calgary", addressRegion: "AB", postalCode: "T2E 2T4", addressCountry: "CA" },
      geo: { "@type": "GeoCoordinates", latitude: 51.0722307, longitude: -114.0630498 },
      hasMap: "https://www.google.com/maps/place/Centre+Street+Japanese+Hotpot/@51.072234,-114.0656247,17z",
      openingHoursSpecification: [
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "17:00", closes: "22:30" },
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Saturday", "Sunday"], opens: "12:00", closes: "22:30" },
      ],
      menu: "https://centrestjhotpot.ca/menu/",
      hasMenu: "https://centrestjhotpot.ca/menu/",
      acceptsReservations: true,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Centre Street Japanese HotPot dining options",
        itemListElement: [
          { "@type": "Offer", name: "Personal Hot Pot", price: "19.99", priceCurrency: "CAD", description: "Includes one of 15 soup bases, one large vegetable set, one meat, and one rice or noodle side." },
          { "@type": "Offer", name: "All-You-Can-Eat Hot Pot", price: "28.99", priceCurrency: "CAD", description: "Soup base included with AAA beef, lamb, pork, or chicken ordered through the server." },
          { "@type": "Offer", name: "All-You-Can-Eat Snacks Upgrade", price: "5.99", priceCurrency: "CAD", description: "Optional 19-snack all-you-can-eat upgrade per person. Everyone at the same table must upgrade." },
          { "@type": "Offer", name: "Solo Hot Pot Combo", price: "24.99", priceCurrency: "CAD", description: "One personal hot pot and one drink." },
          { "@type": "Offer", name: "Couple Hot Pot Combo", price: "58.99", priceCurrency: "CAD", description: "Two personal hot pots, two drinks, and one appetizer." },
        ],
      },
      potentialAction: { "@type": "ReserveAction", target: { "@type": "EntryPoint", urlTemplate: "https://reservation.centrestjhotpot.ca/book", actionPlatform: ["https://schema.org/DesktopWebPlatform", "https://schema.org/MobileWebPlatform"] }, result: { "@type": "Reservation", name: "Table reservation" } },
      sameAs: [
        "https://www.instagram.com/centrestreetjapanesehotpot/",
        "https://www.facebook.com/CentreStreetJapaneseHotPot",
        "https://www.threads.com/@centrestreetjapanesehotpot",
        "https://www.tiktok.com/@centrestjhotpot",
        "https://www.xiaohongshu.com/user/profile/65408e340000000030030828",
      ],
    },
  ],
};

export default function Home() {
  return (
    <>
      <link rel="preload" as="image" fetchPriority="high" href="/assets/dish-sukiyaki-640.webp" imageSrcSet="/assets/dish-sukiyaki-320.webp 320w, /assets/dish-sukiyaki-640.webp 640w, /assets/dish-sukiyaki-768.webp 768w, /assets/dish-sukiyaki-1024-home.webp 1024w" imageSizes="(max-width: 560px) calc(100vw - 32px), (max-width: 622px) 90vw, (max-width: 1100px) 560px, (max-width: 1333px) 42vw, 560px" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }} />
      <HomepageMenu language="en" />
    </>
  );
}
