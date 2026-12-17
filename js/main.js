/* ============================================================
   ABAQ Fragrances — professional perfume store
   Settings & product data at the top for easy handover edits
   ============================================================ */
const CONFIG = {
  storeName: "ABAQ Fragrances",
  storeEmail: "m9doctor24@gmail.com",   // order email (fallback)
  whatsappNumber: "201558585433",        // WhatsApp orders (01558585433)
  currency: "EGP",
  cdnBase: "https://cdn.shopify.com/s/files/1/1038/2272/1156/files/",
  originalStore: "https://abaqfragrances.myshopify.com"
};

/* Product data (96 products) — name, category, best-seller flag,
   CDN image filename, 50/100ml prices, inspired-by, 4 search fields
   (originalEn/originalAr/displayEn/displayAr) & notes */
const PRODUCTS = [
 {
  "id": "summer-escape",
  "name": "SUMMER ESCAPE",
  "cat": "unisex",
  "best": false,
  "bestOrder": 999,
  "img": "assets/images/products/summer-escape.jpg",
  "p50": 700,
  "p100": 1200,
  "inspired": "Afternoon Swim",
  "originalEn": "Afternoon Swim",
  "originalAr": "أفترنون سويم",
  "displayEn": "SUMMER ESCAPE",
  "displayAr": "سامر إسكيب",
  "notes": {
   "top": "Sicilian Orange, Bergamot, Mandarin",
   "heart": "Ginger, Citrus Accords",
   "base": "Subtle Amber Accord"
  }
 },
 {
  "id": "deep-blue",
  "name": "DEEP BLUE",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "assets/images/products/deep-blue.jpg",
  "p50": 525,
  "p100": 900,
  "inspired": "Voyage",
  "originalEn": "Voyage",
  "originalAr": "فوياج",
  "displayEn": "DEEP BLUE",
  "displayAr": "ديب بلو",
  "notes": {
   "top": "Green Apple, Green Leaves",
   "heart": "Lotus, Mimosa",
   "base": "Musk, Cedarwood, Oakmoss, Amber"
  }
 },
 {
  "id": "silver-icon",
  "name": "SILVER ICON",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "assets/images/products/silver-icon.jpg",
  "p50": 595,
  "p100": 900,
  "inspired": "Platinum Égoïste",
  "originalEn": "Platinum Égoïste",
  "originalAr": "بلاتينوم إيجويست",
  "displayEn": "SILVER ICON",
  "displayAr": "سيلفر أيقون",
  "notes": {
   "top": "Lavender, Rosemary, Neroli, Petitgrain",
   "heart": "Geranium, Clary Sage, Galbanum, Jasmine",
   "base": "Oakmoss, Vetiver, Cedarwood, Sandalwood, Amber"
  }
 },
 {
  "id": "marble",
  "name": "MARBLE",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "assets/images/products/marble.jpg",
  "p50": 500,
  "p100": 800,
  "inspired": "Sculpture",
  "originalEn": "Sculpture",
  "originalAr": "سكلبتشر",
  "displayEn": "MARBLE",
  "displayAr": "ماربل",
  "notes": {
   "top": "Orange Blossom, Lemon, Bergamot, Mandarin",
   "heart": "Jasmine, Lily of the Valley, Geranium, Rose",
   "base": "Tonka Bean, Benzoin, Amber, Cedarwood"
  }
 },
 {
  "id": "majestic-50",
  "name": "MAJESTIC 50",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "assets/images/products/majestic-50.jpg",
  "p50": 600,
  "p100": 1000,
  "inspired": "Purpose 50",
  "originalEn": "Purpose 50",
  "originalAr": "بوربوز 50",
  "displayEn": "MAJESTIC 50",
  "displayAr": "ماجستك 50",
  "notes": {
   "top": "Bergamot, Pink Pepper, Frankincense, Pimento",
   "heart": "Rose, Sand Vetiver, Sandalwood, Papyrus",
   "base": "Saffron, Suede, Mystikal, Akigalawood, Vanilla"
  }
 },
 {
  "id": "9",
  "name": "9",
  "cat": "unisex",
  "best": false,
  "bestOrder": 999,
  "img": "assets/images/products/9.jpg",
  "p50": 600,
  "p100": 950,
  "inspired": "Vanilla Sexy",
  "originalEn": "Vanilla Sexy",
  "originalAr": "فانيليا سيكسي",
  "displayEn": "9",
  "displayAr": "9",
  "notes": {
   "top": "Bitter Almond",
   "heart": "Indian Vanilla, Floral Notes",
   "base": "Vanilla Absolute, Tonka Bean, Sandalwood, Ultravanil"
  }
 },
 {
  "id": "valora",
  "name": "VALORA",
  "cat": "men",
  "best": true,
  "bestOrder": 0,
  "img": "1000087878.png",
  "p50": 575,
  "p100": 900,
  "inspired": "God of Fire",
  "originalEn": "God of Fire",
  "originalAr": "جود أوف فاير",
  "displayEn": "VALORA",
  "displayAr": "فالورا",
  "notes": {
   "top": "Mango, Lemon, Ginger, Pink Berries",
   "heart": "Blue Coumarin, Jasmine, Dry Woods",
   "base": "Oud, Nagarmotha, Musk, Amber"
  }
 },
 {
  "id": "oud-royale",
  "name": "OUD ROYALE",
  "cat": "unisex",
  "best": true,
  "bestOrder": 1,
  "img": "1000087892.png",
  "p50": 875,
  "p100": 1500,
  "inspired": "Alexandria II",
  "originalEn": "Alexandria II",
  "originalAr": "ألكسندريا 2",
  "displayEn": "OUD ROYALE",
  "displayAr": "عود رويال",
  "notes": {
   "top": "Apple, Cinnamon, Lavender, Rosewood",
   "heart": "Cedarwood, Lily of the Valley, Bulgarian Rose",
   "base": "Amber, Laotian Oud, Musk, Sandalwood, Vanilla"
  }
 },
 {
  "id": "vanille-blanc",
  "name": "VANILLE BLANC",
  "cat": "unisex",
  "best": false,
  "bestOrder": 999,
  "img": "1000088313.jpg",
  "p50": 600,
  "p100": 1000,
  "inspired": "Vanilla Powder",
  "originalEn": "Vanilla Powder",
  "originalAr": "فانيليا باودر",
  "displayEn": "VANILLE BLANC",
  "displayAr": "فانيليا بلان",
  "notes": {
   "top": "Coconut Powder, Heliotrope",
   "heart": "Madagascar Vanilla",
   "base": "Palo Santo, White Musk"
  }
 },
 {
  "id": "amber-etoile",
  "name": "AMBER ÉTOILE",
  "cat": "unisex",
  "best": true,
  "bestOrder": 2,
  "img": "1000087910.png",
  "p50": 775,
  "p100": 1400,
  "inspired": "Louis Vuitton Stellar Times",
  "originalEn": "Louis Vuitton Stellar Times",
  "originalAr": "لويس فيتون ستيلار تايمز",
  "displayEn": "AMBER ÉTOILE",
  "displayAr": "أمبر إتوال",
  "notes": {
   "top": "Bergamot – Grapefruit – Citruses",
   "heart": "Rose – Jasmine – Iris",
   "base": "Musk – Cedarwood – Sandalwood – Amber"
  }
 },
 {
  "id": "caramel",
  "name": "CARAMEL",
  "cat": "unisex",
  "best": true,
  "bestOrder": 3,
  "img": "1000087874.png",
  "p50": 590,
  "p100": 900,
  "inspired": "Bianco Latte",
  "originalEn": "Bianco Latte",
  "originalAr": "بيانكو لاتيه",
  "displayEn": "CARAMEL",
  "displayAr": "كراميل",
  "notes": {
   "top": "Caramel",
   "heart": "Honey, Coumarin",
   "base": "Vanilla, White Musk"
  }
 },
 {
  "id": "qadar",
  "name": "QADAR",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "1000088314.jpg",
  "p50": 725,
  "p100": 1300,
  "inspired": "Megamare – Orto Parisi",
  "originalEn": "Megamare – Orto Parisi",
  "originalAr": "ميجامار أورتو باريسي",
  "displayEn": "QADAR",
  "displayAr": "قدر",
  "notes": {
   "top": "Bergamot, Lemon",
   "heart": "Seaweed, Calone, Hedione",
   "base": "Musk, Ambroxan, Cedarwood"
  }
 },
 {
  "id": "summer-storm",
  "name": "SUMMER STORM",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "1000088316.jpg",
  "p50": 590,
  "p100": 1000,
  "inspired": "Summer Hammer – Lorenzo Pazzaglia",
  "originalEn": "Summer Hammer – Lorenzo Pazzaglia",
  "originalAr": "سمر هامر لورينزو باتزاليا",
  "displayEn": "SUMMER STORM",
  "displayAr": "سمر ستورم",
  "notes": {
   "top": "Mango, Pineapple, Coconut, Tropical Notes, Bergamot, White Rum",
   "heart": "Coconut Milk, Marine Notes, White Flowers",
   "base": "Vetiver, Musk, Sandalwood, Indian Amber"
  }
 },
 {
  "id": "oud-passion",
  "name": "OUD PASSION",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "1000088317.jpg",
  "p50": 600,
  "p100": 1050,
  "inspired": "Oud Maracujá – Maison Crivelli",
  "originalEn": "Oud Maracujá – Maison Crivelli",
  "originalAr": "عود ماراكويا ميزون كريفيلي",
  "displayEn": "OUD PASSION",
  "displayAr": "عود باشن",
  "notes": {
   "top": "Passion Fruit, Fruity Notes, Saffron, Turkish Rose",
   "heart": "Oud, Benzoin, Indonesian Patchouli",
   "base": "Leather, Akigalawood, Amber, Vanilla, Labdanum"
  }
 },
 {
  "id": "bareeq",
  "name": "Bareeq",
  "cat": "men",
  "best": true,
  "bestOrder": 4,
  "img": "1000087907.png",
  "p50": 590,
  "p100": 1000,
  "inspired": "Madawi – Arabian Oud",
  "originalEn": "Madawi – Arabian Oud",
  "originalAr": "مضاوي العربية للعود",
  "displayEn": "Bareeq",
  "displayAr": "بريق",
  "notes": {
   "top": "Peach, Apple Blossom",
   "heart": "Pineapple Blossom",
   "base": "Wild Rose, Musk, Patchouli"
  }
 },
 {
  "id": "pink-charm",
  "name": "PINK CHARM",
  "cat": "women",
  "best": true,
  "bestOrder": 5,
  "img": "1000087900.png",
  "p50": 625,
  "p100": 1000,
  "inspired": "Burberry Her – Burberry",
  "originalEn": "Burberry Her – Burberry",
  "originalAr": "بربري هير بربري",
  "displayEn": "PINK CHARM",
  "displayAr": "بينك تشارم",
  "notes": {
   "top": "Strawberry, Raspberry, Blackberry",
   "heart": "Jasmine, Violet",
   "base": "Musk, Vanilla, Amber"
  }
 },
 {
  "id": "imperial-legacy",
  "name": "IMPERIAL LEGACY",
  "cat": "unisex",
  "best": true,
  "bestOrder": 6,
  "img": "1000087908.png",
  "p50": 650,
  "p100": 1200,
  "inspired": "Hacivat – Nishane",
  "originalEn": "Hacivat – Nishane",
  "originalAr": "هاسيفات نيشان",
  "displayEn": "IMPERIAL LEGACY",
  "displayAr": "إمبريال ليجاسي",
  "notes": {
   "top": "Bergamot, Pineapple, Grapefruit",
   "heart": "Jasmine, Patchouli, Cedarwood",
   "base": "Clearwood, Oakmoss, Dry Timberwood"
  }
 },
 {
  "id": "blue-oasis",
  "name": "BLUE OASIS",
  "cat": "unisex",
  "best": false,
  "bestOrder": 999,
  "img": "1000088321.jpg",
  "p50": 550,
  "p100": 1000,
  "inspired": "Khamrah Waha – Lattafa",
  "originalEn": "Khamrah Waha – Lattafa",
  "originalAr": "خمرة واحة لطافة",
  "displayEn": "BLUE OASIS",
  "displayAr": "بلو أويسيس",
  "notes": {
   "top": "Bergamot, Juniper, Yuzu, Ginger",
   "heart": "Iris, Cucumber, Sage, Sea Salt Accord",
   "base": "Akigalawood, Tonka Bean, Vanilla, Musk, Ambrofix"
  }
 },
 {
  "id": "citrus-harmony",
  "name": "CITRUS HARMONY",
  "cat": "unisex",
  "best": true,
  "bestOrder": 7,
  "img": "1000087910.png",
  "p50": 775,
  "p100": 1400,
  "inspired": "Symphony – Louis Vuitton",
  "originalEn": "Symphony – Louis Vuitton",
  "originalAr": "سيمفوني لويس فيتون",
  "displayEn": "CITRUS HARMONY",
  "displayAr": "سيترس هارموني",
  "notes": {
   "top": "Grapefruit, Bergamot",
   "heart": "Ginger, Orange",
   "base": "Not separately specified by the original house"
  }
 },
 {
  "id": "purple-aura",
  "name": "PURPLE AURA",
  "cat": "women",
  "best": false,
  "bestOrder": 999,
  "img": "1000088582.png",
  "p50": 590,
  "p100": 1000,
  "inspired": "Alien – Mugler",
  "originalEn": "Alien – Mugler",
  "originalAr": "أليان موجلر",
  "displayEn": "PURPLE AURA",
  "displayAr": "بيربل أورا",
  "notes": {
   "top": "Jasmine Sambac",
   "heart": "Cashmeran Wood",
   "base": "White Amber"
  }
 },
 {
  "id": "golden-vanilla",
  "name": "GOLDEN VANILLA",
  "cat": "women",
  "best": false,
  "bestOrder": 999,
  "img": "1000088563.png",
  "p50": 590,
  "p100": 900,
  "inspired": "Olympéa – Paco Rabanne",
  "originalEn": "Olympéa – Paco Rabanne",
  "originalAr": "أوليمبيا باكو رابان",
  "displayEn": "GOLDEN VANILLA",
  "displayAr": "جولدن فانيليا",
  "notes": {
   "top": "Green Mandarin, Water Jasmine, Ginger Flower",
   "heart": "Vanilla, Salt",
   "base": "Ambergris, Cashmere Wood, Sandalwood"
  }
 },
 {
  "id": "femme-paradox",
  "name": "FEMME PARADOX",
  "cat": "women",
  "best": true,
  "bestOrder": 8,
  "img": "1000087911.png",
  "p50": 590,
  "p100": 900,
  "inspired": "Paradoxe – Prada",
  "originalEn": "Paradoxe – Prada",
  "originalAr": "بارادوكس برادا",
  "displayEn": "FEMME PARADOX",
  "displayAr": "فيم بارادوكس",
  "notes": {
   "top": "Pear, Tangerine, Bergamot",
   "heart": "Neroli, Orange Blossom, Jasmine Sambac",
   "base": "Bourbon Vanilla, Amber, White Musk, Benzoin"
  }
 },
 {
  "id": "pink-cloud",
  "name": "PINK CLOUD",
  "cat": "women",
  "best": false,
  "bestOrder": 999,
  "img": "1000088588.png",
  "p50": 590,
  "p100": 900,
  "inspired": "Yum Boujee Marshmallow | 81 – Kayali",
  "originalEn": "Yum Boujee Marshmallow | 81 – Kayali",
  "originalAr": "يم بوجي مارشميلو 81 كيالي",
  "displayEn": "PINK CLOUD",
  "displayAr": "بينك كلاود",
  "notes": {
   "top": "Strawberry, Nectarine, Italian Lemon, Freesia, Apple",
   "heart": "Marshmallow, Coconut, Orange Blossom",
   "base": "Whipped Vanilla, Pink Musk, Raspberry Sugar, Ambrox"
  }
 },
 {
  "id": "vanilla-blush",
  "name": "VANILLA BLUSH",
  "cat": "women",
  "best": true,
  "bestOrder": 9,
  "img": "1000087912.png",
  "p50": 590,
  "p100": 900,
  "inspired": "Roses Vanille – Mancera",
  "originalEn": "Roses Vanille – Mancera",
  "originalAr": "روز فانيليا مانسيرا",
  "displayEn": "VANILLA BLUSH",
  "displayAr": "فانيليا بلش",
  "notes": {
   "top": "Italian Lemon",
   "heart": "Turkish Rose",
   "base": "Vanilla, Cedarwood, White Musk"
  }
 },
 {
  "id": "roman-desire",
  "name": "ROMAN DESIRE",
  "cat": "women",
  "best": true,
  "bestOrder": 10,
  "img": "1000087913.png",
  "p50": 590,
  "p100": 900,
  "inspired": "Donna Born in Roma Intense – Valentino",
  "originalEn": "Donna Born in Roma Intense – Valentino",
  "originalAr": "دونا بورن إن روما إنتنس فالنتينو",
  "displayEn": "ROMAN DESIRE",
  "displayAr": "رومان ديزاير",
  "notes": {
   "top": "Bourbon Vanilla",
   "heart": "Jasmine",
   "base": "Benzoin"
  }
 },
 {
  "id": "vanilla-touch",
  "name": "VANILLA TOUCH",
  "cat": "women",
  "best": false,
  "bestOrder": 999,
  "img": "1000088590.jpg",
  "p50": 590,
  "p100": 900,
  "inspired": "Bare Vanilla – Victoria's Secret",
  "originalEn": "Bare Vanilla – Victoria's Secret",
  "originalAr": "بير فانيليا فيكتوريا سيكريت",
  "displayEn": "VANILLA TOUCH",
  "displayAr": "فانيليا تاتش",
  "notes": {
   "top": "Whipped Vanilla",
   "heart": "Creamy Vanilla Accord",
   "base": "Soft Cashmere"
  }
 },
 {
  "id": "blush-bloom",
  "name": "BLUSH BLOOM",
  "cat": "women",
  "best": false,
  "bestOrder": 999,
  "img": "1000088591.jpg",
  "p50": 590,
  "p100": 900,
  "inspired": "Delina – Parfums de Marly",
  "originalEn": "Delina – Parfums de Marly",
  "originalAr": "ديلينا بارفان دي مارلي",
  "displayEn": "BLUSH BLOOM",
  "displayAr": "بلش بلوم",
  "notes": {
   "top": "Lychee, Rhubarb, Bergamot",
   "heart": "Damascena Rose, Nutmeg",
   "base": "Cashmeran, Musk, Vetiver"
  }
 },
 {
  "id": "golden-lady",
  "name": "GOLDEN LADY",
  "cat": "women",
  "best": false,
  "bestOrder": 999,
  "img": "1000088606.jpg",
  "p50": 600,
  "p100": 1000,
  "inspired": "Libre – Yves Saint Laurent",
  "originalEn": "Libre – Yves Saint Laurent",
  "originalAr": "ليبر إيف سان لوران",
  "displayEn": "GOLDEN LADY",
  "displayAr": "جولدن ليدي",
  "notes": {
   "top": "Lavender",
   "heart": "Orange Blossom",
   "base": "Bourbon Vanilla, Musk"
  }
 },
 {
  "id": "velvet-heels",
  "name": "VELVET HEELS",
  "cat": "women",
  "best": false,
  "bestOrder": 999,
  "img": "1000088607.jpg",
  "p50": 600,
  "p100": 1000,
  "inspired": "Good Girl – Carolina Herrera",
  "originalEn": "Good Girl – Carolina Herrera",
  "originalAr": "جود جيرل كارولينا هيريرا",
  "displayEn": "VELVET HEELS",
  "displayAr": "فيلفيت هيلز",
  "notes": {
   "top": "Almond",
   "heart": "Jasmine Sambac, Tuberose",
   "base": "Tonka Bean, Cocoa"
  }
 },
 {
  "id": "black-espresso",
  "name": "BLACK ESPRESSO",
  "cat": "women",
  "best": false,
  "bestOrder": 999,
  "img": "1000088609.jpg",
  "p50": 675,
  "p100": 1000,
  "inspired": "Black Opium – Yves Saint Laurent",
  "originalEn": "Black Opium – Yves Saint Laurent",
  "originalAr": "بلاك أوبيوم إيف سان لوران",
  "displayEn": "BLACK ESPRESSO",
  "displayAr": "بلاك إسبريسو",
  "notes": {
   "top": "Pear, Pink Pepper, Orange Blossom",
   "heart": "Coffee, Jasmine, Bitter Almond, Licorice",
   "base": "Vanilla, Patchouli, Cedarwood, Cashmere Wood"
  }
 },
 {
  "id": "tobacco-noir",
  "name": "TOBACCO NOIR",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "1000088322.jpg",
  "p50": 600,
  "p100": 1000,
  "inspired": "Tobacco Vanille – Tom Ford",
  "originalEn": "Tobacco Vanille – Tom Ford",
  "originalAr": "توباكو فانيليا توم فورد",
  "displayEn": "TOBACCO NOIR",
  "displayAr": "توباكو نوار",
  "notes": {
   "top": "Tobacco Leaf, Spicy Notes",
   "heart": "Vanilla, Cacao, Tonka Bean, Tobacco Blossom",
   "base": "Dried Fruits, Woody Notes"
  }
 },
 {
  "id": "naxora",
  "name": "NAXORA",
  "cat": "unisex",
  "best": false,
  "bestOrder": 999,
  "img": "1000088323.jpg",
  "p50": 700,
  "p100": 1250,
  "inspired": "Naxos – Xerjoff",
  "originalEn": "Naxos – Xerjoff",
  "originalAr": "ناكسوس زيرجوف",
  "displayEn": "NAXORA",
  "displayAr": "ناكسورا",
  "notes": {
   "top": "Bergamot, Lemon, Lavender",
   "heart": "Honey, Cinnamon, Jasmine Sambac, Cashmeran",
   "base": "Tobacco, Vanilla, Tonka Bean"
  }
 },
 {
  "id": "dark-noir-1",
  "name": "DARK NOIR",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "1000088326.jpg",
  "p50": 700,
  "p100": 1250,
  "inspired": "Ombré Leather – Tom Ford",
  "originalEn": "Ombré Leather – Tom Ford",
  "originalAr": "أومبري ليذر توم فورد",
  "displayEn": "DARK NOIR",
  "displayAr": "دارك نوار",
  "notes": {
   "top": "Cardamom",
   "heart": "Leather, Jasmine Sambac",
   "base": "Amber, Patchouli, Moss"
  }
 },
 {
  "id": "golden-touch",
  "name": "GOLDEN TOUCH",
  "cat": "women",
  "best": false,
  "bestOrder": 999,
  "img": "1000088327.jpg",
  "p50": 700,
  "p100": 1200,
  "inspired": "Rosendo Mateu Nº 5 – Rosendo Mateu",
  "originalEn": "Rosendo Mateu Nº 5 – Rosendo Mateu",
  "originalAr": "روزيندو ماتيو رقم 5",
  "displayEn": "GOLDEN TOUCH",
  "displayAr": "جولدن تاتش",
  "notes": {
   "top": "Exotic Floral Notes, Spices, Saffron",
   "heart": "Carnation, Lily of the Valley",
   "base": "Amber, Vanilla, Musk, Tonka Beans, Strawberry"
  }
 },
 {
  "id": "blue-current",
  "name": "BLUE CURRENT",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "1000088328.jpg",
  "p50": 675,
  "p100": 1125,
  "inspired": "40 Knots – Xerjoff",
  "originalEn": "40 Knots – Xerjoff",
  "originalAr": "فورتي نوتس زيرجوف",
  "displayEn": "BLUE CURRENT",
  "displayAr": "بلو كارنت",
  "notes": {},
  "notesList": [
   [
    "Marine Notes",
    "Sea Salt, Sea Water"
   ],
   [
    "Green & Woody Notes",
    "Green Notes, Cedarwood"
   ],
   [
    "Character",
    "Fresh, Salty, Woody"
   ]
  ]
 },
 {
  "id": "sweet-theory",
  "name": "SWEET THEORY",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "1000088329.jpg",
  "p50": 625,
  "p100": 1050,
  "inspired": "Althaïr – Parfums de Marly",
  "originalEn": "Althaïr – Parfums de Marly",
  "originalAr": "ألتير بارفان دي مارلي",
  "displayEn": "SWEET THEORY",
  "displayAr": "سويت ثيوري",
  "notes": {
   "top": "Bergamot, Mandarin, Elemi",
   "heart": "Orange Blossom, Cinnamon, Cardamom",
   "base": "Bourbon Vanilla, Guaiac Wood, Praline"
  }
 },
 {
  "id": "origin",
  "name": "ORIGIN",
  "cat": "men",
  "best": true,
  "bestOrder": 11,
  "img": "1000087914.png",
  "p50": 800,
  "p100": 1400,
  "inspired": "Purpose 50 – Amouage",
  "originalEn": "Purpose 50 – Amouage",
  "originalAr": "بوربوز 50 أمواج",
  "displayEn": "ORIGIN",
  "displayAr": "أوريجين",
  "notes": {
   "top": "Bergamot, Pink Pepper, Frankincense, Pimento Berry",
   "heart": "Rose, Sand Vetiver, Sandalwood, Papyrus",
   "base": "Saffron, Suede, Mystikal, Akigalawood, Vanilla"
  }
 },
 {
  "id": "mindset",
  "name": "MINDSET",
  "cat": "unisex",
  "best": true,
  "bestOrder": 12,
  "img": "1000087915.png",
  "p50": 825,
  "p100": 1500,
  "inspired": "Decision – Amouage",
  "originalEn": "Decision – Amouage",
  "originalAr": "ديسيجن أمواج",
  "displayEn": "MINDSET",
  "displayAr": "مايندست",
  "notes": {
   "top": "Bergamot, Pink Pepper, Cardamom",
   "heart": "Frankincense, Myrrh, Juniper Berries",
   "base": "Atlas Cedarwood, Patchouli, Vanilla"
  }
 },
 {
  "id": "dark-noir",
  "name": "Nice",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "1000088334.png",
  "p50": 600,
  "p100": 1000,
  "inspired": "Ombre Nomade – Louis Vuitton",
  "originalEn": "Ombre Nomade – Louis Vuitton",
  "originalAr": "أومبري نوماد لويس فيتون",
  "displayEn": "Nice",
  "displayAr": "نايس",
  "notes": {
   "top": "Raspberry",
   "heart": "Incense",
   "base": "Oud Wood, Benzoin"
  }
 },
 {
  "id": "dark-bloom",
  "name": "DARK BLOOM",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "1000088340.png",
  "p50": 600,
  "p100": 1050,
  "inspired": "Black Orchid – Tom Ford",
  "originalEn": "Black Orchid – Tom Ford",
  "originalAr": "بلاك أوركيد توم فورد",
  "displayEn": "DARK BLOOM",
  "displayAr": "دارك بلوم",
  "notes": {
   "top": "Black Truffle, Ylang Ylang, Bergamot",
   "heart": "Black Orchid, Black Plum, Rum Absolute",
   "base": "Patchouli, Vanilla"
  }
 },
 {
  "id": "one-thousand",
  "name": "ONE THOUSAND",
  "cat": "unisex",
  "best": false,
  "bestOrder": 999,
  "img": "1000088341.png",
  "p50": 590,
  "p100": 900,
  "inspired": "Alf Lail O Lail – Ajmal",
  "originalEn": "Alf Lail O Lail – Ajmal",
  "originalAr": "ألف ليل وليل أجمل",
  "displayEn": "ONE THOUSAND",
  "displayAr": "وان ثاوزند",
  "notes": {
   "top": "Amber",
   "heart": "Rose, Saffron",
   "base": "Musk"
  }
 },
 {
  "id": "wanted-noir",
  "name": "WANTED NOIR",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "1000088343.png",
  "p50": 625,
  "p100": 1050,
  "inspired": "The Most Wanted Eau de Parfum Intense – Azzaro",
  "originalEn": "The Most Wanted Eau de Parfum Intense – Azzaro",
  "originalAr": "ذا موست وانتد أو دو بارفان إنتنس أزارو",
  "displayEn": "WANTED NOIR",
  "displayAr": "وانتد نوار",
  "notes": {
   "top": "Green Cardamom",
   "heart": "Toffee Accord",
   "base": "Amber Woods"
  }
 },
 {
  "id": "amber-desire",
  "name": "AMBER DESIRE",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "1000088342.png",
  "p50": 600,
  "p100": 1050,
  "inspired": "The Most Wanted Parfum – Azzaro",
  "originalEn": "The Most Wanted Parfum – Azzaro",
  "originalAr": "ذا موست وانتد بارفان أزارو",
  "displayEn": "AMBER DESIRE",
  "displayAr": "أمبر ديزاير",
  "notes": {
   "top": "Red Ginger",
   "heart": "Incandescent Woods",
   "base": "Bourbon Vanilla"
  }
 },
 {
  "id": "citrus-edge",
  "name": "CITRUS EDGE",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "1000088544.jpg",
  "p50": 600,
  "p100": 975,
  "inspired": "Tygar – Bvlgari",
  "originalEn": "Tygar – Bvlgari",
  "originalAr": "تايجر بولغاري",
  "displayEn": "CITRUS EDGE",
  "displayAr": "سيترس إيدج",
  "notes": {
   "top": "Grapefruit",
   "heart": "Indian Ginger",
   "base": "Ambroxan"
  }
 },
 {
  "id": "royal-club",
  "name": "ROYAL CLUB",
  "cat": "men",
  "best": true,
  "bestOrder": 13,
  "img": "1000087916.png",
  "p50": 500,
  "p100": 900,
  "inspired": "Layton – Parfums de Marly",
  "originalEn": "Layton – Parfums de Marly",
  "originalAr": "لايتون بارفان دي مارلي",
  "displayEn": "ROYAL CLUB",
  "displayAr": "رويال كلوب",
  "notes": {
   "top": "Apple, Bergamot, Cardamom",
   "heart": "Lavender, Violet, Geranium",
   "base": "Patchouli, Vanilla, Guaiac Wood, Praline"
  }
 },
 {
  "id": "blue-oud",
  "name": "BLUE OUD",
  "cat": "men",
  "best": true,
  "bestOrder": 14,
  "img": "1000087917.png",
  "p50": 725,
  "p100": 1300,
  "inspired": "Interlude Man – Amouage",
  "originalEn": "Interlude Man – Amouage",
  "originalAr": "إنترلود مان أمواج",
  "displayEn": "BLUE OUD",
  "displayAr": "بلو عود",
  "notes": {
   "top": "Bergamot, Oregano, Pimento Berry",
   "heart": "Amber, Frankincense, Cistus, Opoponax",
   "base": "Leather, Agarwood Smoke, Patchouli, Sandalwood"
  }
 },
 {
  "id": "gentleman",
  "name": "GENTLEMAN",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "1000088376.jpg",
  "p50": 625,
  "p100": 1075,
  "inspired": "Boss Bottled – Hugo Boss",
  "originalEn": "Boss Bottled – Hugo Boss",
  "originalAr": "بوس بوتلد هوجو بوس",
  "displayEn": "GENTLEMAN",
  "displayAr": "جنتلمان",
  "notes": {
   "top": "Apple, Citrus Fruits",
   "heart": "Cinnamon, Cloves, Geranium",
   "base": "Sandalwood, Cedarwood, Vetiver, Vanilla"
  }
 },
 {
  "id": "signature",
  "name": "SIGNATURE",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "1000088377.jpg",
  "p50": 625,
  "p100": 1050,
  "inspired": "Montblanc Legend – Montblanc",
  "originalEn": "Montblanc Legend – Montblanc",
  "originalAr": "مون بلان ليجند مون بلان",
  "displayEn": "SIGNATURE",
  "displayAr": "سيجنتشر",
  "notes": {
   "top": "Lavender, Citrus, Bergamot",
   "heart": "White Cedar, Rose, Fresh Jasmine",
   "base": "Evernyl (Oak Accord), Sandalwood, Tonka Beans"
  }
 },
 {
  "id": "dark-mode",
  "name": "DARK MODE",
  "cat": "men",
  "best": true,
  "bestOrder": 15,
  "img": "1000087926.png",
  "p50": 575,
  "p100": 1075,
  "inspired": "Sauvage Elixir – Dior",
  "originalEn": "Sauvage Elixir – Dior",
  "originalAr": "سوفاج إليكسير ديور",
  "displayEn": "DARK MODE",
  "displayAr": "دارك مود",
  "notes": {
   "top": "Grapefruit, Cinnamon, Nutmeg, Cardamom",
   "heart": "Lavender",
   "base": "Licorice, Amber, Sandalwood, Patchouli, Haitian Vetiver"
  }
 },
 {
  "id": "open-air",
  "name": "OPEN AIR",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "1000087698.png",
  "p50": 575,
  "p100": 1000,
  "inspired": "Sauvage – Dior",
  "originalEn": "Sauvage – Dior",
  "originalAr": "سوفاج ديور",
  "displayEn": "OPEN AIR",
  "displayAr": "أوبن إير",
  "notes": {
   "top": "Calabrian Bergamot, Sichuan Pepper",
   "heart": "Ambroxan, Elemi",
   "base": "Ambery Woods, Marine Woods"
  }
 },
 {
  "id": "volt-mode",
  "name": "VOLT MODE",
  "cat": "men",
  "best": true,
  "bestOrder": 16,
  "img": "1000087927.png",
  "p50": 625,
  "p100": 1050,
  "inspired": "Invictus Victory Elixir – Rabanne",
  "originalEn": "Invictus Victory Elixir – Rabanne",
  "originalAr": "إنفيكتوس فيكتوري إليكسير رابان",
  "displayEn": "VOLT MODE",
  "displayAr": "فولت مود",
  "notes": {
   "top": "Tonka Bean",
   "heart": "Incense",
   "base": "Opulent Woods"
  }
 },
 {
  "id": "olympus",
  "name": "OLYMPUS",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "1000088378.jpg",
  "p50": 625,
  "p100": 1050,
  "inspired": "Eros – Versace",
  "originalEn": "Eros – Versace",
  "originalAr": "إيروس فيرساتشي",
  "displayEn": "OLYMPUS",
  "displayAr": "أوليمبوس",
  "notes": {
   "top": "Italian Lemon, Mandarin, Mint, Candied Apple",
   "heart": "Geranium, Clary Sage, AmberMax",
   "base": "Cedarwood, Vetiver, Patchouli, Sandalwood, Vanilla"
  }
 },
 {
  "id": "untitled-nov-27-16-00",
  "name": "MIDNIGHT",
  "cat": "men",
  "best": true,
  "bestOrder": 17,
  "img": "1000087712.png",
  "p50": 600,
  "p100": 1075,
  "inspired": "Ultra Male – Jean Paul Gaultier",
  "originalEn": "Ultra Male – Jean Paul Gaultier",
  "originalAr": "ألترا ميل جان بول جوتييه",
  "displayEn": "MIDNIGHT",
  "displayAr": "ميدنايت",
  "notes": {
   "top": "Pear, Lavender, Mint, Bergamot, Lemon",
   "heart": "Cinnamon, Clary Sage, Caraway",
   "base": "Black Vanilla, Amber, Patchouli, Cedarwood"
  }
 },
 {
  "id": "argent-spice",
  "name": "ARGENT SPICE",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "1000088383.jpg",
  "p50": 600,
  "p100": 1050,
  "inspired": "Silver Scent – Jacques Bogart",
  "originalEn": "Silver Scent – Jacques Bogart",
  "originalAr": "سيلفر سينت جاك بوغار",
  "displayEn": "ARGENT SPICE",
  "displayAr": "أرجنت سبايس",
  "notes": {
   "top": "Orange Blossom, Lemon",
   "heart": "Lavender, Cardamom, Nutmeg, Rosemary, Coriander, Geranium",
   "base": "Litchi, Tonka Bean, Teak Wood, Vetiver"
  }
 },
 {
  "id": "pelagio",
  "name": "PELAGIO",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "1000088385.jpg",
  "p50": 575,
  "p100": 900,
  "inspired": "Acqua di Giò – Giorgio Armani",
  "originalEn": "Acqua di Giò – Giorgio Armani",
  "originalAr": "أكوا دي جيو جورجيو أرماني",
  "displayEn": "PELAGIO",
  "displayAr": "بيلاجيو",
  "notes": {
   "top": "Marine Notes, Bergamot",
   "heart": "Jasmine, Rosemary, Cedarwood",
   "base": "White Musk, Patchouli"
  }
 },
 {
  "id": "obsidian",
  "name": "OBSIDIAN",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "1000088392.jpg",
  "p50": 590,
  "p100": 900,
  "inspired": "Acqua di Giò Profumo – Giorgio Armani",
  "originalEn": "Acqua di Giò Profumo – Giorgio Armani",
  "originalAr": "أكوا دي جيو بروفومو جورجيو أرماني",
  "displayEn": "OBSIDIAN",
  "displayAr": "أوبسيديان",
  "notes": {
   "top": "Marine Notes, Bergamot",
   "heart": "Rosemary, Sage, Geranium",
   "base": "Incense, Patchouli"
  }
 },
 {
  "id": "maninka",
  "name": "MANINKA",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "1000088395.jpg",
  "p50": 600,
  "p100": 900,
  "inspired": "BOSS The Scent – Hugo Boss",
  "originalEn": "BOSS The Scent – Hugo Boss",
  "originalAr": "بوس ذا سينت هوجو بوس",
  "displayEn": "MANINKA",
  "displayAr": "مانينكا",
  "notes": {
   "top": "Ginger",
   "heart": "Maninka Fruit, Lavender",
   "base": "Leather Accord"
  }
 },
 {
  "id": "davana-gold",
  "name": "MADRID",
  "cat": "men",
  "best": true,
  "bestOrder": 18,
  "img": "1000087928.png",
  "p50": 625,
  "p100": 1075,
  "inspired": "1 Million Elixir – Rabanne",
  "originalEn": "1 Million Elixir – Rabanne",
  "originalAr": "وان مليون إليكسير رابان",
  "displayEn": "MADRID",
  "displayAr": "مدريد",
  "notes": {
   "top": "Apple, Davana",
   "heart": "Damask Rose, Osmanthus, Cedarwood",
   "base": "Vanilla Absolute, Tonka Bean, Patchouli"
  }
 },
 {
  "id": "noble-gold",
  "name": "NOBLE GOLD",
  "cat": "men",
  "best": true,
  "bestOrder": 19,
  "img": "1000087930.png",
  "p50": 590,
  "p100": 1075,
  "inspired": "1 Million – Rabanne",
  "originalEn": "1 Million – Rabanne",
  "originalAr": "وان مليون رابان",
  "displayEn": "NOBLE GOLD",
  "displayAr": "نوبل جولد",
  "notes": {
   "top": "Blood Mandarin, Grapefruit, Mint",
   "heart": "Cinnamon, Rose, Spicy Notes",
   "base": "Leathery Amber, Patchouli, Woody Notes"
  }
 },
 {
  "id": "cataract",
  "name": "CATARACT",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "1000088397.jpg",
  "p50": 600,
  "p100": 1000,
  "inspired": "Stronger With You Absolutely – Emporio Armani",
  "originalEn": "Stronger With You Absolutely – Emporio Armani",
  "originalAr": "سترونجر ويذ يو أبسولوتلي إمبوريو أرماني",
  "displayEn": "CATARACT",
  "displayAr": "كاتاراكت",
  "notes": {
   "top": "Rum Accord",
   "heart": "Lavender",
   "base": "Vanilla, Cedarwood"
  }
 },
 {
  "id": "four-seasons",
  "name": "FOUR SEASONS",
  "cat": "men",
  "best": true,
  "bestOrder": 20,
  "img": "1000087931.png",
  "p50": 625,
  "p100": 1050,
  "inspired": "Stronger With You Intensely – Emporio Armani",
  "originalEn": "Stronger With You Intensely – Emporio Armani",
  "originalAr": "سترونجر ويذ يو إنتنسلي إمبوريو أرماني",
  "displayEn": "FOUR SEASONS",
  "displayAr": "فور سيزونز",
  "notes": {
   "top": "Pink Pepper, Violet Accord, Juniper",
   "heart": "Lavender, Sage, Iris, Cinnamon",
   "base": "Amber Woods, Vanilla, Sugared Chestnut, Suede"
  }
 },
 {
  "id": "verona",
  "name": "VERONA",
  "cat": "men",
  "best": true,
  "bestOrder": 21,
  "img": "1000088005.png",
  "p50": 600,
  "p100": 1075,
  "inspired": "Stronger With You – Emporio Armani",
  "originalEn": "Stronger With You – Emporio Armani",
  "originalAr": "سترونجر ويذ يو إمبوريو أرماني",
  "displayEn": "VERONA",
  "displayAr": "فيرونا",
  "notes": {
   "top": "Candied Chestnut, Cardamom, Pink Pepper, Violet Leaves",
   "heart": "Lavender, Tender Sage",
   "base": "Vanilla"
  }
 },
 {
  "id": "la-gouna",
  "name": "LA GOUNA",
  "cat": "men",
  "best": true,
  "bestOrder": 22,
  "img": "1000087943.png",
  "p50": 590,
  "p100": 900,
  "inspired": "Le Male Le Parfum – Jean Paul Gaultier",
  "originalEn": "Le Male Le Parfum – Jean Paul Gaultier",
  "originalAr": "لو مال لو بارفان جان بول جوتييه",
  "displayEn": "LA GOUNA",
  "displayAr": "الجونة",
  "notes": {
   "top": "Cardamom",
   "heart": "Lavender, Iris",
   "base": "Vanilla"
  }
 },
 {
  "id": "capri-inspired-by-le-male-elixir-absolu",
  "name": "CAPRI",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "1000088398.jpg",
  "p50": 600,
  "p100": 1050,
  "inspired": "Le Male Elixir Absolu – Jean Paul Gaultier",
  "originalEn": "Le Male Elixir Absolu – Jean Paul Gaultier",
  "originalAr": "لو مال إليكسير أبسولو جان بول جوتييه",
  "displayEn": "CAPRI",
  "displayAr": "كابري",
  "notes": {
   "top": "Plum",
   "heart": "Lavender",
   "base": "Tonka Bean"
  }
 },
 {
  "id": "monte-carlo",
  "name": "MONTE CARLO",
  "cat": "men",
  "best": true,
  "bestOrder": 23,
  "img": "1000087944_b829b769-cfff-4450-bb22-73ec89ecfe06.png",
  "p50": 600,
  "p100": 1100,
  "inspired": "Le Male Elixir – Jean Paul Gaultier",
  "originalEn": "Le Male Elixir – Jean Paul Gaultier",
  "originalAr": "لو مال إليكسير جان بول جوتييه",
  "displayEn": "MONTE CARLO",
  "displayAr": "مونت كارلو",
  "notes": {
   "top": "Lavender, Mint",
   "heart": "Vanilla, Benzoin",
   "base": "Tonka Bean"
  }
 },
 {
  "id": "victory-edge",
  "name": "VICTORY EDGE",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "1000088399.jpg",
  "p50": 600,
  "p100": 1050,
  "inspired": "Invictus – Paco Rabanne",
  "originalEn": "Invictus – Paco Rabanne",
  "originalAr": "إنفيكتوس باكو رابان",
  "displayEn": "VICTORY EDGE",
  "displayAr": "فيكتوري إيدج",
  "notes": {
   "top": "Grapefruit, Mandarin Orange, Marine Notes",
   "heart": "Bay Leaf, Jasmine",
   "base": "Guaiac Wood, Patchouli, Oakmoss, Ambergris"
  }
 },
 {
  "id": "golden-legacy",
  "name": "GOLDEN LEGACY",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "1000088400.jpg",
  "p50": 590,
  "p100": 900,
  "inspired": "The One – Dolce&Gabbana",
  "originalEn": "The One – Dolce&Gabbana",
  "originalAr": "ذا وان دولتشي آند غابانا",
  "displayEn": "GOLDEN LEGACY",
  "displayAr": "جولدن ليجاسي",
  "notes": {
   "top": "Grapefruit, Coriander, Basil",
   "heart": "Ginger, Cardamom, Orange Blossom",
   "base": "Tobacco, Amber, Cedarwood"
  }
 },
 {
  "id": "eden-elixir",
  "name": "EDEN ELIXIR",
  "cat": "unisex",
  "best": true,
  "bestOrder": 24,
  "img": "1000087945.png",
  "p50": 600,
  "p100": 900,
  "inspired": "Le Beau Paradise Garden – Jean Paul Gaultier",
  "originalEn": "Le Beau Paradise Garden – Jean Paul Gaultier",
  "originalAr": "لو بو بارادايس جاردن جان بول جوتييه",
  "displayEn": "EDEN ELIXIR",
  "displayAr": "إيدن إليكسير",
  "notes": {
   "top": "Coconut Water",
   "heart": "Green Fig",
   "base": "Sandalwood"
  }
 },
 {
  "id": "noir-desire",
  "name": "NOIR DESIRE",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "1000088401.jpg",
  "p50": 600,
  "p100": 1050,
  "inspired": "La Nuit de L’Homme – Yves Saint Laurent",
  "originalEn": "La Nuit de L’Homme – Yves Saint Laurent",
  "originalAr": "لا نوي دو لوم إيف سان لوران",
  "displayEn": "NOIR DESIRE",
  "displayAr": "نوار ديزاير",
  "notes": {
   "top": "Bergamot, Cardamom",
   "heart": "Lavender, Black Pepper, Cedarwood",
   "base": "Vetiver, Tonka Bean"
  }
 },
 {
  "id": "amber-strike",
  "name": "AMBER STRIKE",
  "cat": "men",
  "best": true,
  "bestOrder": 25,
  "img": "1000088019.png",
  "p50": 600,
  "p100": 1050,
  "inspired": "Spicebomb Extreme – Viktor&Rolf",
  "originalEn": "Spicebomb Extreme – Viktor&Rolf",
  "originalAr": "سبايس بومب إكستريم فيكتور آند رولف",
  "displayEn": "AMBER STRIKE",
  "displayAr": "أمبر سترايك",
  "notes": {
   "top": "Lavender, Black Pepper",
   "heart": "Cinnamon, Cumin, Saffron",
   "base": "Tobacco, Bourbon, Vanilla, Woody Amber"
  }
 },
 {
  "id": "midnight-iris",
  "name": "MIDNIGHT IRIS",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "1000088402.jpg",
  "p50": 600,
  "p100": 900,
  "inspired": "Dior Homme Intense",
  "originalEn": "Dior Homme Intense",
  "originalAr": "ديور هوم إنتنس",
  "displayEn": "MIDNIGHT IRIS",
  "displayAr": "ميدنايت آيريس",
  "notes": {
   "top": "Lavender",
   "heart": "Iris, Ambrette, Pear",
   "base": "Virginia Cedar, Vetiver"
  }
 },
 {
  "id": "white-ace",
  "name": "WHITE ACE",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "1000088417.jpg",
  "p50": 590,
  "p100": 900,
  "inspired": "Lacoste White",
  "originalEn": "Lacoste White",
  "originalAr": "لاكوست وايت",
  "displayEn": "WHITE ACE",
  "displayAr": "وايت إيس",
  "notes": {
   "top": "Grapefruit, Rosemary, Cardamom",
   "heart": "Tuberose, Ylang-Ylang",
   "base": "Cedarwood, Vetiver, Leather, Suede"
  }
 },
 {
  "id": "blue-force",
  "name": "BLUE FORCE",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "1000088521.jpg",
  "p50": 675,
  "p100": 1100,
  "inspired": "Versace Dylan Blue.",
  "originalEn": "Versace Dylan Blue",
  "originalAr": "فيرساتشي ديلان بلو",
  "displayEn": "BLUE FORCE",
  "displayAr": "بلو فورس",
  "notes": {
   "top": "Calabrian Bergamot, Grapefruit, Fig Leaf, Water Notes",
   "heart": "Violet Leaf, Papyrus, Patchouli, Black Pepper, Ambroxan",
   "base": "Musk, Incense, Tonka Bean, Saffron"
  }
 },
 {
  "id": "blue-majesty",
  "name": "BLUE MAJESTY",
  "cat": "men",
  "best": true,
  "bestOrder": 26,
  "img": "1000088024.png",
  "p50": 600,
  "p100": 1000,
  "inspired": "Bleu de Chanel Eau de Parfum",
  "originalEn": "Bleu de Chanel Eau de Parfum",
  "originalAr": "بلو دي شانيل أو دو بارفان",
  "displayEn": "BLUE MAJESTY",
  "displayAr": "بلو ماجستي",
  "notes": {
   "top": "Grapefruit, Lemon, Mint, Pink Pepper",
   "heart": "Ginger, Nutmeg, Jasmine, Iso E Super",
   "base": "Sandalwood, Cedarwood, Incense, Amber, Patchouli, Labdanum, White Musk"
  }
 },
 {
  "id": "blue-icon",
  "name": "BLUE ICON",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "1000088522.jpg",
  "p50": 590,
  "p100": 900,
  "inspired": "Bleu de Chanel L’Exclusif",
  "originalEn": "Bleu de Chanel L’Exclusif",
  "originalAr": "بلو دي شانيل ليكسكلوسيف",
  "displayEn": "BLUE ICON",
  "displayAr": "بلو آيكون",
  "notes": {
   "top": "Citrus, Aromatic Notes",
   "heart": "Sandalwood, Cistus Labdanum",
   "base": "Amber, Woody Notes, Leather Accords"
  }
 },
 {
  "id": "black-rebel",
  "name": "BLACK REBEL",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "1000088523.jpg",
  "p50": 600,
  "p100": 1050,
  "inspired": "Paco Rabanne Black XS L’Excès",
  "originalEn": "Paco Rabanne Black XS L’Excès",
  "originalAr": "باكو رابان بلاك إكس إس ليكسيس",
  "displayEn": "BLACK REBEL",
  "displayAr": "بلاك ريبل",
  "notes": {
   "top": "Amalfi Lemon, Lavender",
   "heart": "Cypriol, Sea Notes",
   "base": "Amber, Patchouli"
  }
 },
 {
  "id": "avant",
  "name": "AVANT",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "1000088486.jpg",
  "p50": 600,
  "p100": 1050,
  "inspired": "Creed Aventus",
  "originalEn": "Creed Aventus",
  "originalAr": "كريد أفينتوس",
  "displayEn": "AVANT",
  "displayAr": "أفانت",
  "notes": {
   "top": "Calabrian Bergamot, Sicilian Lemon, Blackcurrant Leaf",
   "heart": "Pineapple, Pink Pepper, Jasmine",
   "base": "Birch, Patchouli, Musk"
  }
 },
 {
  "id": "ideal-intense",
  "name": "IDEAL INTENSE",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "1000088540.jpg",
  "p50": 700,
  "p100": 1300,
  "inspired": "Guerlain L’Homme Idéal Extrême",
  "originalEn": "Guerlain L’Homme Idéal Extrême",
  "originalAr": "جيرلان لوم إيديال إكستريم",
  "displayEn": "IDEAL INTENSE",
  "displayAr": "إيديال إنتنس",
  "notes": {
   "top": "Almond, Bergamot, Pink Pepper",
   "heart": "Plum, Cinnamon, Heliotrope",
   "base": "Tobacco, Leather, Cedarwood, Patchouli"
  }
 },
 {
  "id": "silver-motion",
  "name": "SILVER MOTION",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "1000088525.jpg",
  "p50": 600,
  "p100": 1050,
  "inspired": "Chanel Allure Homme Sport",
  "originalEn": "Chanel Allure Homme Sport",
  "originalAr": "شانيل ألور هوم سبورت",
  "displayEn": "SILVER MOTION",
  "displayAr": "سيلفر موشن",
  "notes": {
   "top": "Orange, Mandarin, Sea Notes, Aldehydes",
   "heart": "Pepper, Neroli, Cedar",
   "base": "Tonka Bean, Vanilla, White Musk, Amber, Vetiver, Elemi"
  }
 },
 {
  "id": "pure-aura",
  "name": "PURE AURA",
  "cat": "unisex",
  "best": true,
  "bestOrder": 27,
  "img": "1000087946.png",
  "p50": 650,
  "p100": 1150,
  "inspired": "Xerjoff Erba Pura",
  "originalEn": "Xerjoff Erba Pura",
  "originalAr": "زيرجوف إيربا بورا",
  "displayEn": "PURE AURA",
  "displayAr": "بيور أورا",
  "notes": {
   "top": "Sicilian Orange, Calabrian Bergamot, Sicilian Lemon",
   "heart": "Mediterranean Fruits",
   "base": "White Musk, Amber, Madagascar Vanilla"
  }
 },
 {
  "id": "after-effect",
  "name": "AFTER EFFECT",
  "cat": "unisex",
  "best": false,
  "bestOrder": 999,
  "img": "1000088524.jpg",
  "p50": 600,
  "p100": 1200,
  "inspired": "Initio Side Effect",
  "originalEn": "Initio Side Effect",
  "originalAr": "إنيشيو سايد إفكت",
  "displayEn": "AFTER EFFECT",
  "displayAr": "أفتر إفكت",
  "notes": {
   "top": "Rum, Cinnamon",
   "heart": "Tobacco",
   "base": "Vanilla"
  }
 },
 {
  "id": "imperial-oud",
  "name": "IMPERIAL OUD",
  "cat": "unisex",
  "best": true,
  "bestOrder": 28,
  "img": "1000087821.png",
  "p50": 590,
  "p100": 975,
  "inspired": "Lancôme Oud Bouquet",
  "originalEn": "Lancôme Oud Bouquet",
  "originalAr": "لانكوم عود بوكيه",
  "displayEn": "IMPERIAL OUD",
  "displayAr": "إمبريال عود",
  "notes": {
   "top": "Saffron",
   "heart": "Rose, Oud",
   "base": "Vanilla, Praline"
  }
 },
 {
  "id": "silver-stream",
  "name": "SILVER STREAM",
  "cat": "unisex",
  "best": false,
  "bestOrder": 999,
  "img": "1000088526.jpg",
  "p50": 600,
  "p100": 1000,
  "inspired": "Creed Silver Mountain Water",
  "originalEn": "Creed Silver Mountain Water",
  "originalAr": "كريد سيلفر ماونتن ووتر",
  "displayEn": "SILVER STREAM",
  "displayAr": "سيلفر ستريم",
  "notes": {
   "top": "Bergamot, Blackcurrant, Galbanum, Orange",
   "heart": "Tea, Ozonic Accord",
   "base": "Musk, Sandalwood"
  }
 },
 {
  "id": "bali",
  "name": "BALI",
  "cat": "unisex",
  "best": true,
  "bestOrder": 29,
  "img": "1000087957.png",
  "p50": 750,
  "p100": 1350,
  "inspired": "Louis Vuitton Imagination",
  "originalEn": "Louis Vuitton Imagination",
  "originalAr": "لويس فيتون إيماجينيشن",
  "displayEn": "BALI",
  "displayAr": "بالي",
  "notes": {
   "top": "Sicilian Citron, Calabrian Bergamot, Sicilian Orange",
   "heart": "Tunisian Neroli, Nigerian Ginger, Ceylon Cinnamon",
   "base": "Chinese Black Tea, Ambrox, Guaiac Wood, Olibanum"
  }
 },
 {
  "id": "elixir-540",
  "name": "CRISTAL ROUGE",
  "cat": "unisex",
  "best": true,
  "bestOrder": 30,
  "img": "1000087951.png",
  "p50": 600,
  "p100": 900,
  "inspired": "Baccarat Rouge 540",
  "originalEn": "Baccarat Rouge 540",
  "originalAr": "باكارات روج 540",
  "displayEn": "CRISTAL ROUGE",
  "displayAr": "كريستال روج",
  "notes": {
   "top": "Jasmine, Saffron",
   "heart": "Ambergris Accord, Dry Woody Notes",
   "base": "Cedarwood, Ethyl Maltol"
  }
 },
 {
  "id": "castelo",
  "name": "CASTELO",
  "cat": "men",
  "best": true,
  "bestOrder": 31,
  "img": "1000087962.png",
  "p50": 600,
  "p100": 900,
  "inspired": "Accento",
  "originalEn": "Accento",
  "originalAr": "أتشينتو",
  "displayEn": "CASTELO",
  "displayAr": "كاستيلو",
  "notes": {
   "top": "Pineapple, Hyacinth",
   "heart": "Iris, Jasmine, Pink Pepper",
   "base": "Amber, Musk, Vanilla, Patchouli, Vetiver"
  }
 },
 {
  "id": "dynasty",
  "name": "WINTER STORM",
  "cat": "unisex",
  "best": true,
  "bestOrder": 32,
  "img": "1000087965.png",
  "p50": 725,
  "p100": 1300,
  "inspired": "Imperial Valley",
  "originalEn": "Imperial Valley",
  "originalAr": "إمبريال فالي",
  "displayEn": "WINTER STORM",
  "displayAr": "وينتر ستورم",
  "notes": {
   "top": "Sicilian Bergamot, Pink Pepper, Davana",
   "heart": "Agarwood (Oud), White Amber, Rosemary",
   "base": "Leather, Musk, Haitian Vetiver"
  }
 },
 {
  "id": "royal-opera",
  "name": "ROYAL OPERA",
  "cat": "unisex",
  "best": true,
  "bestOrder": 33,
  "img": "1000087794.png",
  "p50": 600,
  "p100": 900,
  "inspired": "Angels' Share Paradis",
  "originalEn": "Angels' Share Paradis",
  "originalAr": "أنجلز شير باراديس",
  "displayEn": "ROYAL OPERA",
  "displayAr": "رويال أوبرا",
  "notes": {
   "top": "Raspberry, Cognac",
   "heart": "Bulgarian Rose, Cinnamon",
   "base": "Tonka Bean, Oak, Praline, Sandalwood"
  }
 },
 {
  "id": "grand-elixir",
  "name": "GRAND ELIXIR",
  "cat": "unisex",
  "best": true,
  "bestOrder": 34,
  "img": "1000087813.png",
  "p50": 600,
  "p100": 900,
  "inspired": "Angels' Share",
  "originalEn": "Angels' Share",
  "originalAr": "أنجلز شير",
  "displayEn": "GRAND ELIXIR",
  "displayAr": "جراند إليكسير",
  "notes": {
   "top": "Cognac",
   "heart": "Oak, Cinnamon",
   "base": "Tonka Bean, Sandalwood, Vanilla, Praline"
  }
 },
 {
  "id": "elevation",
  "name": "ELEVATION",
  "cat": "unisex",
  "best": false,
  "bestOrder": 999,
  "img": "1000088488.jpg",
  "p50": 600,
  "p100": 1000,
  "inspired": "Blue Talisman",
  "originalEn": "Blue Talisman",
  "originalAr": "بلو تاليسمان",
  "displayEn": "ELEVATION",
  "displayAr": "إليفيشن",
  "notes": {
   "top": "Pear, Bergamot, Ginger, Mandarin",
   "heart": "Orange Blossom, Georgywood",
   "base": "Ambrofix, Akigalawood, Musk"
  }
 },
 {
  "id": "black-legacy",
  "name": "BLACK  LEGACY",
  "cat": "unisex",
  "best": false,
  "bestOrder": 999,
  "img": "1000088312.jpg",
  "p50": 600,
  "p100": 1150,
  "inspired": "Black Afgano",
  "originalEn": "Black Afgano",
  "originalAr": "بلاك أفغانو",
  "displayEn": "BLACK  LEGACY",
  "displayAr": "بلاك ليجاسي",
  "notes": {
   "top": "Cannabis Accord, Green Notes",
   "heart": "Resins, Woody Notes, Tobacco, Coffee",
   "base": "Agarwood (Oud), Incense"
  }
 },
 {
  "id": "vitality",
  "name": "VITALITY",
  "cat": "unisex",
  "best": false,
  "bestOrder": 999,
  "img": "1000088487.jpg",
  "p50": 600,
  "p100": 1000,
  "inspired": "Pacific Chill",
  "originalEn": "Pacific Chill",
  "originalAr": "باسيفيك تشيل",
  "displayEn": "VITALITY",
  "displayAr": "فايتاليتي",
  "notes": {
   "top": "Blackcurrant, Citron, Lemon, Orange, Mint, Coriander",
   "heart": "Apricot, Basil, May Rose, Carrot Seeds",
   "base": "Ambrette, Fig, Dat"
  }
 },
 {
  "id": "abaq-99",
  "name": "ABAQ 7",
  "cat": "unisex",
  "best": false,
  "bestOrder": 999,
  "img": "1000088528.jpg",
  "p50": 600,
  "p100": 1100,
  "inspired": "Kalemat",
  "originalEn": "Kalemat",
  "originalAr": "كلمات",
  "displayEn": "ABAQ 7",
  "displayAr": "عبق 7",
  "notes": {
   "top": "Saffron",
   "heart": "Cinnamon",
   "base": "Vanilla, Sandalwood"
  }
 },
 {
  "id": "dragon",
  "name": "DRAGON",
  "cat": "unisex",
  "best": false,
  "bestOrder": 999,
  "img": "1000088527.jpg",
  "p50": 550,
  "p100": 1050,
  "inspired": "Khamrah Dukhan",
  "originalEn": "Khamrah Dukhan",
  "originalAr": "خمرة دخان",
  "displayEn": "DRAGON",
  "displayAr": "دراجون",
  "notes": {
   "top": "Mandarin, Pimento, Smoked Spices",
   "heart": "Incense, Labdanum, Orange Blossom, Patchouli",
   "base": "Tobacco, Amber, Tonka Bean, Benzoin, Praline"
  }
 },
 {
  "id": "noir-cafe",
  "name": "NOIR CAFE",
  "cat": "unisex",
  "best": true,
  "bestOrder": 35,
  "img": "1000087687.png",
  "p50": 550,
  "p100": 1050,
  "inspired": "Khamrah Qahwa",
  "originalEn": "Khamrah Qahwa",
  "originalAr": "خمرة قهوة",
  "displayEn": "NOIR CAFE",
  "displayAr": "نوار كافيه",
  "notes": {
   "top": "Ginger, Cinnamon, Cardamom",
   "heart": "Praline, Candied Fruits, White Flowers",
   "base": "Coffee Arabica, Tonka"
  }
 },
 {
  "id": "hearth",
  "name": "HEARTH",
  "cat": "unisex",
  "best": true,
  "bestOrder": 36,
  "img": "1000087826.png",
  "p50": 550,
  "p100": 900,
  "inspired": "Khamrah",
  "originalEn": "Khamrah",
  "originalAr": "خمرة",
  "displayEn": "HEARTH",
  "displayAr": "هارث",
  "notes": {
   "top": "Bergamot, Cinnamon, Nutmeg",
   "heart": "Dates Accord, Lily of the Valley, Praline, Tuberose",
   "base": "Roasted Tonka, Benzoin, Myrrh, Akigalawood, Vanilla, Amber Wood"
  }
 }
];


