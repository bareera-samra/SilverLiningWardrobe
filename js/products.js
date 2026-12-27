/* =====================================================================
   products.js  -  SHARED PRODUCT DATA  (Silver Lining Wardrobe)
   Owner: Muzna Imran

   This is the ONE place where product information lives.
   Shop All, Product Details, Wishlist and Cart all read from here,
   so a product always has the same name, price and ID everywhere.

   TO ADD A NEW PRODUCT: copy one block below, give it a NEW unique id
   (e.g. "SLW-023"), and add its images to images/products/.

   Product object fields:
     id          - unique text ID, never change it once used
     name        - product name
     category    - "Clothing" | "Footwear" | "Perfumes" | "Jewellery"
     price       - number in PKR (no commas, no "Rs.")
     description - short paragraph
     images      - array of image paths (first one is the main image)
     sizes       - array of sizes ( [] if the product has no sizes )
     colors      - array of { name, hex } ( [] if no colour choice )
   ===================================================================== */

/* Helper: builds the 3 image paths for a product ID.
   e.g. "SLW-001" -> images/products/slw-001-1.svg, -2.svg, -3.svg */
function swImages(id) {
    const base = "assets/images/" + id.toLowerCase();
    return [base + "-1.jpg"];
}

/* Reusable size lists */
const SW_CLOTHING_SIZES = ["XS", "S", "M", "L", "XL"];
const SW_SHOE_SIZES = ["38", "39", "40", "41", "42", "43"];
const SW_PERFUME_SIZES = ["50 ml", "100 ml"];
const SW_RING_SIZES = ["6", "7", "8", "9"];

/* Reusable colours */
const SW_COLOR = {
  navy: { name: "Navy", hex: "#0e0f41" },
  black: { name: "Black", hex: "#1f1f21" },
  lightbrown: { name: "Lightbrown", hex: "#8b673d" },
  burgundy: { name: "Burgundy", hex: "#2b0207" },
  brown: { name: "Brown", hex: "#4e361b" },
  purple: { name: "Purple", hex: "#785881" },
  denim: { name: "Denim Blue", hex: "#2b3e55" },
  white: { name: "White", hex: "#f4f4f2" },
  green: { name: "Green", hex: "#6aa165" },
  gold: { name: "Gold", hex: "#D4AF37" },
  silver: { name: "Silver", hex: "#636363" },
  grey: { name: "Grey", hex: "#181818bb" },
  pink: { name: "Pinl", hex: "#d47bb7bb" },
  red: { name: "Red", hex: "#4b0c0c" },
  blue: { name: "BLUE", hex: "#1f2753bb" }

};

