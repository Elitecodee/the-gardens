import { SITE_INFO, VENUE_SPACES, FAQS } from "@/data/site";
import { MENU_CATEGORIES } from "@/data/menu";
import { GALLERY_ITEMS } from "@/data/gallery";

const BASE = SITE_INFO.url;

export function buildGlobalGraphSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${BASE}/#website`,
        url: BASE,
        name: SITE_INFO.name,
        description: SITE_INFO.description,
        inLanguage: "en-NG",
        publisher: { "@id": `${BASE}/#organization` },
      },
      {
        "@type": "Organization",
        "@id": `${BASE}/#organization`,
        name: SITE_INFO.name,
        alternateName: ["The Garden, Ikoyi", "RF Gardens Ikoyi"],
        url: BASE,
        logo: {
          "@type": "ImageObject",
          url: `${BASE}/images/logo.png`,
          width: 323,
          height: 187,
        },
        email: SITE_INFO.contact.email,
        telephone: SITE_INFO.contact.eventsTel,
        sameAs: SITE_INFO.socials.map((s) => s.href),
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: SITE_INFO.contact.eventsTel,
            contactType: "reservations",
            areaServed: "NG",
            availableLanguage: ["English"],
          },
          {
            "@type": "ContactPoint",
            telephone: SITE_INFO.contact.foodOrderTel,
            contactType: "customer service",
            description: "Food orders and takeaway enquiries",
            areaServed: "NG",
            availableLanguage: ["English"],
          },
        ],
      },
      {
        "@type": ["Restaurant", "EventVenue"],
        "@id": `${BASE}/#restaurant`,
        name: SITE_INFO.name,
        description: SITE_INFO.description,
        url: BASE,
        image: [
          `${BASE}/images/space-1.jpg`,
          `${BASE}/images/space-3.jpg`,
          `${BASE}/images/dish-4.jpg`,
          `${BASE}/images/cocktail-1.jpg`,
        ],
        logo: `${BASE}/images/logo.png`,
        telephone: SITE_INFO.contact.eventsTel,
        email: SITE_INFO.contact.email,
        priceRange: "₦₦₦",
        currenciesAccepted: "NGN",
        servesCuisine: [
          "Nigerian",
          "Continental",
          "Open-Flame Grill",
          "Suya",
          "Pasta",
          "Pizza",
          "Botanical Cocktails",
        ],
        acceptsReservations: true,
        hasMenu: `${BASE}/menu`,
        maximumAttendeeCapacity: 500,
        parentOrganization: {
          "@type": "Organization",
          name: "RF Gardens (RGF)",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "No. 8 Bayo Kuku Road, Off Alfred Rewane Road, Ikoyi",
          addressLocality: "Ikoyi, Lagos",
          addressRegion: "Lagos State",
          postalCode: "106104",
          addressCountry: "NG",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 6.4531,
          longitude: 3.4375,
        },
        areaServed: [
          { "@type": "AdministrativeArea", name: "Ikoyi, Lagos" },
          { "@type": "AdministrativeArea", name: "Victoria Island, Lagos" },
          { "@type": "AdministrativeArea", name: "Lagos Island, Lagos" },
          { "@type": "AdministrativeArea", name: "Lekki Phase 1, Lagos" },
          { "@type": "State", name: "Lagos State, Nigeria" },
          {
            "@type": "GeoCircle",
            geoMidpoint: {
              "@type": "GeoCoordinates",
              latitude: 6.4531,
              longitude: 3.4375,
            },
            geoRadius: "15000",
          },
        ],
        knowsAbout: [
          "Outdoor dining in Ikoyi, Lagos",
          "Nigerian and continental cuisine",
          "Open-flame grill platters and suya",
          "Botanical signature cocktails",
          "Wedding and corporate event venues in Ikoyi",
          "Urban green spaces in Lagos",
        ],
        hasMap: SITE_INFO.address.mapsUrl,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Monday",
            opens: "09:00",
            closes: "22:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Tuesday",
            opens: "09:00",
            closes: "23:59",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "09:00",
            closes: "01:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Sunday",
            opens: "10:00",
            closes: "23:59",
          },
        ],
        amenityFeature: [
          { "@type": "LocationFeatureSpecification", name: "Outdoor Garden Seating", value: true },
          { "@type": "LocationFeatureSpecification", name: "Indoor Glasshouse Pavilion", value: true },
          { "@type": "LocationFeatureSpecification", name: "Private Event Spaces (Up to 500 Guests)", value: true },
          { "@type": "LocationFeatureSpecification", name: "Signature Cocktail Bar", value: true },
          { "@type": "LocationFeatureSpecification", name: "Food Orders & Takeaway", value: true },
        ],
        containsPlace: VENUE_SPACES.map((space) => ({
          "@type": "EventVenue",
          name: space.name,
          description: space.description,
          image: `${BASE}${space.image}`,
          ...(space.id === "the-glasshouse" ? { maximumAttendeeCapacity: 500 } : {}),
        })),
        potentialAction: {
          "@type": "ReserveAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${BASE}/reservations`,
            actionPlatform: [
              "http://schema.org/DesktopWebPlatform",
              "http://schema.org/MobileWebPlatform",
            ],
          },
          result: {
            "@type": "FoodEstablishmentReservation",
            name: "Table or Private Event Reservation at The Garden Ikoyi",
          },
        },
        sameAs: SITE_INFO.socials.map((s) => s.href),
      },
    ],
  };
}