const GOVERNORATES = ["Cairo","Giza","Alexandria","Qalyubia","Dakahlia","Sharqia","Gharbia","Monufia","Beheira","Kafr El Sheikh","Damietta","Port Said","Ismailia","Suez","Fayoum","Beni Suef","Minya","Assiut","Sohag","Qena","Luxor","Aswan","Red Sea","New Valley","Matrouh","North Sinai","South Sinai"];
const PAGE_SIZE = 8;

/* ---------- state ---------- */
let cart = load("abaq_cart", []);        // [{id,size,qty}]
let activeFilter = "all";
let searchQuery = "";
let sortMode = "featured";
let shopVisible = PAGE_SIZE;             // Show More counter (shop)
let selectedOffer = null;                // manual offer choice; null = auto best deal
const cardSize = {};                     // selected size per card

function load(key, fallback) {
  try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; }
  catch { return fallback; }
}
function save() {
  localStorage.setItem("abaq_cart", JSON.stringify(cart));
}
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const byId = id => PRODUCTS.find(p => p.id === id);
const imgUrl = (p, w = 700) => p.img.startsWith("assets/") ? p.img : CONFIG.cdnBase + p.img + "?width=" + w;
const priceOf = (p, size) => size === 100 ? p.p100 : p.p50;
const fmt = n => n.toLocaleString("en-US") + " " + CONFIG.currency;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg; t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.hidden = true, 2600);
}