/* ------------------------- THE PRODUCT LIST ------------------------- */
const SLW_PRODUCTS = [
  /* ---------- CLOTHING ---------- */
  {
    id: "SLW-001",
    name: "Linen Wrap Dress",
    category: "Clothing",
    price: 8900,
    description: "A breezy wrap dress cut from soft European linen. The adjustable tie waist and flowing midi length make it an effortless choice from daytime brunches to evening gatherings.",
    images: swImages("SLW-001"),
    sizes: SW_CLOTHING_SIZES,
    colors: [SW_COLOR.purple]
  },
  {
    id: "SLW-002",
    name: "Silk Satin Blouse",
    category: "Clothing",
    price: 6500,
    description: "A fluid satin blouse with a relaxed fit and a subtle sheen. Pair it with tailored trousers for the office or denim for a polished casual look.",
    images: swImages("SLW-002"),
    sizes: SW_CLOTHING_SIZES,
    colors: [SW_COLOR.navy]
  },
  {
    id: "SLW-003",
    name: "Tailored Wide-Leg Trousers",
    category: "Clothing",
    price: 7200,
    description: "High-waisted trousers with a clean wide leg and a sharp front crease. Made from a lightweight crepe that drapes beautifully and resists wrinkles.",
    images: swImages("SLW-003"),
    sizes: SW_CLOTHING_SIZES,
    colors: [SW_COLOR.grey]
  },
  {
    id: "SLW-004",
    name: "Oversized Cotton Shirt",
    category: "Clothing",
    price: 5400,
    description: "A crisp, oversized shirt in breathable cotton poplin. Wear it buttoned up, open over a tee or tied at the waist - a wardrobe essential.",
    images: swImages("SLW-004"),
    sizes: SW_CLOTHING_SIZES,
    colors: [SW_COLOR.lightbrown]
  },
  {
    id: "SLW-005",
    name: "Classic Wool Blazer",
    category: "Clothing",
    price: 14500,
    description: "A structured single-breasted blazer in a premium wool blend. Fully lined with soft shoulders and flap pockets for a timeless silhouette.",
    images: swImages("SLW-005"),
    sizes: SW_CLOTHING_SIZES,
    colors: [SW_COLOR.brown]
  },
  {
    id: "SLW-006",
    name: "Pleated Midi Skirt",
    category: "Clothing",
    price: 5900,
    description: "A softly pleated midi skirt with an elasticated waistband. The graceful movement of the fabric makes it a favourite for every season.",
    images: swImages("SLW-006"),
    sizes: SW_CLOTHING_SIZES,
    colors: [SW_COLOR.white]
  },
  {
    id: "SLW-007",
    name: "Essential Crew Tee",
    category: "Clothing",
    price: 2800,
    description: "The everyday tee, perfected. Cut from heavyweight combed cotton with a clean crew neckline and a relaxed, true-to-size fit.",
    images: swImages("SLW-007"),
    sizes: SW_CLOTHING_SIZES,
    colors: [SW_COLOR.white, SW_COLOR.black, SW_COLOR.blue, SW_COLOR.green, SW_COLOR.lightbrown]
  },
  {
    id: "SLW-008",
    name: "Embroidered Kurta Set",
    category: "Clothing",
    price: 11200,
    description: "A two-piece kurta set with delicate thread embroidery along the neckline and cuffs. Finished with matching straight trousers for a refined festive look.",
    images: swImages("SLW-008"),
    sizes: SW_CLOTHING_SIZES,
    colors: [SW_COLOR.pink]
  },
  {
    id: "SLW-009",
    name: "Relaxed Denim Jacket",
    category: "Clothing",
    price: 9800,
    description: "A relaxed-fit denim jacket in washed, mid-weight denim. Classic button front, chest pockets and a slightly cropped length.",
    images: swImages("SLW-009"),
    sizes: SW_CLOTHING_SIZES,
    colors: [SW_COLOR.denim]
  },
  {
    id: "SLW-010",
    name: "Cashmere Knit Sweater",
    category: "Clothing",
    price: 12900,
    description: "An incredibly soft sweater knitted from a cashmere-blend yarn. Lightweight yet warm, with ribbed trims and a flattering relaxed shape.",
    images: swImages("SLW-010"),
    sizes: SW_CLOTHING_SIZES,
    colors: [SW_COLOR.red]
  },

  /* ---------- FOOTWEAR ---------- */
  {
    id: "SLW-011",
    name: "Leather Chelsea Boots",
    category: "Footwear",
    price: 13500,
    description: "Hand-finished Chelsea boots in smooth full-grain leather. Elastic side panels, a pull tab and a cushioned insole keep them comfortable all day.",
    images: swImages("SLW-011"),
    sizes: SW_SHOE_SIZES,
    colors: [SW_COLOR.brown]
  },
  {
    id: "SLW-012",
    name: "Minimal White Sneakers",
    category: "Footwear",
    price: 8500,
    description: "Clean, low-profile sneakers in premium leather with a durable rubber sole. A simple design that goes with everything in your wardrobe.",
    images: swImages("SLW-012"),
    sizes: SW_SHOE_SIZES,
    colors: [SW_COLOR.white]
  },
  {
    id: "SLW-013",
    name: "Satin Block Heels",
    category: "Footwear",
    price: 9200,
    description: "Elegant satin heels with a stable 7 cm block heel and a gently pointed toe. Padded footbed for comfort through long evenings.",
    images: swImages("SLW-013"),
    sizes: SW_SHOE_SIZES,
    colors: [SW_COLOR.burgundy]
  },
  {
    id: "SLW-014",
    name: "Suede Loafers",
    category: "Footwear",
    price: 10800,
    description: "Soft suede loafers with a flexible leather sole and a subtle silver-tone trim. Smart enough for the office, relaxed enough for weekends.",
    images: swImages("SLW-014"),
    sizes: SW_SHOE_SIZES,
    colors: [SW_COLOR.lightbrown]
  },

  /* ---------- PERFUMES (sizes = bottle volume, no colour choice) ---------- */
  {
    id: "SLW-015",
    name: "Noir Silver Eau de Parfum",
    category: "Perfumes",
    price: 11500,
    description: "Our signature fragrance. Opens with bergamot and pink pepper, settling into a warm heart of iris and a base of white musk and sandalwood.",
    images: swImages("SLW-015"),
    sizes: SW_PERFUME_SIZES,
    colors: []
  },
  {
    id: "SLW-016",
    name: "Ivory Bloom Eau de Parfum",
    category: "Perfumes",
    price: 9500,
    description: "A soft floral scent of peony, white tea and jasmine, finished with creamy vanilla. Light, clean and perfect for everyday wear.",
    images: swImages("SLW-016"),
    sizes: SW_PERFUME_SIZES,
    colors: []
  },
  {
    id: "SLW-017",
    name: "Cedar & Amber Eau de Parfum",
    category: "Perfumes",
    price: 12000,
    description: "A warm, woody fragrance with cedarwood, amber and a hint of black pepper. Rich and long-lasting with a confident character.",
    images: swImages("SLW-017"),
    sizes: SW_PERFUME_SIZES,
    colors: []
  },
  {
    id: "SLW-018",
    name: "Midnight Jasmine Eau de Parfum",
    category: "Perfumes",
    price: 10500,
    description: "An intoxicating evening scent of night-blooming jasmine, tuberose and a trace of oud. Designed to leave a lasting impression.",
    images: swImages("SLW-018"),
    sizes: SW_PERFUME_SIZES,
    colors: []
  },

  /* ---------- JEWELLERY ---------- */
  {
    id: "SLW-019",
    name: "Silver Lining Pendant Necklace",
    category: "Jewellery",
    price: 6800,
    description: "Our signature pendant on a fine 45 cm chain. Crafted in hypoallergenic, tarnish-resistant metal with a delicate polished finish.",
    images: swImages("SLW-019"),
    sizes: [],
    colors: [SW_COLOR.silver]
  },
  {
    id: "SLW-020",
    name: "Pearl Drop Earrings",
    category: "Jewellery",
    price: 4900,
    description: "Lustrous freshwater-style pearls hanging from slim metal hooks. Lightweight and elegant for both everyday and occasion wear.",
    images: swImages("SLW-020"),
    sizes: [],
    colors: [SW_COLOR.white]
  },
  {
    id: "SLW-021",
    name: "Minimal Cuff Bracelet",
    category: "Jewellery",
    price: 5600,
    description: "A sleek open cuff with a smooth, brushed surface. The adjustable fit suits most wrist sizes and layers beautifully with watches.",
    images: swImages("SLW-021"),
    sizes: [],
    colors: [SW_COLOR.gold]
  },
  {
    id: "SLW-022",
    name: "Stackable Ring Set",
    category: "Jewellery",
    price: 4200,
    description: "A set of three slim rings designed to be worn together or separately. Mix the textures for a modern layered look.",
    images: swImages("SLW-022"),
    sizes: SW_RING_SIZES,
    colors: [SW_COLOR.gold]
  }
];

/* List of category names shown in the Shop All filter buttons */
const SLW_CATEGORIES = ["Clothing", "Footwear", "Perfumes", "Jewellery"];
