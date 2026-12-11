export type MenuGroup = "food" | "drinks" | "cellar";

export interface MenuItem {
  name: string;
  price: string;
  description?: string;
  note?: string;
  featured?: boolean;
}

export interface MenuCategory {
  id: string;
  title: string;
  subtitle?: string;
  group: MenuGroup;
  items: MenuItem[];
}

export const MENU_GROUPS: { id: "all" | MenuGroup; label: string }[] = [
  { id: "all", label: "Full Menu" },
  { id: "food", label: "Kitchen & Grill" },
  { id: "drinks", label: "Cocktails, Cafe & Bar" },
  { id: "cellar", label: "Wines, Spirits & Shisha" },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "breakfast",
    title: "Breakfast",
    subtitle: "Morning classics & garden favorites",
    group: "food",
    items: [
      {
        name: "Nigerian Breakfast",
        price: "₦13,500",
        description:
          "Boiled yam paired with eggs cooked in a rich, savory tomato sauce. Swap yam for golden plantain on request.",
        featured: true,
      },
      {
        name: "The Garden Sunrise",
        price: "₦18,000",
        description:
          "Classic breakfast platter with eggs, chicken sausage, grilled tomatoes, crispy bacon, sautéed mushrooms, buttered toast, and baked beans.",
        featured: true,
      },
      {
        name: "Philly Cheesesteak",
        price: "₦20,000",
        description:
          "Juicy beef strips sautéed with peppers and onions, topped with melted cheese in a toasted roll.",
      },
      {
        name: "Steak & Eggs",
        price: "₦20,000",
        description: "Grilled steak paired with perfectly cooked eggs for a hearty breakfast classic.",
      },
      {
        name: "Pancakes & Berries",
        price: "₦15,000",
        description: "Soft, stackable pancakes topped with fresh berries and drizzled with syrup.",
      },
      {
        name: "Stuffed Omelette",
        price: "₦13,000",
        description: "Fluffy omelette filled with cheese, veggies, and your choice of protein, served with toast.",
      },
      {
        name: "Cheese Omelette",
        price: "₦12,000",
        description: "Served with a side of buttered toast.",
      },
      {
        name: "Chicken & Waffles",
        price: "₦8,500",
        description: "Crispy fried chicken served on warm waffles with a sweet-and-savory finish.",
      },
      {
        name: "Tapioca & Berries",
        price: "₦8,500",
        description: "Light, creamy tapioca pudding topped with fresh berries for a refreshing start.",
      },
      {
        name: "French Toast",
        price: "₦8,000",
        description: "Golden, fluffy brioche soaked in spiced custard, served with syrup.",
      },
      {
        name: "Brown Butter Pancakes",
        price: "₦6,500",
        description: "Fluffy pancakes infused with nutty brown butter, served with syrup and fresh toppings.",
      },
      {
        name: "Plain Omelette",
        price: "₦6,000",
        description: "Served with a side of toast.",
      },
    ],
  },
  {
    id: "starters",
    title: "Garden Starters",
    subtitle: "Small plates crafted for sharing",
    group: "food",
    items: [
      {
        name: "Peppered Snails",
        price: "₦21,000",
        description: "Succulent snails tossed in a spicy medley with golden plantains.",
        featured: true,
      },
      {
        name: "Pepper Soup (Goat Meat or Catfish)",
        price: "₦17,000",
        description: "A rich, aromatic Nigerian pepper soup served with tender goat meat or fresh catfish.",
      },
      {
        name: "Krispy Chicken Wings",
        price: "₦15,000",
        description: "Crispy battered chicken wings served with a tangy bourbon dipping sauce.",
      },
      {
        name: "The Garden Sliders",
        price: "₦15,000",
        description: "Mini grilled beef patty sliders topped with caramelized onions.",
      },
      {
        name: "Spicy Gizzard",
        price: "₦15,000",
        description: "Tender spiced gizzard tossed in our signature pepper sauce.",
      },
      {
        name: "Spring Roll",
        price: "₦7,000",
        description: "Crisp golden vegetable spring rolls.",
      },
    ],
  },
  {
    id: "salads",
    title: "Salads",
    subtitle: "Crisp garden greens & fresh dressings",
    group: "food",
    items: [
      {
        name: "Prawn Avocado Salad",
        price: "₦21,000",
        description:
          "Fresh lettuce, tomatoes, cucumber, sweet corn, avocado, and prawns drizzled with herb lemon aioli.",
      },
      {
        name: "Chicken Caesar Salad",
        price: "₦18,000",
        description: "Crisp lettuce, grilled chicken fillet, croutons, and parmesan in classic Caesar dressing.",
      },
      {
        name: "The Garden Salad",
        price: "₦17,000",
        description:
          "Vibrant medley of lettuce, tomatoes, cucumbers, cabbage, carrots, sweetcorn, chicken breast, and hard-boiled eggs.",
      },
    ],
  },
  {
    id: "burgers-sandwiches",
    title: "Burgers & Sandwiches",
    subtitle: "Served warm on brioche & fresh bread",
    group: "food",
    items: [
      {
        name: "The Garden Cheese Burger",
        price: "₦19,000",
        description:
          "Prime beef, crispy bacon, mozzarella, caramelized onions, egg, lettuce, and tomatoes on brioche with fries and tangy cocktail sauce.",
      },
      {
        name: "Club Sandwich",
        price: "₦18,000",
        description:
          "Chicken breast, mozzarella, eggs, lettuce, and tomatoes layered with cocktail sauce between fresh toasted bread.",
      },
      {
        name: "Crispy Chicken Burger",
        price: "₦17,000",
        description:
          "Juicy breaded chicken breast with mozzarella, onions, tomatoes, and lettuce on brioche with fries and tangy sauce.",
      },
    ],
  },
  {
    id: "main-course",
    title: "Main Course",
    subtitle: "Signature plates from our kitchen",
    group: "food",
    items: [
      {
        name: "Lamb Shank",
        price: "₦58,000",
        description: "Slow-cooked South African lamb shank served with creamy mashed potatoes and grilled vegetables.",
        featured: true,
      },
      {
        name: "Seafood Owanbe Sauce",
        price: "₦37,000",
        description:
          "White rice and beans, plantain, pepper sauce, and a rich medley of stock fish, smoked mackerel, medium prawns, and jumbo snails.",
        featured: true,
      },
      {
        name: "Salmon Fillet",
        price: "₦35,000",
        description:
          "Pan-seared salmon fillet topped with pesto sauce, served with creamy mashed potatoes and grilled vegetables.",
      },
      {
        name: "Meat Owanbe Sauce",
        price: "₦25,000",
        description:
          "White rice and beans, plantain, pepper sauce, and a hearty combo of boneless cowleg, goat meat, and shaki.",
      },
      {
        name: "Half Grilled Chicken & Jollof Rice",
        price: "₦22,000",
        description: "Flavorful half grilled chicken served with Iya Tolu Jollof rice and crispy plantain.",
      },
    ],
  },
  {
    id: "pasta",
    title: "Pasta",
    subtitle: "Finished with fresh herbs & parmesan",
    group: "food",
    items: [
      {
        name: "Seafood Linguine Pasta",
        price: "₦38,000",
        description:
          "Medley of seafood, tiger prawns, and linguine in a spicy creamy parmesan sauce with basil and herb bread.",
        featured: true,
      },
      {
        name: "Alfredo Tagliatelle Pasta",
        price: "₦28,000",
        description: "Fresh tagliatelle in a creamy parmesan Alfredo sauce, finished with butter and herbs.",
      },
      {
        name: "Smoked Awo Pasta",
        price: "₦22,500",
        description: "Smoked guinea fowl with penne rigate, creamy parmesan sauce, fresh basil, and herb bread.",
        featured: true,
      },
      {
        name: "Penne Arrabbiata",
        price: "₦22,000",
        description: "Penne pasta tossed in a spicy tomato and garlic sauce, finished with fresh basil.",
      },
      {
        name: "Spaghetti Bolognese",
        price: "₦16,000",
        description: "Spaghetti tossed in a rich, slow-cooked beef and tomato sauce with fresh herbs and parmesan.",
      },
    ],
  },
  {
    id: "pizza",
    title: "Pizza",
    subtitle: "Hand-stretched & baked to order",
    group: "food",
    items: [
      {
        name: "Seafood Pizza",
        price: "₦22,000",
        description: "Prawns, calamari, tomato sauce, Italian fontina, mozzarella, and bell peppers.",
        note: "Add bacon +₦2,000",
      },
      {
        name: "The Garden Pizza",
        price: "₦20,000",
        description: "Mushrooms, mozzarella, bell peppers, and a medley of seasonal vegetables.",
      },
      {
        name: "Spicy Honey Chicken Pizza",
        price: "₦17,000",
        description: "Tender spicy honey chicken breast, four cheeses, tomato sauce, and bell peppers.",
        note: "Add bacon +₦2,000",
      },
      {
        name: "Margherita Pizza",
        price: "₦15,000",
        description: "Italian mozzarella, fresh tomatoes, and fragrant basil.",
      },
    ],
  },
  {
    id: "cookout",
    title: "Cookout (Fresh Off The Grill)",
    subtitle: "Open-flame platters & coastal grills",
    group: "food",
    items: [
      {
        name: "Garden Exotic Platter",
        price: "₦250,000",
        description:
          "Grand feast of snails, turkey, chicken wings, chicken thighs, ram suya, guinea fowl, tiger prawns, and croaker fish with plantain, yam chips, sweet potato, and sauces.",
        featured: true,
      },
      {
        name: "Surf & Turf Platter",
        price: "₦90,000",
        description:
          "Grilled tiger prawns, spicy grilled calamari, peppered snails, grilled chicken, and corn on the cob with plantain and yam chips.",
      },
      {
        name: "Mixed Grill Platter",
        price: "₦70,000",
        description:
          "Chicken wings, ram suya, grilled chicken, and turkey wings served with plantain and yam chips.",
      },
      {
        name: "Tiger Prawns",
        price: "₦40,000",
        description: "Grilled tiger prawns served with fries and sautéed vegetables.",
      },
      {
        name: "Spicy Smoked Guinea Fowl (Full)",
        price: "₦40,000",
        description: "Served with sticky spicy yam.",
      },
      {
        name: "Barracuda Fish",
        price: "₦30,000",
        description: "Two cuts of tender barracuda fish served with your choice of side.",
      },
      {
        name: "Grilled Croaker Fish",
        price: "₦26,000",
        description: "Spicy grilled croaker fish with yam, sweet potato, or French fries and fresh garnish.",
      },
      {
        name: "BBQ Catfish",
        price: "₦25,000",
        description: "Served with a side of yam or plantain.",
      },
      {
        name: "Spicy Smoked Guinea Fowl (Half)",
        price: "₦20,000",
        description: "Served with sticky spicy yam.",
      },
      {
        name: "Turkey Wings",
        price: "₦20,000",
        description: "Juicy turkey wings served with herbed fried yam.",
      },
      {
        name: "Grilled Chicken Thigh",
        price: "₦18,000",
        description: "Tender grilled chicken served with crispy fries and rich garlic sauce.",
      },
      {
        name: "Chicken Wings",
        price: "₦15,000",
        description: "Flavorful grilled chicken wings served with crispy fries.",
      },
    ],
  },
  {
    id: "suya",
    title: "Suya Section",
    subtitle: "Served with your choice of yam or plantain",
    group: "food",
    items: [
      { name: "Mix Suya Platter", price: "₦60,000", description: "Assorted house suya platter for the table." },
      { name: "Ram Suya", price: "₦17,000", description: "With yam or plantain." },
      { name: "Beef Suya", price: "₦15,000", description: "With yam or plantain." },
      { name: "Shaki Suya", price: "₦15,000", description: "With yam or plantain." },
      { name: "Tozzo Suya", price: "₦15,000", description: "With yam or plantain." },
      { name: "Kidney Suya", price: "₦15,000", description: "With yam or plantain." },
      { name: "Liver Suya", price: "₦15,000", description: "With yam or plantain." },
    ],
  },
  {
    id: "sides-desserts",
    title: "Sides & Desserts",
    subtitle: "Accompaniments & sweet finishes",
    group: "food",
    items: [
      { name: "Sticky Toffee Pudding & Ice Cream", price: "₦12,500", description: "Warm pudding with vanilla ice cream and salted caramel drizzle." },
      { name: "Dark Chocolate & Ice Cream", price: "₦12,500", description: "Warm moist chocolate cake with vanilla ice cream and chocolate drizzle." },
      { name: "Fried Rice", price: "₦6,000", description: "Aromatic spiced rice and vegetables.", note: "Add Chicken +₦2,500 | Shrimps +₦3,500" },
      { name: "Jollof Rice", price: "₦6,000", description: "Aromatic, perfectly spiced Nigerian tomato rice." },
      { name: "Mixed Vegetables", price: "₦6,000", description: "Lightly sautéed seasonal vegetables." },
      { name: "Yam / Sweet Potato / French Fries", price: "₦5,000", description: "Golden crispy fries of your choice." },
      { name: "Plantain", price: "₦4,500", description: "Golden deep-fried sweet ripe plantains." },
    ],
  },
  {
    id: "signature-cocktails",
    title: "Signature Cocktails & Spritzers",
    subtitle: "House botanical infusions & garden pours",
    group: "drinks",
    items: [
      {
        name: "Ikoyi Spritzer",
        price: "₦19,000",
        description: "Classic Aperol spritzer, vanilla syrup, fresh lemon juice, sparkling wine, and soda water.",
        featured: true,
      },
      {
        name: "Berries All The Way",
        price: "₦19,000",
        description: "Gin, mixed berries, rosemary sprigs, tonic water, and Angostura bitters.",
      },
      {
        name: "Marked Up",
        price: "₦19,000",
        description: "Gin, blueberry, sliced orange, mint leaves, cucumber, tonic water, and Angostura bitters.",
      },
      {
        name: "Garden Spritzer",
        price: "₦18,000",
        description: "Campari, orange juice, peach syrup, mint, basil, sparkling wine, and soda water.",
      },
      {
        name: "The Garden Signature",
        price: "₦13,500",
        description: "Tequila, elderflower liqueur, simple syrup, fresh basil, cucumber, and pineapple.",
        featured: true,
      },
      {
        name: "Tipsy Swan (Flower Pot)",
        price: "₦13,000",
        description: "Tequila, gin, fresh lemon juice, fresh strawberry, and simple syrup.",
      },
      {
        name: "Healthy Highs At 8",
        price: "₦13,000",
        description: "White rum (optional), fresh pineapple, lemon, ginger, and fresh basil leaves.",
      },
      {
        name: "Cloudy Pot",
        price: "₦13,000",
        description: "Gin (optional), fresh watermelon, fresh pineapple, and fresh lemon.",
      },
      {
        name: "007",
        price: "₦8,000",
        description: "Gin, club soda, fresh lemon juice, and simple syrup.",
      },
      {
        name: "Hibiscus Please",
        price: "₦8,000",
        description: "Hibiscus juice, fresh lemon juice, mint, and ginger.",
      },
    ],
  },
  {
    id: "classic-cocktails",
    title: "Classic Cocktails & Groupers",
    subtitle: "Timeless pours & table pitchers",
    group: "drinks",
    items: [
      {
        name: "Eden Party (Grouper)",
        price: "₦130,000",
        description: "Gin, vodka, cranberry & orange juice, ginger, strawberry, citrus, and mint leaves.",
      },
      {
        name: "Owanbe Baby (Grouper)",
        price: "₦130,000",
        description: "Rum, vodka, orange, pineapple, apple & lemon juice, elderflower syrup, and blue curacao.",
      },
      {
        name: "Islandria (Grouper)",
        price: "₦50,000",
        description: "Red wine, Cointreau, orange & lemon juice, cucumber, orange, and apple.",
      },
      {
        name: "White Dahlia (Grouper)",
        price: "₦50,000",
        description: "White wine, vodka, orange curacao, vanilla syrup, fresh apple, and orange.",
      },
      { name: "Piña Colada", price: "₦19,000", description: "White rum, coconut rum, coconut milk, coconut purée, fresh pineapple." },
      { name: "Strawberry Daiquiri", price: "₦18,500", description: "White rum, fresh lemon juice, strawberries." },
      { name: "Porn Star Martini", price: "₦17,000", description: "Vodka, prosecco, fresh passion fruit, lemon juice, simple syrup." },
      { name: "Margarita (Classic or Frozen)", price: "₦16,500", description: "Tequila, Cointreau, lime juice, simple syrup." },
      { name: "Daiquiri", price: "₦16,000", description: "White rum, fresh lemon juice, simple syrup." },
      { name: "Whiskey Sour", price: "₦15,000", description: "Whiskey, fresh lime, Angostura bitters, egg white, simple syrup." },
      { name: "Negroni", price: "₦14,000", description: "Gin, Campari, sweet red vermouth." },
      { name: "Strawberry Mojito", price: "₦13,000", description: "White rum, fresh lime, strawberries, mint leaves." },
      { name: "Long Island Iced Tea", price: "₦12,000", description: "White rum, vodka, tequila, gin, Cointreau, lemon juice, cola." },
      { name: "Classic Mojito", price: "₦10,000", description: "White rum, fresh lime, simple syrup, mint leaves." },
      { name: "Amaretto Sour", price: "₦10,000", description: "Fresh lemon juice, amaretto liqueur, simple syrup." },
    ],
  },
  {
    id: "mocktails-cafe",
    title: "Zero-Proof Mocktails, Cafe & Juices",
    subtitle: "Botanical refreshers, artisan espresso & teas",
    group: "drinks",
    items: [
      { name: "Virgin Colada", price: "₦15,000", description: "Pineapple juice, coconut syrup, coconut milk, coconut purée." },
      { name: "The Garden Zero Proof", price: "₦10,500", description: "Pineapple juice, basil leaves, lime juice, elderflower syrup." },
      { name: "Strawberry Nojito", price: "₦10,500", description: "Soda water, fresh mint, lime, strawberries, simple syrup." },
      { name: "Melonade", price: "₦9,000", description: "Fresh watermelon, lemon juice, soda, simple syrup." },
      { name: "Good Ol Chap (Chapman)", price: "₦8,500", description: "Grenadine, Angostura bitters, Fanta, Sprite, orange juice." },
      { name: "Nojito", price: "₦7,500", description: "Fresh lime, mint leaves, simple syrup, soda water." },
      { name: "Matcha / Iced Matcha Latte", price: "₦9,000", description: "Ceremonial matcha whisked hot or over ice." },
      { name: "Cold Brew Lattes (Caramel / Vanilla / Hazelnut / Mocha)", price: "₦7,000", description: "Chilled espresso blends. Frappuccino ₦8,000." },
      { name: "Hot Specialty Lattes", price: "₦6,500", description: "Caramel Macchiato, Vanilla, Hazelnut, or Mocha Latte. Cappuccino / Café Latte ₦5,500." },
      { name: "Espresso / Americano", price: "₦4,000 / ₦5,000" },
      { name: "Garden TeaPot", price: "₦5,000", description: "Choice of house loose-leaf tea options. Single cup ₦2,500." },
      { name: "Fresh Watermelon Juice", price: "₦6,000 Glass | ₦25,000 Pitcher" },
      { name: "Milkshakes (Vanilla / Caramel / Cocoa / Strawberry)", price: "₦16,000 – ₦18,000" },
      { name: "Beers & Ciders", price: "₦4,000 – ₦8,000", description: "Heineken, Budweiser, Guinness, Desperado, Smirnoff Ice, Corona Extra, Savanna Dry." },
    ],
  },
  {
    id: "champagne-wine",
    title: "Champagne & Wine",
    subtitle: "Curated French champagnes & fine vintages",
    group: "cellar",
    items: [
      { name: "Dom Pérignon Brut", price: "₦990,000" },
      { name: "Ace of Spades Brut", price: "₦820,000" },
      { name: "Veuve Clicquot Rich", price: "₦340,000" },
      { name: "Moët & Chandon Nectar Impérial / Rosé", price: "₦250,000" },
      { name: "Moët & Chandon Rosé Impérial", price: "₦235,000" },
      { name: "Moët & Chandon Impérial Brut", price: "₦220,000" },
      { name: "Laurent-Perrier Demi-Sec / Rosé", price: "₦215,000" },
      { name: "Veuve Clicquot Brut / Laurent-Perrier Brut", price: "₦200,000" },
      { name: "Terrazas Chardonnay (White)", price: "₦120,000" },
      { name: "Escudo Rojo Chardonnay / Sauvignon Blanc (White)", price: "₦115,000" },
      { name: "Isolabella della Croce (White)", price: "₦100,000" },
      { name: "Terrazas Torrontés (White)", price: "₦80,000" },
      { name: "Silk & Spice / Thomas Barton (Red)", price: "₦75,000" },
      { name: "Whispering Angel (Rosé)", price: "₦65,000" },
      { name: "Lamothe Parrot (Red)", price: "₦45,000 | Glass ₦12,000" },
      { name: "Cuvée Spéciale B&G / Amabile di Rosa", price: "₦40,000" },
    ],
  },
  {
    id: "spirits-shisha",
    title: "Premium Spirits & Shisha",
    subtitle: "Single malts, cognac, tequila, gin & lounge shisha",
    group: "cellar",
    items: [
      { name: "Clase Azul Tequila", price: "₦720,000" },
      { name: "Glenlivet 21 / Glenfiddich 21", price: "₦700,000 / ₦680,000" },
      { name: "Hennessy XO / Martell XO", price: "₦680,000 / ₦620,000" },
      { name: "Don Julio 1942", price: "₦620,000" },
      { name: "Johnnie Walker Blue Label", price: "₦570,000" },
      { name: "Macallan 15 / 12", price: "₦380,000 / ₦230,000" },
      { name: "Glenlivet 18 / Glenmorangie 18", price: "₦350,000 / ₦320,000" },
      { name: "Casamigos Gold Tequila", price: "₦300,000" },
      { name: "Hennessy VSOP / Martell Blue Swift / Rémy Martin VSOP", price: "₦210,000 / ₦190,000" },
      { name: "Belvedere / Cîroc / Grey Goose Vodka", price: "₦160,000 / ₦130,000 / ₦120,000" },
      { name: "Hendrick's / Bombay Sapphire Gin", price: "₦120,000 / ₦100,000" },
      { name: "Jameson Black Barrel / Jack Daniel's", price: "₦100,000" },
      {
        name: "Garden Shisha",
        price: "₦25,000",
        description: "Mint, Apple, Grape, Lemon, Blueberry, Strawberry, Watermelon, Vanilla, or Love 66.",
      },
    ],
  },
];

export const FEATURED_HIGHLIGHTS = [
  {
    category: "Main Course",
    name: "Seafood Owanbe Sauce",
    price: "₦37,000",
    description:
      "White rice & beans, plantain, pepper sauce, stock fish, smoked mackerel, medium prawns, and jumbo snails.",
    image: "/images/dish-4.jpg",
  },
  {
    category: "Pasta",
    name: "Smoked Awo Pasta",
    price: "₦22,500",
    description:
      "Smoked guinea fowl with penne rigate, creamy parmesan sauce, fresh basil, and warm herb bread.",
    image: "/images/dish-6.jpg",
  },
  {
    category: "Cookout Grill",
    name: "Garden Exotic Platter",
    price: "₦250,000",
    description:
      "Snails, turkey, chicken wings, ram suya, guinea fowl, tiger prawns & croaker fish with sides and sauces.",
    image: "/images/dish-7.jpg",
  },
  {
    category: "Signature Cocktail",
    name: "The Garden Signature",
    price: "₦13,500",
    description:
      "Tequila, elderflower liqueur, simple syrup, fresh basil, crisp cucumber, and tropical pineapple.",
    image: "/images/cocktail-1.jpg",
  },
];