/* Search normalization: case/diacritics-insensitive, Arabic hamza/taa-marbuta/
   alef-maqsura unified, Arabic-Indic digits converted to Western digits. */
function normalizeSearch(value) {
  return String(value ?? "")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[\u064b-\u0655\u0640]/g, "")
    .replace(/[إأآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي")
    .replace(/ؤ/g, "و").replace(/ئ/g, "ي").replace(/او/g, "ا")
    .replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d))
    .toLowerCase().trim();
}

/* ---------- product card ---------- */
function cardHTML(p) {
  const fromPrice = Math.min(p.p50, p.p100);
  const fromSize = p.p50 <= p.p100 ? 50 : 100;
  return `<article class="card" data-id="${p.id}">
    <div class="card-media" data-action="details" role="button" tabindex="0" aria-label="Quick view ${esc(p.name)}">
      <img src="${imgUrl(p)}" alt="${esc(p.name)} perfume" loading="lazy">
      <button type="button" class="quick-view-btn" data-action="details" aria-label="Quick view ${esc(p.name)}">Quick View</button>
    </div>
    <div class="card-body">
      <h3 class="card-name" data-action="details">${esc(p.name)}</h3>
      ${p.inspired ? `<p class="card-inspired">Inspired by ${esc(p.inspired)}</p>` : ""}
      <p class="price">From LE ${fromPrice.toLocaleString("en-US")}.00 EGP</p>
      <button class="add-btn" data-action="add" data-size="${fromSize}">Add to Cart</button>
    </div>
  </article>`;
}

