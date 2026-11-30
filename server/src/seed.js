import "dotenv/config";
import { connectDb } from "./db.js";
import { MenuItem } from "./models/MenuItem.js";
import { SpiceItem } from "./models/SpiceItem.js";

const menu = [
  {
    name: "Double Smash",
    description:
      "Two pressed patties, American cheese, house pickles, shaved onion, special sauce.",
    priceCents: 1299,
    category: "BURGERS",
    imagePath: "/img-webp/burgerH.webp",
    sortOrder: 1,
  },
  {
    name: "Green Chili Melt",
    description: "Smash patty, pepper jack, roasted green chilies, lime crema.",
    priceCents: 1199,
    category: "BURGERS",
    imagePath: "/img-webp/cheesyBurger.webp",
    sortOrder: 2,
  },
  {
    name: "Solo Smash",
    description: "Single patty, lettuce, tomato, onion, comeback sauce on a toasted bun.",
    priceCents: 899,
    category: "BURGERS",
    imagePath: "/img-webp/burger.webp",
    sortOrder: 3,
  },
  {
    name: "Lil’ Bun Meal",
    description: "Junior smash, small fries, juice box — same flavor, smaller stack.",
    priceCents: 799,
    category: "BURGERS",
    imagePath: "/img-webp/burgerH.webp",
    sortOrder: 4,
  },
  {
    name: "Paper Fries",
    description: "Twice-fried, seasoned salt, side of comeback dip.",
    priceCents: 599,
    category: "SIDES",
    imagePath: "/img-webp/fries.webp",
    sortOrder: 10,
  },
  {
    name: "Onion Haystack",
    description: "Crispy shallots, ranch dust, served in a paper cone.",
    priceCents: 549,
    category: "SIDES",
    imagePath: null,
    sortOrder: 11,
  },
  {
    name: "Sparkling Lime",
    description: "House lime cordial, soda, crushed ice.",
    priceCents: 399,
    category: "DRINKS",
    imagePath: null,
    sortOrder: 20,
  },
  {
    name: "House Cola",
    description: "Small-batch cola syrup, bubbles, lemon wedge.",
    priceCents: 349,
    category: "DRINKS",
    imagePath: null,
    sortOrder: 21,
  },
  {
    name: "Iced Tea",
    description: "Black tea, cane sugar, seasonal citrus slice.",
    priceCents: 329,
    category: "DRINKS",
    imagePath: null,
    sortOrder: 22,
  },
];

const spices = [
  {
    name: "Flat-Top Dust",
    description: "Smoked paprika, brown sugar, celery salt — rim or rub.",
    heatLevel: 2,
    priceCents: 899,
    sortOrder: 1,
  },
  {
    name: "Pickle Brine Hot",
    description: "Fermented heat with dill finish. A few drops go far.",
    heatLevel: 4,
    priceCents: 999,
    sortOrder: 2,
  },
  {
    name: "Seafoam Herb Salt",
    description: "Bright herbs, lemon peel, fine flake salt for finish.",
    heatLevel: 1,
    priceCents: 749,
    sortOrder: 3,
  },
  {
    name: "Bun Run Sweet Rub",
    description: "Molasses powder, coffee, black pepper — great on edges.",
    heatLevel: 2,
    priceCents: 849,
    sortOrder: 4,
  },
  {
    name: "Ember Garlic Crunch",
    description: "Crispy garlic, aleppo, sesame — sprinkle after the flip.",
    heatLevel: 3,
    priceCents: 929,
    sortOrder: 5,
  },
];

async function run() {
  await connectDb();
  await MenuItem.deleteMany({});
  await SpiceItem.deleteMany({});
  await MenuItem.insertMany(menu);
  await SpiceItem.insertMany(spices);
  console.log(`Seeded ${menu.length} menu items and ${spices.length} spice items.`);
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
