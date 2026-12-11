export const SITE_INFO = {
  name: "The Garden Ikoyi",
  shortName: "The Garden",
  tagline: "An Urban Botanical Sanctuary in the Heart of Ikoyi",
  description:
    "The Garden Ikoyi is an urban green space, restaurant, and versatile event venue at No. 8 Bayo Kuku Road, Ikoyi, Lagos. Dine beneath mature trees, enjoy signature cocktails, or host unforgettable gatherings.",
  url: "https://thegardenikoyi.com",
  address: {
    street: "No. 8 Bayo Kuku Road",
    area: "Off Alfred Rewane Road, Ikoyi",
    city: "Lagos",
    country: "Nigeria",
    full: "No. 8 Bayo Kuku Road, Ikoyi, Lagos State, Nigeria",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=No+8+Bayo+Kuku+Road+Ikoyi+Lagos+Nigeria",
  },
  contact: {
    foodOrderPhone: "+234 816 215 9198",
    foodOrderTel: "+2348162159198",
    eventsPhone: "+234 812 423 0942",
    eventsTel: "+2348124230942",
    whatsappNumber: "2348124230942",
    foodWhatsappNumber: "2348162159198",
    email: "thegardenikoyi@gmail.com",
  },
  hours: [
    { days: "Monday", time: "9:00 AM – 10:00 PM" },
    { days: "Tuesday", time: "9:00 AM – 12:00 AM" },
    { days: "Wednesday – Saturday", time: "9:00 AM – 1:00 AM" },
    { days: "Sunday", time: "10:00 AM – 12:00 AM" },
  ],
  socials: [
    {
      name: "Instagram",
      href: "https://www.instagram.com/thegardenikoyi/?hl=en",
      handle: "@thegardenikoyi",
    },
    {
      name: "X (Twitter)",
      href: "https://twitter.com/thegardenikoyi?lang=en",
      handle: "@thegardenikoyi",
    },
    {
      name: "TikTok",
      href: "https://www.tiktok.com/discover/the-garden-ikoyi?lang=en",
      handle: "@thegardenikoyi",
    },
  ],
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Menu", href: "/menu" },
    { label: "Gallery", href: "/gallery" },
    { label: "Reservations", href: "/reservations" },
  ],
} as const;

export interface VenueSpace {
  id: string;
  name: string;
  subtitle: string;
  capacity: string;
  setting: string;
  description: string;
  idealFor: string[];
  image: string;
}

export const VENUE_SPACES: VenueSpace[] = [
  {
    id: "the-glasshouse",
    name: "The Glasshouse",
    subtitle: "Architectural Elegance & Grand Gatherings",
    capacity: "Up to 500 Guests",
    setting: "Indoor Climate-Controlled Pavilion",
    description:
      "Perfect for large celebrations such as weddings, conferences, and galas. Framed by greenery and natural light, The Glasshouse provides a refined backdrop with elegant interiors and modern amenities.",
    idealFor: ["Weddings & Receptions", "Corporate Galas", "Brand Launches", "Conferences"],
    image: "/images/space-1.jpg",
  },
  {
    id: "the-astro-turf",
    name: "The Astro Turf",
    subtitle: "Open-Air Lawn Beneath Mature Trees",
    capacity: "Flexible Open-Air Layout",
    setting: "Lush Outdoor Courtyard",
    description:
      "Ideal for outdoor events like garden parties, cocktail receptions, and family gatherings. Surrounded by lush greenery, this tranquil open-air lawn adapts effortlessly to any celebration or theme.",
    idealFor: ["Garden Parties", "Cocktail Receptions", "Family Celebrations", "Pop-Up Experiences"],
    image: "/images/space-3.jpg",
  },
  {
    id: "the-deck",
    name: "The Deck",
    subtitle: "Elevated Dining & Social Atmosphere",
    capacity: "Intimate & Mid-Size Groups",
    setting: "Covered Outdoor Terrace",
    description:
      "A warm, inviting terrace space crafted for unhurried dining, weekend brunches, and twilight drinks. The Deck bridges the serenity of the garden with lively culinary energy.",
    idealFor: ["Weekend Brunches", "Birthday Dinners", "Social Mixers", "Live Music Evenings"],
    image: "/images/space-5.jpg",
  },
  {
    id: "the-cabana",
    name: "The Cabana",
    subtitle: "Private Lounge & Intimate Hospitality",
    capacity: "Private & Small Groups",
    setting: "Secluded Lounge Setting",
    description:
      "A more intimate space tailored for smaller gatherings, executive business meetings, or private dinners. The Cabana offers a cozy atmosphere with sophisticated décor and attentive service.",
    idealFor: ["Private Dinners", "Executive Meetings", "Anniversaries", "VIP Lounge Seating"],
    image: "/images/space-7.jpg",
  },
];

export const FAQS = [
  {
    question: "Do I need a reservation to dine at The Garden Ikoyi?",
    answer:
      "Walk-in guests are welcome daily during opening hours. However, for weekend evenings, group dining, or specific seating areas like The Deck and The Cabana, we strongly recommend booking ahead via our Reservations page or WhatsApp (+234 812 423 0942).",
  },
  {
    question: "Can I host a private event, wedding, or corporate gathering?",
    answer:
      "Yes. Created by RF Gardens (RGF), our spaces—including The Glasshouse (accommodating up to 500 guests), The Astro Turf, The Deck, and The Cabana—can be customized for weddings, corporate conferences, cocktail receptions, and intimate celebrations.",
  },
  {
    question: "How do I place a food order for pickup or delivery?",
    answer:
      "You can place food orders directly by calling or messaging our dedicated Food Order line on +234 816 215 9198 during kitchen operating hours.",
  },
  {
    question: "Are menu prices inclusive of taxes and service charge?",
    answer:
      "All listed food and drink prices on our menu are exclusive of VAT, Consumption Tax, and Service Charge.",
  },
  {
    question: "Where is The Garden Ikoyi located and what are your hours?",
    answer:
      "We are located at No. 8 Bayo Kuku Road, off Alfred Rewane Road, Ikoyi, Lagos. We open Monday (9am–10pm), Tuesday (9am–12am), Wednesday to Saturday (9am–1am), and Sunday (10am–12am).",
  },
];