function renderBest() {
  const best = PRODUCTS.filter(p => p.best).sort((a, b) => a.bestOrder - b.bestOrder);
  $("#bestGrid").innerHTML = best.map(cardHTML).join("");
}

function visibleProducts() {
  let list = [...PRODUCTS];
  if (activeFilter === "best") list = list.filter(p => p.best);
  else if (["men", "women", "unisex"].includes(activeFilter)) list = list.filter(p => p.cat === activeFilter);
  if (searchQuery) {
    const tokens = normalizeSearch(searchQuery).split(/\s+/).filter(Boolean);
    list = list.filter(p => {
      const haystack = normalizeSearch(
        [p.originalEn, p.originalAr, p.displayEn, p.displayAr].join(" "));
      return tokens.every(t => haystack.includes(t));
    });
  }
  if (sortMode === "price-asc") list.sort((a, b) => a.p50 - b.p50);
  else if (sortMode === "price-desc") list.sort((a, b) => b.p50 - a.p50);
  else if (sortMode === "name") list.sort((a, b) => a.name.localeCompare(b.name));
  else list.sort((a, b) => (b.best - a.best) || (a.bestOrder - b.bestOrder));
  return list;
}

function renderShop() {
  const list = visibleProducts();
  $("#shopGrid").innerHTML = list.slice(0, shopVisible).map(cardHTML).join("");
  $("#shopEmpty").hidden = list.length > 0;
  $("#showMoreShop").hidden = shopVisible >= list.length;
  $("#shopCount").textContent = `Showing ${Math.min(shopVisible, list.length)} of ${list.length} perfumes`;
  $$("#filterChips .chip").forEach(c => c.classList.toggle("active", c.dataset.filter === activeFilter));
}

