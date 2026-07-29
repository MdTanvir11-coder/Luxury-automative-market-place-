import { db } from "./index";
import { categories, products } from "./schema";

async function seed() {
  console.log("Seeding started...");

  // Create Categories
  const [fashion, electronics, beauty, fitness, homeDecor, accessories] = await db.insert(categories).values([
    { name: "Fashion", slug: "fashion", image: "https://images.unsplash.com/photo-1445205170230-053b830c6039?q=80&w=2070&auto=format&fit=crop" },
    { name: "Electronics", slug: "electronics", image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=2070&auto=format&fit=crop" },
    { name: "Beauty", slug: "beauty", image: "https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?q=80&w=2080&auto=format&fit=crop" },
    { name: "Fitness", slug: "fitness", image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop" },
    { name: "Home Decor", slug: "home-decor", image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=2070&auto=format&fit=crop" },
    { name: "Accessories", slug: "accessories", image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=2070&auto=format&fit=crop" },
  ]).returning();

  // Create Products
  await db.insert(products).values([
    {
      name: "Essential Hoodie",
      slug: "essential-hoodie",
      description: "Premium quality hoodie perfect for everyday wear. Crafted from 100% organic cotton with a soft brushed interior.",
      price: 59.99,
      images: ["https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1974&auto=format&fit=crop"],
      categoryId: fashion.id,
      inventory: 100,
      isFeatured: true,
      isNew: true,
    },
    {
      name: "Air Max 270",
      slug: "air-max-270",
      description: "Lightweight comfort with maximum style. The Air Max 270 delivers visible cushioning under every step.",
      price: 129.99,
      compareAtPrice: 159.99,
      images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop"],
      categoryId: fashion.id,
      inventory: 50,
      isFeatured: true,
    },
    {
      name: "Sony WH-1000XM5",
      slug: "sony-wh-1000xm5",
      description: "Industry-leading noise cancellation headphones. The ultimate listening experience with dual processors and 8 microphones.",
      price: 349.99,
      images: ["https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=1976&auto=format&fit=crop"],
      categoryId: electronics.id,
      inventory: 30,
      isFeatured: true,
    },
    {
      name: "Smart Watch Series 9",
      slug: "smart-watch-series-9",
      description: "Stay connected and active. Advanced health sensors and a brighter display for your everyday life.",
      price: 399.99,
      compareAtPrice: 429.99,
      images: ["https://images.unsplash.com/photo-1546868871-70ca48370afd?q=80&w=1964&auto=format&fit=crop"],
      categoryId: electronics.id,
      inventory: 40,
      isFeatured: true,
      isNew: true,
    },
    {
      name: "Stainless Steel Bottle",
      slug: "stainless-steel-bottle",
      description: "Eco-friendly and durable. Keeps your drinks cold for 24 hours or hot for 12 hours.",
      price: 24.99,
      images: ["https://images.unsplash.com/photo-1602143399827-bd95efdd2f39?q=80&w=1974&auto=format&fit=crop"],
      categoryId: homeDecor.id,
      inventory: 200,
    },
    {
      name: "Aviator Sunglasses",
      slug: "aviator-sunglasses",
      description: "Classic style for a modern look. Polarized lenses with UV400 protection.",
      price: 89.99,
      compareAtPrice: 129.99,
      images: ["https://images.unsplash.com/photo-1511499767390-a73359580bc4?q=80&w=2080&auto=format&fit=crop"],
      categoryId: accessories.id,
      inventory: 75,
    },
  ]);

  console.log("Seeding finished.");
}

seed().catch(console.error);
