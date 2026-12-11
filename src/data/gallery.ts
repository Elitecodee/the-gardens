export type GalleryCategory = "all" | "spaces" | "culinary" | "cocktails";

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: Exclude<GalleryCategory, "all">;
  span?: "tall" | "wide" | "square";
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g-1",
    src: "/images/space-1.jpg",
    alt: "The Garden Ikoyi lush outdoor pavilion and seating",
    title: "The Garden Pavilion",
    category: "spaces",
    span: "wide",
  },
  {
    id: "g-2",
    src: "/images/dish-1.jpg",
    alt: "Signature plated culinary dish at The Garden Ikoyi",
    title: "Chef's Garden Plating",
    category: "culinary",
    span: "square",
  },
  {
    id: "g-3",
    src: "/images/cocktail-1.jpg",
    alt: "Botanical signature cocktail served at The Garden Ikoyi",
    title: "Botanical Signature Cocktail",
    category: "cocktails",
    span: "tall",
  },
  {
    id: "g-4",
    src: "/images/space-2.jpg",
    alt: "Open-air greenery and dining ambience at Bayo Kuku Road",
    title: "Canopy Ambience",
    category: "spaces",
    span: "square",
  },
  {
    id: "g-5",
    src: "/images/pizza.jpg",
    alt: "Artisanal stone-baked Garden Pizza",
    title: "The Garden Pizza",
    category: "culinary",
    span: "square",
  },
  {
    id: "g-6",
    src: "/images/space-3.jpg",
    alt: "The Astro Turf open-air courtyard",
    title: "The Astro Turf",
    category: "spaces",
    span: "wide",
  },
  {
    id: "g-7",
    src: "/images/dish-4.jpg",
    alt: "Fresh off the grill platter at The Garden Ikoyi",
    title: "Fresh Off The Grill",
    category: "culinary",
    span: "square",
  },
  {
    id: "g-8",
    src: "/images/cocktail-2.jpg",
    alt: "Handcrafted evening cocktail at The Garden bar",
    title: "Evening Mixology",
    category: "cocktails",
    span: "square",
  },
  {
    id: "g-9",
    src: "/images/space-5.jpg",
    alt: "The Deck covered terrace seating",
    title: "The Deck Terrace",
    category: "spaces",
    span: "square",
  },
  {
    id: "g-10",
    src: "/images/dish-5.jpg",
    alt: "Curated main course served at The Garden Ikoyi",
    title: "Signature Main Course",
    category: "culinary",
    span: "wide",
  },
  {
    id: "g-11",
    src: "/images/space-7.jpg",
    alt: "The Cabana intimate lounge area",
    title: "The Cabana Lounge",
    category: "spaces",
    span: "square",
  },
  {
    id: "g-12",
    src: "/images/dish-6.jpg",
    alt: "Artisanal pasta and seafood dish",
    title: "Coastal Pasta Craft",
    category: "culinary",
    span: "square",
  },
  {
    id: "g-13",
    src: "/images/space-8.jpg",
    alt: "Evening lighting across The Garden Ikoyi",
    title: "Twilight in Ikoyi",
    category: "spaces",
    span: "square",
  },
  {
    id: "g-14",
    src: "/images/dish-7.jpg",
    alt: "Platter spread for sharing at The Garden",
    title: "Shared Table Feast",
    category: "culinary",
    span: "wide",
  },
  {
    id: "g-15",
    src: "/images/space-9.jpg",
    alt: "Lush flora and manicured garden pathways",
    title: "Urban Green Sanctuary",
    category: "spaces",
    span: "square",
  },
  {
    id: "g-16",
    src: "/images/dish-8.jpg",
    alt: "Morning breakfast and brunch spread",
    title: "Morning at The Garden",
    category: "culinary",
    span: "square",
  },
];