function setFilter(f, scroll = false) {
  activeFilter = f;
  shopVisible = PAGE_SIZE;
  renderShop();
  if (scroll) $("#shop").scrollIntoView({ behavior: "smooth" });
}

/* ---------- cart ---------- */
function addToCart(id, size, qty = 1) {
  const line = cart.find(i => i.id === id && i.size === size);
  if (line) line.qty += qty; else cart.push({ id, size, qty });
  save(); updateBadges(); renderCart();
  toast(`Added ${byId(id).name} (${size}ml) to cart 🛍️`);
}
/* ---------- offers ----------
   1) Buy 2, Get 1 Free: every 3 items, the cheapest item(s) are free
      (free count = floor(items/3), discount = sum of the cheapest prices).
   2) Buy 2, Get 20% Off: 20% off the cart subtotal with 2+ items.
   Default is automatically the better deal; the customer can switch. */
const OFFER_LABELS = { b2g1: "Buy 2, Get 1 Free", off20: "Buy 2, Get 20% Off" };
function computeOffers(unitPrices) {
  const count = unitPrices.length;
  const subtotal = unitPrices.reduce((a, b) => a + b, 0);
  const freeCount = Math.floor(count / 3);
  const cheapest = [...unitPrices].sort((a, b) => a - b).slice(0, freeCount);
  const b2g1 = { eligible: count >= 3, discount: cheapest.reduce((a, b) => a + b, 0), freeCount };
  const off20 = { eligible: count >= 2, discount: Math.round(subtotal * 0.20) };
  let best = null;
  if (b2g1.eligible && (!off20.eligible || b2g1.discount >= off20.discount)) best = "b2g1";
  else if (off20.eligible) best = "off20";
  return { count, subtotal, b2g1, off20, best };
}
function cartTotals() {
  const unitPrices = cart.flatMap(i => Array(i.qty).fill(priceOf(byId(i.id), i.size)));
  const offers = computeOffers(unitPrices);
  const chosen = (selectedOffer && offers[selectedOffer].eligible) ? selectedOffer : offers.best;
  const discount = chosen ? offers[chosen].discount : 0;
  return { subtotal: offers.subtotal, discount, total: offers.subtotal - discount,
           count: offers.count, offers, chosenOffer: chosen };
}
function renderOffers({ offers, chosenOffer }) {
  const setup = (key, optId, hintId, saveId, need, okHint) => {
    const o = offers[key], input = $(`input[name="offer"][value="${key}"]`);
    input.disabled = !o.eligible;
    input.checked = chosenOffer === key;
    $(optId).classList.toggle("selected", chosenOffer === key);
    $(optId).classList.toggle("disabled", !o.eligible);
    $(saveId).textContent = o.eligible ? "−" + fmt(o.discount) : "";
    const missing = need - offers.count;
    $(hintId).textContent = o.eligible ? okHint
      : `Add ${missing} more item${missing > 1 ? "s" : ""} to unlock`;
  };
  setup("b2g1", "#offerOptB2g1", "#offerB2g1Hint", "#offerB2g1Save", 3,
        offers.b2g1.freeCount > 1 ? `${offers.b2g1.freeCount} cheapest items free` : "Cheapest item free");
  setup("off20", "#offerOptOff20", "#offerOff20Hint", "#offerOff20Save", 2, "20% off your cart");
}
function updateBadges() {
  const { count } = cartTotals();
  const cc = $("#cartCount"); cc.textContent = count; cc.hidden = count === 0;
}
function renderCart() {
  const box = $("#cartItems");
  const totals = cartTotals();
  const { subtotal, discount, total, count, chosenOffer } = totals;
  $("#drawerCount").textContent = count ? `(${count})` : "";
  if (!cart.length) {
    box.innerHTML = `<div class="cart-empty"><p style="font-size:2.4rem">🧴</p>
      <p>Your cart is empty</p><p>Pick your scent</p></div>`;
  } else {
    box.innerHTML = cart.map((i, idx) => {
      const p = byId(i.id);
      return `<div class="cart-item">
        <img src="${imgUrl(p, 200)}" alt="${esc(p.name)}">
        <div class="cart-item-info">
          <strong>${esc(p.name)}</strong>
          <small>${i.size}ml · ${fmt(priceOf(p, i.size))}</small>
          <div class="qty">
            <button data-cart="dec" data-idx="${idx}" aria-label="Decrease">−</button>
            <span>${i.qty}</span>
            <button data-cart="inc" data-idx="${idx}" aria-label="Increase">+</button>
          </div>
        </div>
        <div class="cart-item-side">
          <button class="remove-btn" data-cart="remove" data-idx="${idx}">Remove</button>
          <strong>${fmt(priceOf(p, i.size) * i.qty)}</strong>
        </div>
      </div>`;
    }).join("");
  }
  renderOffers(totals);
  $("#cartSubtotal").textContent = fmt(subtotal);
  $("#discountRow").hidden = !(discount > 0);
  if (discount > 0) {
    $("#discountLabel").textContent = "Discount — " + OFFER_LABELS[chosenOffer];
    $("#discountAmount").textContent = "−" + fmt(discount);
  }
  $("#cartTotal").textContent = fmt(total);
  $("#checkoutBtn").disabled = !cart.length;
  $("#checkoutBtn").style.opacity = cart.length ? 1 : .5;
}
function openCart() {
  renderCart();
  $("#cartDrawer").classList.add("open");
  $("#cartDrawer").setAttribute("aria-hidden", "false");
  $("#overlay").hidden = false;
}
function closeCart() {
  $("#cartDrawer").classList.remove("open");
  $("#cartDrawer").setAttribute("aria-hidden", "true");
  $("#overlay").hidden = true;
}