export function buildFaqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${BASE}${item.path}`,
    })),
  };
}

function parseNairaPrice(priceStr: string): string | undefined {
  const match = priceStr.replace(/,/g, "").match(/₦(\d+)/);
  return match ? match[1] : undefined;
}

export function buildMenuSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": `${BASE}/menu#menu`,
    name: "The Garden Ikoyi Food & Drink Menu",
    description:
      "Complete food and drink menu at The Garden Ikoyi, Lagos — breakfast, garden starters, salads, burgers, Nigerian & continental mains, pasta, pizza, open-flame grill platters, suya, cocktails, mocktails, coffee, wines, and spirits. All prices exclusive of VAT, Consumption Tax & Service Charge.",
    inLanguage: "en-NG",
    hasMenuSection: MENU_CATEGORIES.map((category) => ({
      "@type": "MenuSection",
      name: category.title,
      description: category.subtitle,
      hasMenuItem: category.items.map((item) => {
        const numericPrice = parseNairaPrice(item.price);
        return {
          "@type": "MenuItem",
          name: item.name,
          ...(item.description ? { description: item.description } : {}),
          ...(numericPrice
            ? {
                offers: {
                  "@type": "Offer",
                  price: numericPrice,
                  priceCurrency: "NGN",
                  availability: "https://schema.org/InStock",
                },
              }
            : {}),
        };
      }),
    })),
  };
}

export function buildGallerySchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "The Garden Ikoyi Photo Gallery",
    description:
      "Photography of The Garden Ikoyi venue spaces, lush courtyard, plated dishes, and signature botanical cocktails in Ikoyi, Lagos.",
    url: `${BASE}/gallery`,
    associatedMedia: GALLERY_ITEMS.map((item) => ({
      "@type": "ImageObject",
      name: item.title,
      description: item.alt,
      contentUrl: `${BASE}${item.src}`,
    })),
  };
}

export function buildSpeakableWebPageSchema({
  path,
  name,
  description,
}: {
  path: string;
  name: string;
  description: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${BASE}${path}#webpage`,
    url: `${BASE}${path}`,
    name,
    description,
    isPartOf: { "@id": `${BASE}/#website` },
    about: { "@id": `${BASE}/#restaurant` },
    inLanguage: "en-NG",
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "h2", "[data-aeo-summary]"],
    },
  };
}