/* ---------- product modal ---------- */
let modalSize = 50, modalQty = 1, modalId = null;
function openProduct(id) {
  const p = byId(id); if (!p) return;
  modalId = id; modalSize = cardSize[id] || 50; modalQty = 1;
  const n = p.notes || {};
  const noteRow = (label, val) => val ? `<div class="note"><strong>${label}</strong><span>${esc(val)}</span></div>` : "";
  $("#productModalBody").innerHTML = `<div class="pm">
    <div class="pm-media"><img src="${imgUrl(p, 900)}" alt="${esc(p.name)} perfume"></div>
    <div class="pm-body">
      ${p.best ? '<span class="pm-badge">★ Best Seller</span>' : ""}
      <h2 class="pm-name">${esc(p.name)}</h2>
      ${p.inspired ? `<p class="pm-inspired">Inspired by <strong>${esc(p.inspired)}</strong></p>` : ""}
      ${(n.top || n.heart || n.base) ? `<div class="notes">
        ${noteRow("Top Notes", n.top)}${noteRow("Heart Notes", n.heart)}${noteRow("Base Notes", n.base)}
      </div>` : (p.notesList ? `<div class="notes">
        ${p.notesList.map(([label, val]) => noteRow(label, val)).join("")}
      </div>` : "")}
      <div class="size-toggle" id="modalSizes">
        <button data-msize="50" class="${modalSize === 50 ? "active" : ""}">50ml — ${fmt(p.p50)}</button>
        <button data-msize="100" class="${modalSize === 100 ? "active" : ""}">100ml — ${fmt(p.p100)}</button>
      </div>
      <p class="pm-price" id="modalPrice">${fmt(priceOf(p, modalSize))}</p>
      <div class="pm-actions">
        <div class="qty">
          <button id="mqDec" aria-label="Decrease quantity">−</button><span id="mqVal">1</span>
          <button id="mqInc" aria-label="Increase quantity">+</button>
        </div>
        <button class="add-btn" id="modalAdd">Add to Cart</button>
      </div>
    </div>
  </div>`;
  $("#productModal").hidden = false;
  $$("#modalSizes button").forEach(b => b.onclick = () => {
    modalSize = +b.dataset.msize;
    $$("#modalSizes button").forEach(x => x.classList.toggle("active", x === b));
    $("#modalPrice").textContent = fmt(priceOf(p, modalSize));
  });
  $("#mqInc").onclick = () => $("#mqVal").textContent = ++modalQty;
  $("#mqDec").onclick = () => { if (modalQty > 1) $("#mqVal").textContent = --modalQty; };
  $("#modalAdd").onclick = () => { addToCart(modalId, modalSize, modalQty); $("#productModal").hidden = true; openCart(); };
}

/* ---------- checkout ---------- */
function openCheckout() {
  if (!cart.length) return;
  closeCart();
  const { subtotal, discount, total, chosenOffer } = cartTotals();
  $("#checkoutSummary").innerHTML =
    cart.map(i => { const p = byId(i.id);
      return `<div class="row"><span>${esc(p.name)} — ${i.size}ml × ${i.qty}</span><strong>${fmt(priceOf(p, i.size) * i.qty)}</strong></div>`;
    }).join("") +
    `<div class="row"><span>Subtotal</span><strong>${fmt(subtotal)}</strong></div>` +
    (discount > 0 ? `<div class="row discount"><span>Discount — ${OFFER_LABELS[chosenOffer]}</span><strong>−${fmt(discount)}</strong></div>` : "") +
    `<div class="row total"><span>Total</span><strong>${fmt(total)}</strong></div>`;
  $("#checkoutNote").textContent = CONFIG.whatsappNumber
    ? "Your order will be sent via WhatsApp to confirm."
    : "Your email app will open to send the order to the store.";
  $("#checkoutForm").hidden = false;
  $("#orderSuccess").hidden = true;
  $("#checkoutError").hidden = true;
  $("#checkoutModal").hidden = false;
}

let lastOrderText = "";
function placeOrder(e) {
  e.preventDefault();
  const f = new FormData(e.target);
  const name = (f.get("name") || "").trim();
  const phone = (f.get("phone") || "").replace(/[^\d+]/g, "");
  const gov = f.get("governorate"), address = (f.get("address") || "").trim();
  const notes = (f.get("notes") || "").trim();
  const err = $("#checkoutError");
  const fail = m => { err.textContent = m; err.hidden = false; };
  if (name.length < 3) return fail("Please enter your full name.");
  if (!/^(\+?20)?0?1[0125]\d{8}$/.test(phone)) return fail("Please enter a valid Egyptian phone number (11 digits starting with 01).");
  if (!gov) return fail("Please select your governorate.");
  if (address.length < 8) return fail("Please enter your full address.");
  err.hidden = true;

  const orderNo = "ABAQ-" + new Date().toISOString().slice(0, 10).replace(/-/g, "") +
                  "-" + Math.floor(1000 + Math.random() * 9000);
  const { subtotal, discount, total, chosenOffer } = cartTotals();
  const lines = cart.map((i, n) => { const p = byId(i.id);
    return `${n + 1}. ${p.name} — ${i.size}ml × ${i.qty} = ${priceOf(p, i.size) * i.qty} ${CONFIG.currency}`;
  });
  lastOrderText =
`New order — ABAQ Fragrances
Order No: ${orderNo}
------------------------------
${lines.join("\n")}
------------------------------
Subtotal: ${subtotal} ${CONFIG.currency}${discount > 0 ? `
Offer: ${OFFER_LABELS[chosenOffer]}
Discount: -${discount} ${CONFIG.currency}` : ""}
Total: ${total} ${CONFIG.currency}
------------------------------
Name: ${name}
Phone: ${phone}
Governorate: ${gov}
Address: ${address}${notes ? `\nNotes: ${notes}` : ""}`;

  if (CONFIG.whatsappNumber) {
    window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(lastOrderText)}`, "_blank");
  } else {
    location.href = `mailto:${CONFIG.storeEmail}?subject=${encodeURIComponent("New order " + orderNo + " — ABAQ Fragrances")}&body=${encodeURIComponent(lastOrderText)}`;
  }

  $("#checkoutForm").hidden = true;
  $("#orderSuccess").hidden = false;
  $("#successText").innerHTML = `Order No: <strong>${orderNo}</strong><br>` +
    (discount > 0 ? `Offer applied: <strong>${OFFER_LABELS[chosenOffer]}</strong> (−${fmt(discount)})<br>Total: <strong>${fmt(total)}</strong><br>` : "") +
    (CONFIG.whatsappNumber
      ? "WhatsApp opened with your order — press send there to confirm."
      : "Your email app opened with the order — press send there to confirm. You can also copy the details below.");
  $("#orderText").textContent = lastOrderText;
  cart = []; selectedOffer = null; save(); updateBadges(); renderCart();
  e.target.reset();
}

/* ---------- events ---------- */
document.addEventListener("click", e => {
  const card = e.target.closest(".card");
  const actionEl = e.target.closest("[data-action]");
  if (card && actionEl) {
    const id = card.dataset.id, action = actionEl.dataset.action;
    if (action === "size") { cardSize[id] = +actionEl.dataset.size; renderBest(); renderShop(); }
    else if (action === "add") { addToCart(id, +actionEl.dataset.size || 50); openCart(); }
    else if (action === "details") openProduct(id);
    return;
  }
  const cartBtn = e.target.closest("[data-cart]");
  if (cartBtn) {
    const idx = +cartBtn.dataset.idx, act = cartBtn.dataset.cart;
    if (act === "inc") cart[idx].qty++;
    else if (act === "dec") { cart[idx].qty--; if (cart[idx].qty < 1) cart.splice(idx, 1); }
    else if (act === "remove") cart.splice(idx, 1);
    save(); updateBadges(); renderCart();
    return;
  }
  if (e.target.closest("[data-close]")) {
    $("#productModal").hidden = true;
    $("#checkoutModal").hidden = true;
  }
});
$$(".modal").forEach(m => m.addEventListener("click", e => { if (e.target === m) m.hidden = true; }));
document.addEventListener("keydown", e => {
  if (e.key === "Escape") { $("#productModal").hidden = true; $("#checkoutModal").hidden = true; closeCart(); }
  if ((e.key === "Enter" || e.key === " ") && e.target.matches?.(".card-media[data-action='details']")) {
    e.preventDefault(); openProduct(e.target.closest(".card").dataset.id);
  }
});

$$('input[name="offer"]').forEach(r => r.addEventListener("change", () => { selectedOffer = r.value; renderCart(); }));
$("#navCart").onclick = openCart;
$("#closeCart").onclick = closeCart;
$("#continueBtn").onclick = closeCart;
$("#overlay").onclick = closeCart;
$("#checkoutBtn").onclick = openCheckout;
$("#checkoutForm").addEventListener("submit", placeOrder);
$("#copyOrderBtn").onclick = async () => {
  try { await navigator.clipboard.writeText(lastOrderText); toast("Order details copied ✓"); }
  catch { toast("Copy the details manually from the box above"); }
};
$("#navSearch").onclick = () => { $("#shop").scrollIntoView({ behavior: "smooth" }); setTimeout(() => $("#searchInput").focus(), 500); };
$$("#filterChips .chip").forEach(c => c.onclick = () => setFilter(c.dataset.filter));
$$(".collection-card").forEach(c => c.onclick = () => setFilter(c.dataset.collection, true));
$("#searchInput").addEventListener("input", e => { searchQuery = e.target.value; shopVisible = PAGE_SIZE; renderShop(); });
$("#sortSelect").addEventListener("change", e => { sortMode = e.target.value; shopVisible = PAGE_SIZE; renderShop(); });
$("#showMoreShop").onclick = () => { shopVisible = Infinity; renderShop(); };
const bestTrack = $("#bestGrid");
$("#bestPrev").onclick = () => bestTrack.scrollBy({ left: -bestTrack.clientWidth * 0.85, behavior: "smooth" });
$("#bestNext").onclick = () => bestTrack.scrollBy({ left: bestTrack.clientWidth * 0.85, behavior: "smooth" });

/* ---------- init ---------- */
$("#govSelect").innerHTML = '<option value="">Select governorate…</option>' +
  GOVERNORATES.map(g => `<option>${g}</option>`).join("");
$("#year").textContent = new Date().getFullYear();
cart = cart.filter(i => byId(i.id));
renderBest(); renderShop(); renderCart(); updateBadges();
