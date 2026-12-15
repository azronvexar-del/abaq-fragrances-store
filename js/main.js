/* ============================================================
   ABAQ Fragrances — متجر بيع احترافي
   الإعدادات والبيانات في أعلى الملف لتسهيل التعديل (handover)
   ============================================================ */
const CONFIG = {
  storeName: "ABAQ Fragrances",
  storeEmail: "m9doctor24@gmail.com",   // بريد استقبال الطلبات
  whatsappNumber: "",                    // مثال: "2010xxxxxxxx" — لو اتملى، الطلب يروح واتساب بدل الإيميل
  currency: "ج.م",
  shippingLabel: "الشحن القياسي داخل مصر",
  shippingCost: 0,                       // شحن قياسي مجاني داخل مصر
  paymentMethod: "الدفع عند الاستلام",
  cdnBase: "https://cdn.shopify.com/s/files/1/1038/2272/1156/files/",
  originalStore: "https://abaqfragrances.myshopify.com"
};

/* بيانات المنتجات (90 منتجًا) — الاسم، الكولكشن، الأكثر مبيعًا،
   اسم ملف الصورة على CDN، سعرا 50/100 مل، العطر الملهم والنوتات */
const PRODUCTS = [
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
  "notes": {
   "top": "Mango, Lemon, Ginger, Pink Berries",
   "heart": "Blue Coumarin, Jasmine, Dry Woods",
   "base": "Oud, Nagarmotha, Musk, Amber"
  },
  "tags": [
   "god of fire جود أوف فاير"
  ]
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
  "notes": {
   "top": "Apple, Cinnamon, Lavender, Rosewood",
   "heart": "Cedarwood, Lily of the Valley, Bulgarian Rose",
   "base": "Amber, Laotian Oud, Musk, Sandalwood, Vanilla"
  },
  "tags": [
   "Alexanderia 2 ألكسندريا ٢"
  ]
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
  "notes": {
   "top": "Coconut Powder, Heliotrope",
   "heart": "Madagascar Vanilla",
   "base": "Palo Santo, White Musk"
  },
  "tags": [
   "vanilla boder فانيليا باودر"
  ]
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
  "notes": {
   "top": "Bergamot – Grapefruit – Citruses",
   "heart": "Rose – Jasmine – Iris",
   "base": "Musk – Cedarwood – Sandalwood – Amber"
  },
  "tags": [
   "steller times"
  ]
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
  "notes": {
   "top": "Caramel",
   "heart": "Honey, Coumarin",
   "base": "Vanilla, White Musk"
  },
  "tags": [
   "bianco latte بيانكو لاتيه"
  ]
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
  "notes": {
   "top": "Bergamot, Lemon",
   "heart": "Seaweed, Calone, Hedione",
   "base": "Musk, Ambroxan, Cedarwood"
  },
  "tags": [
   "Megamare",
   "ميجامير"
  ]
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
  "notes": {
   "top": "Mango, Pineapple, Coconut, Tropical Notes, Bergamot, White Rum",
   "heart": "Coconut Milk, Marine Notes, White Flowers",
   "base": "Vetiver, Musk, Sandalwood, Indian Amber"
  },
  "tags": [
   "Summer Hammer",
   "صمر همر"
  ]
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
  "notes": {
   "top": "Passion Fruit, Fruity Notes, Saffron, Turkish Rose",
   "heart": "Oud, Benzoin, Indonesian Patchouli",
   "base": "Leather, Akigalawood, Amber, Vanilla, Labdanum"
  },
  "tags": [
   "Oud Maracujá",
   "عود ماركوجا"
  ]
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
  "notes": {
   "top": "Peach, Apple Blossom",
   "heart": "Pineapple Blossom",
   "base": "Wild Rose, Musk, Patchouli"
  },
  "tags": [
   "مضاوي madwi"
  ]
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
  "notes": {
   "top": "Strawberry, Raspberry, Blackberry",
   "heart": "Jasmine, Violet",
   "base": "Musk, Vanilla, Amber"
  },
  "tags": [
   "Burberry Her",
   "بربري هير"
  ]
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
  "notes": {
   "top": "Bergamot, Pineapple, Grapefruit",
   "heart": "Jasmine, Patchouli, Cedarwood",
   "base": "Clearwood, Oakmoss, Dry Timberwood"
  },
  "tags": [
   "Hacivat Nishane",
   "هاسيفات نيشان"
  ]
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
  "notes": {
   "top": "Bergamot, Juniper, Yuzu, Ginger",
   "heart": "Iris, Cucumber, Sage, Sea Salt Accord",
   "base": "Akigalawood, Tonka Bean, Vanilla, Musk, Ambrofix"
  },
  "tags": [
   "Khamrah Waha",
   "خمرة واحة"
  ]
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
  "notes": {
   "top": "Grapefruit, Bergamot",
   "heart": "Ginger, Orange",
   "base": "Not separately specified by the original house"
  },
  "tags": [
   "ABAQ Fragrances",
   "Bergamot",
   "Citrus Fragrance",
   "Citrus Harmony",
   "Fresh Perfume",
   "Ginger",
   "Grapefruit",
   "Louis Vuitton",
   "Luxury Perfume",
   "LV Inspired",
   "Orange",
   "Summer Fragrance",
   "Symphony",
   "Unisex Perfume",
   "عطر سيمفوني",
   "عطر لويس فيتون",
   "عطور البرتقال",
   "عطور البرغموت",
   "عطور الجريب فروت",
   "عطور الحمضيات",
   "عطور الزنجبيل",
   "عطور صيفية",
   "عطور عبق",
   "عطور فاخرة",
   "عطور للجنسين",
   "عطور منعشة"
  ]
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
  "notes": {
   "top": "Jasmine Sambac",
   "heart": "Cashmeran Wood",
   "base": "White Amber"
  },
  "tags": [
   "Alien Mugler",
   "ألين موغلر"
  ]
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
  "notes": {
   "top": "Green Mandarin, Water Jasmine, Ginger Flower",
   "heart": "Vanilla, Salt",
   "base": "Ambergris, Cashmere Wood, Sandalwood"
  },
  "tags": [
   "Olympéa",
   "أوليمبيا"
  ]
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
  "notes": {
   "top": "Pear, Tangerine, Bergamot",
   "heart": "Neroli, Orange Blossom, Jasmine Sambac",
   "base": "Bourbon Vanilla, Amber, White Musk, Benzoin"
  },
  "tags": [
   "Prada Paradoxe",
   "برادا بارادوكس"
  ]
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
  "notes": {
   "top": "Strawberry, Nectarine, Italian Lemon, Freesia, Apple",
   "heart": "Marshmallow, Coconut, Orange Blossom",
   "base": "Whipped Vanilla, Pink Musk, Raspberry Sugar, Ambrox"
  },
  "tags": [
   "ABAQ Fragrances",
   "Coconut",
   "Fruity Perfume",
   "Gourmand Perfume",
   "Kayali",
   "Marshmallow Fragrance",
   "Pink Cloud",
   "Pink Musk",
   "Raspberry Sugar",
   "Strawberry Fragrance",
   "Sweet Perfume",
   "Vanilla Fragrance",
   "Women's Perfume",
   "Yum Boujee Marshmallow 81",
   "عطر كايالي",
   "عطر يم بوجي مارشميلو",
   "عطور الفانيليا",
   "عطور الفراولة",
   "عطور المارشميلو",
   "عطور جوز الهند",
   "عطور حلوة",
   "عطور سكرية",
   "عطور عبق",
   "عطور فاكهية",
   "عطور نسائية"
  ]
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
  "notes": {
   "top": "Italian Lemon",
   "heart": "Turkish Rose",
   "base": "Vanilla, Cedarwood, White Musk"
  },
  "tags": [
   "ABAQ Fragrances",
   "Cedarwood",
   "Floral Fragrance",
   "Gourmand Fragrance",
   "Italian Lemon",
   "Mancera",
   "Mancera Inspired",
   "Niche Fragrance",
   "Romantic Perfume",
   "Rose Fragrance",
   "Roses Vanille",
   "Sugar Rose",
   "Sweet Perfume",
   "Turkish Rose",
   "Vanilla Fragrance",
   "White Musk",
   "Women's Perfume",
   "عطر روزز فانيلا",
   "عطر مانسيرا",
   "عطور الفانيليا",
   "عطور المسك الأبيض",
   "عطور الورد",
   "عطور الورد التركي",
   "عطور حلوة",
   "عطور رومانسية",
   "عطور زهرية",
   "عطور سكرية",
   "عطور عبق",
   "عطور نسائية",
   "عطور نيش"
  ]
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
  "notes": {
   "top": "Bourbon Vanilla",
   "heart": "Jasmine",
   "base": "Benzoin"
  },
  "tags": [
   "ABAQ Fragrances",
   "Amber Floral",
   "Benzoin",
   "Bourbon Vanilla",
   "Donna Born in Roma Intense",
   "Evening Perfume",
   "Jasmine",
   "Luxury Perfume",
   "Roman Diva",
   "Sweet Perfume",
   "Valentino",
   "Valentino Inspired",
   "Vanilla Fragrance",
   "Warm Fragrance",
   "Women's Perfume",
   "عطر دونا بورن إن روما إنتنس",
   "عطر فالنتينو",
   "عطور العنبر",
   "عطور الفانيليا",
   "عطور الياسمين",
   "عطور حلوة",
   "عطور دافئة",
   "عطور زهرية",
   "عطور عبق",
   "عطور فاخرة",
   "عطور مسائية",
   "عطور نسائية"
  ]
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
  "notes": {
   "top": "Whipped Vanilla",
   "heart": "Creamy Vanilla Accord",
   "base": "Soft Cashmere"
  },
  "tags": [
   "ABAQ Fragrances",
   "Bare Vanilla",
   "Everyday Perfume",
   "Gourmand Fragrance",
   "Soft Cashmere",
   "Sweet Perfume",
   "Vanilla Fragrance",
   "Vanilla Touch",
   "Victoria's Secret",
   "Warm Fragrance",
   "Whipped Vanilla",
   "Women's Perfume",
   "عطر بير فانيلا",
   "عطر فيكتوريا سيكريت",
   "عطور أنثوية",
   "عطور الفانيليا",
   "عطور الكشمير",
   "عطور دافئة",
   "عطور سكرية",
   "عطور عبق",
   "عطور ناعمة",
   "عطور نسائية",
   "عطور يومية"
  ]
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
  "notes": {
   "top": "Lychee, Rhubarb, Bergamot",
   "heart": "Damascena Rose, Nutmeg",
   "base": "Cashmeran, Musk, Vetiver"
  },
  "tags": [
   "ABAQ Fragrances",
   "Bergamot",
   "Cashmeran",
   "Damascena Rose",
   "Delina",
   "Delina Inspired",
   "Floral Fragrance",
   "Fruity Perfume",
   "Luxury Perfume",
   "Lychee",
   "Musk",
   "Niche Fragrance",
   "Nutmeg",
   "Parfums de Marly",
   "Rhubarb",
   "Romantic Perfume",
   "Rose Duchess",
   "Vetiver",
   "Women's Perfume",
   "عطر بارفان دي مارلي",
   "عطر ديلينا",
   "عطور أنثوية",
   "عطور الليتشي",
   "عطور المسك",
   "عطور الورد",
   "عطور رومانسية",
   "عطور زهرية",
   "عطور عبق",
   "عطور فاخرة",
   "عطور فاكهية",
   "عطور نسائية",
   "عطور نيش"
  ]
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
  "notes": {
   "top": "Lavender",
   "heart": "Orange Blossom",
   "base": "Bourbon Vanilla, Musk"
  },
  "tags": [
   "ABAQ Fragrances",
   "Bourbon Vanilla",
   "Elegant Perfume",
   "Floral Fragrance",
   "Free Soul",
   "Lavender",
   "Libre",
   "Luxury Perfume",
   "Musk",
   "Orange Blossom",
   "Women's Perfume",
   "YSL Inspired",
   "Yves Saint Laurent",
   "عطر إيف سان لوران",
   "عطر ليبر",
   "عطور أنثوية",
   "عطور الفانيليا",
   "عطور اللافندر",
   "عطور المسك",
   "عطور زهر البرتقال",
   "عطور زهرية",
   "عطور عبق",
   "عطور فاخرة",
   "عطور نسائية"
  ]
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
  "notes": {
   "top": "Almond",
   "heart": "Jasmine Sambac, Tuberose",
   "base": "Tonka Bean, Cocoa"
  },
  "tags": [
   "ABAQ Fragrances",
   "Almond Fragrance",
   "Amber Floral",
   "Carolina Herrera",
   "Cocoa Fragrance",
   "Evening Perfume",
   "Good Girl",
   "Good Girl Inspired",
   "Jasmine",
   "Luxury Perfume",
   "Sweet Perfume",
   "Tonka Bean",
   "Tuberose",
   "Velvet Heels",
   "Women's Perfume",
   "عطر جود جيرل",
   "عطر كارولينا هيريرا",
   "عطور أنثوية",
   "عطور التونكا",
   "عطور الكاكاو",
   "عطور اللوز",
   "عطور الياسمين",
   "عطور حلوة",
   "عطور زهرية",
   "عطور عبق",
   "عطور فاخرة",
   "عطور مسائية",
   "عطور مسك الروم",
   "عطور نسائية"
  ]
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
  "notes": {
   "top": "Pear, Pink Pepper, Orange Blossom",
   "heart": "Coffee, Jasmine, Bitter Almond, Licorice",
   "base": "Vanilla, Patchouli, Cedarwood, Cashmere Wood"
  },
  "tags": [
   "ABAQ Fragrances",
   "Black Opium",
   "Coffee Fragrance",
   "Evening Perfume",
   "Gourmand Perfume",
   "Jasmine",
   "Luxury Perfume",
   "Midnight Addiction",
   "Pear",
   "Pink Pepper",
   "Sweet Perfume",
   "Vanilla Fragrance",
   "Warm Spicy",
   "Women's Perfume",
   "YSL Inspired",
   "Yves Saint Laurent",
   "عطر إيف سان لوران",
   "عطر بلاك أوبيوم",
   "عطور الفانيليا",
   "عطور القهوة",
   "عطور الياسمين",
   "عطور حلوة",
   "عطور دافئة",
   "عطور شتوية",
   "عطور عبق",
   "عطور فاخرة",
   "عطور مسائية",
   "عطور نسائية"
  ]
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
  "notes": {
   "top": "Tobacco Leaf, Spicy Notes",
   "heart": "Vanilla, Cacao, Tonka Bean, Tobacco Blossom",
   "base": "Dried Fruits, Woody Notes"
  },
  "tags": [
   "ABAQ Fragrances",
   "Cacao",
   "Dried Fruits",
   "Evening Fragrance",
   "Gourmand Fragrance",
   "Luxury Fragrance",
   "Oriental Perfume",
   "Sweet Fragrance",
   "Tobacco",
   "Tobacco Blossom",
   "Tobacco Royale",
   "Tobacco Vanille",
   "Tom Ford",
   "Tonka Bean",
   "Unisex Perfume",
   "Vanilla",
   "Warm Spicy",
   "Winter Perfume",
   "Woody Notes",
   "توباكو فانيليا",
   "عطر توم فورد",
   "عطور التبغ",
   "عطور الفانيليا",
   "عطور الكاكاو",
   "عطور دافئة",
   "عطور سكرية",
   "عطور شتوية",
   "عطور شرقية",
   "عطور عبق",
   "عطور فاخرة",
   "عطور للجنسين"
  ]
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
  "notes": {
   "top": "Bergamot, Lemon, Lavender",
   "heart": "Honey, Cinnamon, Jasmine Sambac, Cashmeran",
   "base": "Tobacco, Vanilla, Tonka Bean"
  },
  "tags": [
   "Aromatic",
   "Autumn",
   "Bergamot",
   "Cashmeran",
   "Cinnamon",
   "Evening",
   "Extrait de Parfum",
   "Honey",
   "Jasmine",
   "Lavender",
   "Lemon",
   "Luxury",
   "Men",
   "Naxos",
   "Niche",
   "Sweet",
   "Tobacco",
   "Tonka Bean",
   "Unisex",
   "Vanilla",
   "Warm Spicy",
   "Winter",
   "Women",
   "Xerjoff",
   "أروماتيك",
   "برغموت",
   "تبغ",
   "توابل دافئة",
   "حبوب التونكا",
   "حريمي",
   "حلو",
   "خريفي",
   "رجالي",
   "زيرجوف",
   "سيرجوف",
   "شتوي",
   "عسل",
   "عطور فاخرة",
   "عطور نيش",
   "فانيليا",
   "قرفة",
   "كاشميران",
   "لافندر",
   "للجنسين",
   "ليمون",
   "مسائي",
   "ناكسوس",
   "ياسمين"
  ]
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
  "notes": {
   "top": "Cardamom",
   "heart": "Leather, Jasmine Sambac",
   "base": "Amber, Patchouli, Moss"
  },
  "tags": [
   "Amber",
   "Autumn",
   "Black Leather",
   "Cardamom",
   "Evening",
   "Extrait de Parfum",
   "Jasmine Sambac",
   "Leather",
   "Luxury",
   "Moss",
   "Ombre Leather",
   "Patchouli",
   "Spicy",
   "Tom Ford",
   "Unisex",
   "Winter",
   "Woody",
   "أومبري ليذر",
   "باتشولي",
   "توم فورد",
   "جلد أسود",
   "جلدي",
   "حبهان",
   "حريمي",
   "خريفي",
   "خشبي",
   "رجالي",
   "شتوي",
   "طحلب",
   "عطور فاخرة",
   "عنبر",
   "عنبري",
   "للجنسين",
   "متبل",
   "مسائي",
   "هيل",
   "ياسمين"
  ]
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
  "notes": {
   "top": "Exotic Floral Notes, Spices, Saffron",
   "heart": "Carnation, Lily of the Valley",
   "base": "Amber, Vanilla, Musk, Tonka Beans, Strawberry"
  },
  "tags": [
   "ABAQ Fragrances",
   "Amber Fragrance",
   "Carnation",
   "Floral Amber",
   "Floral Perfume",
   "Lily of the Valley",
   "Luxury Perfume",
   "Musk Fragrance",
   "Niche Fragrance",
   "Rosendo Mateu Inspired",
   "Rosendo Mateu No 5",
   "Saffron",
   "Sensual Musk",
   "Tonka Beans",
   "Unisex Perfume",
   "Vanilla Fragrance",
   "عطر روزيندو ماتيو 5، عطور للجنسين، عطور عنبرية، عطور الفانيليا، عطور زهرية، عطور المسك، عطور الزعفران، عطور التونكا، عطور القرنفل، عطور زنبق الوادي، عطور شرقية، عطور نيش، عطور فاخرة، عطور ABAQ"
  ]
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
  "notes": {},
  "tags": [
   "40 Knots",
   "ABAQ Fragrances",
   "Aquatic Perfume",
   "Cedarwood",
   "Fresh Perfume",
   "Green Notes",
   "Luxury Perfume",
   "Marine Fragrance",
   "Niche Fragrance",
   "Sea Salt",
   "Unisex Perfume",
   "Woody Fragrance",
   "Xerjoff Inspired",
   "عطر فورتي نوتس، عطر زيرجوف، عطور بحرية، عطور مائية، عطور خشبية، عطور منعشة، عطور الملح البحري، عطور الأرز، عطور خضراء، عطور للجنسين، عطور نيش، عطور فاخرة، عطور ABAQ"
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
  "notes": {
   "top": "Bergamot, Mandarin, Elemi",
   "heart": "Orange Blossom, Cinnamon, Cardamom",
   "base": "Bourbon Vanilla, Guaiac Wood, Praline"
  },
  "tags": [
   "ABAQ Fragrances",
   "Althair",
   "Althair Inspired",
   "Bourbon Vanilla",
   "Cardamom",
   "Cinnamon",
   "Gourmand Fragrance",
   "Luxury Perfume",
   "Men's Perfume",
   "Orange Blossom",
   "Parfums de Marly",
   "Praline Fragrance",
   "Sweet Spicy",
   "Vanilla Fragrance",
   "Winter Perfume",
   "عطر الثائر، عطر الثاير، عطر ألتير، عطر دي مارلي، عطور رجالية، عطور الفانيليا، عطور حلوة، عطور سويت، عطور البرالين، عطور القرفة، عطور الحبهان، عطور زهر البرتقال، عطور دافئة، عطور شتوية، عطور فاخرة، عطور ABAQ"
  ]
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
  "notes": {
   "top": "Bergamot, Pink Pepper, Frankincense, Pimento Berry",
   "heart": "Rose, Sand Vetiver, Sandalwood, Papyrus",
   "base": "Saffron, Suede, Mystikal, Akigalawood, Vanilla"
  },
  "tags": [
   "50% Perfume Concentration",
   "ABAQ Fragrances",
   "Amouage Inspired",
   "Amouage Purpose 50",
   "Exceptional Extrait",
   "Frankincense",
   "Luxury Perfume",
   "Niche Fragrance",
   "Purpose 50",
   "Saffron",
   "Sandalwood",
   "Smoky Fragrance",
   "Suede",
   "Unisex Perfume",
   "Vanilla Fragrance",
   "Woody Spicy",
   "عطر بوربوز 50، عطر أمواج، عطور للجنسين، عطور إكستريت، تركيز عطري 50%، عطور خشبية، عطور دخانية، عطور اللبان، عطور خشب الصندل، عطور الفانيليا، عطور الزعفران، عطور الجلد، عطور نيش، عطور فاخرة، عطور ABAQ"
  ]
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
  "notes": {
   "top": "Bergamot, Pink Pepper, Cardamom",
   "heart": "Frankincense, Myrrh, Juniper Berries",
   "base": "Atlas Cedarwood, Patchouli, Vanilla"
  },
  "tags": [
   "ABAQ Fragrances",
   "Amber Fragrance",
   "Amouage Decision",
   "Amouage Inspired",
   "Cardamom",
   "Cedarwood",
   "Decision",
   "Frankincense",
   "Juniper Berries",
   "Luxury Perfume",
   "Myrrh",
   "Niche Perfume",
   "Pink Pepper",
   "Unisex Perfume",
   "Vanilla Fragrance",
   "Woody Aromatic",
   "عطر ديسيجن، عطر أمواج، عطور للجنسين، عطور نيش، عطور فاخرة، عطور خشبية، عطور عنبرية، عطور اللبان، عطور المر، عطور الحبهان، عطور الفلفل الوردي، عطور الفانيليا، عطور الأرز، عطور ABAQ"
  ]
 },
 {
  "id": "dark-noir",
  "name": "DARK NOIR",
  "cat": "men",
  "best": false,
  "bestOrder": 999,
  "img": "1000088334.png",
  "p50": 1000,
  "p100": 600,
  "inspired": "Ombre Nomade – Louis Vuitton",
  "notes": {
   "top": "Raspberry",
   "heart": "Incense",
   "base": "Oud Wood, Benzoin"
  },
  "tags": [
   "ABAQ Fragrances",
   "Benzoin",
   "Incense Fragrance",
   "Leather Fragrance",
   "Louis Vuitton Inspired",
   "Luxury Perfume",
   "Men's Perfume",
   "Niche Fragrance",
   "Ombre Nomade",
   "Oriental Woody",
   "Oud Fragrance",
   "Raspberry Fragrance",
   "Smoky Fragrance",
   "Unisex Perfume",
   "عطر أومبري نوماد، عطر لويس فويتون، عطور رجالية، عطور للجنسين، عطور العود، عطور التوت، عطور البخور، عطور البنزويين، عطور دخانية، عطور جلدية، عطور شرقية، عطور خشبية، عطور نيش، عطور فاخرة، عطور ABAQ"
  ]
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
  "notes": {
   "top": "Black Truffle, Ylang Ylang, Bergamot",
   "heart": "Black Orchid, Black Plum, Rum Absolute",
   "base": "Patchouli, Vanilla"
  },
  "tags": [
   "ABAQ Fragrances",
   "Black Orchid",
   "Black Plum",
   "Black Truffle",
   "Dark Floral",
   "Evening Perfume",
   "Luxury Perfume",
   "Niche Fragrance",
   "Oriental Fragrance",
   "Patchouli",
   "Rum Fragrance",
   "Tom Ford Black Orchid",
   "Tom Ford Inspired",
   "Unisex Perfume",
   "Vanilla Fragrance",
   "Ylang Ylang",
   "عطر بلاك أوركيد، عطر توم فورد، عطور للجنسين، عطور فاخرة، عطور شرقية، عطور زهرية، عطور داكنة، عطور الأوركيد، عطور البرقوق، عطور الفانيليا، عطور الباتشولي، عطور مسائية، عطور نيش، عطور ABAQ"
  ]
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
  "notes": {
   "top": "Amber",
   "heart": "Rose, Saffron",
   "base": "Musk"
  },
  "tags": [
   "1001 Nights",
   "ABAQ Fragrances",
   "Ajmal Inspired",
   "Alf Lail O Lail",
   "Amber Fragrance",
   "Arabian Fragrance",
   "Luxury Perfume",
   "Musk Fragrance",
   "Oriental Perfume",
   "Rose Fragrance",
   "Saffron Fragrance",
   "Unisex Perfume",
   "Warm Spicy",
   "عطر ألف ليلة وليلة، عطر أجمل، عطور شرقية، عطور عربية، عطور العنبر، عطور الورد، عطور الزعفران، عطور المسك، عطور للجنسين، عطور فاخرة، عطور دافئة، عطور شرقية فاخرة، عطور ABAQ"
  ]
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
  "notes": {
   "top": "Green Cardamom",
   "heart": "Toffee Accord",
   "base": "Amber Woods"
  },
  "tags": [
   "ABAQ Fragrances",
   "Amber Woods",
   "Azzaro EDP Intense",
   "Azzaro Inspired",
   "Caramel Fragrance",
   "Evening Perfume",
   "Extrait de Parfum",
   "Men's Perfume",
   "Sweet Fragrance",
   "The Most Wanted",
   "Toffee Fragrance",
   "Warm Spicy",
   "Winter Perfume",
   "عطر أزارو الأسود",
   "عطر ذا موست وانتد",
   "عطور التوفي",
   "عطور العنبر",
   "عطور الكراميل",
   "عطور حلوة",
   "عطور خشبية",
   "عطور دافئة",
   "عطور رجالية",
   "عطور شتوية",
   "عطور عبق",
   "عطور فاخرة",
   "عطور مسائية"
  ]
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
  "notes": {
   "top": "Red Ginger",
   "heart": "Incandescent Woods",
   "base": "Bourbon Vanilla"
  },
  "tags": [
   "creating a bold and captivating first impression. A powerful heart of fiery woods adds richness and depth",
   "Inspired by The Most Wanted Parfum – Azzaro\n\nA warm and intensely seductive fragrance that opens with the vibrant spice of red ginger",
   "masculine signature.\n\nNotes\n\n- Top Notes: Red Ginger.\n- Heart Notes: Incandescent Woods.\n- Base Notes: Bourbon Vanilla.",
   "while a smooth base of Bourbon vanilla brings an irresistible sweetness and a refined"
  ]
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
  "notes": {
   "top": "Grapefruit",
   "heart": "Indian Ginger",
   "base": "Ambroxan"
  },
  "tags": [
   "ABAQ Fragrances",
   "Ambroxan",
   "Bvlgari Inspired",
   "Bvlgari Tygar",
   "Citrus Fragrance",
   "Everyday Perfume",
   "Extrait de Parfum",
   "Fresh Fragrance",
   "Grapefruit Fragrance",
   "Luxury Perfume",
   "Men's Perfume",
   "Niche Fragrance",
   "Summer Perfume",
   "Tygar",
   "Woody Fragrance",
   "عطر بولغاري",
   "عطر تايجر",
   "عطور الجريب فروت",
   "عطور الحمضيات",
   "عطور خشبية",
   "عطور رجالية",
   "عطور شبابية",
   "عطور صيفية",
   "عطور عبق",
   "عطور فاخرة",
   "عطور منعشة",
   "عطور نيش",
   "عطور يومية"
  ]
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
  "notes": {
   "top": "Apple, Bergamot, Cardamom",
   "heart": "Lavender, Violet, Geranium",
   "base": "Patchouli, Vanilla, Guaiac Wood, Praline"
  },
  "tags": [
   "ABAQ Fragrances",
   "Apple Fragrance",
   "Evening Perfume",
   "Extrait de Parfum",
   "Layton",
   "Layton Inspired",
   "Luxury Perfume",
   "Men's Perfume",
   "Niche Fragrance",
   "Parfums de Marly",
   "Sweet Fragrance",
   "Vanilla Fragrance",
   "Warm Spicy",
   "Winter Perfume",
   "Woody Fragrance",
   "عطر لايتون",
   "عطر مارلي",
   "عطور التفاح",
   "عطور الفانيليا",
   "عطور حلوة",
   "عطور خشبية",
   "عطور دافئة",
   "عطور رجالية",
   "عطور شتوية",
   "عطور عبق",
   "عطور فاخرة",
   "عطور مسائية",
   "عطور نيش"
  ]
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
  "notes": {
   "top": "Bergamot, Oregano, Pimento Berry",
   "heart": "Amber, Frankincense, Cistus, Opoponax",
   "base": "Leather, Agarwood Smoke, Patchouli, Sandalwood"
  },
  "tags": [
   "ABAQ Fragrances",
   "Amber Fragrance",
   "Amouage Inspired",
   "Amouage Interlude",
   "Evening Perfume",
   "Extrait de Parfum",
   "Incense Fragrance",
   "Interlude Man",
   "Leather Fragrance",
   "Men's Perfume",
   "Niche Fragrance",
   "Oriental Fragrance",
   "Oud Fragrance",
   "Smoky Fragrance",
   "Winter Perfume",
   "Woody Spicy",
   "عطر أمواج",
   "عطر إنترلود مان",
   "عطور البخور",
   "عطور العنبر",
   "عطور العود",
   "عطور جلدية",
   "عطور خشبية",
   "عطور رجالية",
   "عطور شتوية",
   "عطور شرقية",
   "عطور عبق",
   "عطور فاخرة",
   "عطور مسائية",
   "عطور نيش"
  ]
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
  "notes": {
   "top": "Apple, Citrus Fruits",
   "heart": "Cinnamon, Cloves, Geranium",
   "base": "Sandalwood, Cedarwood, Vetiver, Vanilla"
  },
  "tags": [
   "ABAQ Fragrances",
   "Apple Fragrance",
   "Boss Bottled",
   "Cinnamon Fragrance",
   "Classic Fragrance",
   "Everyday Perfume",
   "Extrait de Parfum",
   "Hugo Boss",
   "Hugo Boss Inspired",
   "Men's Perfume",
   "Office Fragrance",
   "Woody Spicy",
   "عطر بوس بوتلد",
   "عطر هوجو بوس",
   "عطور التفاح",
   "عطور الجامعة",
   "عطور العمل",
   "عطور القرفة",
   "عطور خشبية",
   "عطور رجالية",
   "عطور عبق",
   "عطور فاخرة",
   "عطور كلاسيكية",
   "عطور يومية"
  ]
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
  "notes": {
   "top": "Lavender, Citrus, Bergamot",
   "heart": "White Cedar, Rose, Fresh Jasmine",
   "base": "Evernyl (Oak Accord), Sandalwood, Tonka Beans"
  },
  "tags": [
   "ABAQ Fragrances",
   "Everyday Perfume",
   "Fresh Fougere",
   "Luxury Perfume",
   "Men's Perfume",
   "Montblanc Inspired",
   "Montblanc Legend",
   "Office Fragrance",
   "Woody Fragrance",
   "عطر مون بلان ليجند، عطر رجالي، عطور رجالية، عطور يومية، عطور الجامعة، عطور العمل، عطور منعشة، عطور خشبية، عطور فاخرة، عطر ثابت، عطور ABAQ"
  ]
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
  "notes": {
   "top": "Grapefruit, Cinnamon, Nutmeg, Cardamom",
   "heart": "Lavender",
   "base": "Licorice, Amber, Sandalwood, Patchouli, Haitian Vetiver"
  },
  "tags": [
   "Amber Fragrance",
   "Dior Inspired",
   "Evening Fragrance",
   "Long Lasting Perfume",
   "Luxury Perfume",
   "Men's Perfume",
   "Sauvage Elixir",
   "Woody Spicy",
   "عطر سوفاج إليكسير، عطر رجالي، عطور رجالية فاخرة، عطر ديور، عطور شرقية، عطور خشبية، عطور حارة، عطر ثابت، عطر طويل الثبات، عطور مسائية، عطور فخمة، عطور ABAQ"
  ]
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
  "notes": {
   "top": "Calabrian Bergamot, Sichuan Pepper",
   "heart": "Ambroxan, Elemi",
   "base": "Ambery Woods, Marine Woods"
  },
  "tags": [
   "suavage"
  ]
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
  "notes": {
   "top": "Tonka Bean",
   "heart": "Incense",
   "base": "Opulent Woods"
  },
  "tags": [
   "invctus vectory elixir"
  ]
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
  "notes": {
   "top": "Italian Lemon, Mandarin, Mint, Candied Apple",
   "heart": "Geranium, Clary Sage, AmberMax",
   "base": "Cedarwood, Vetiver, Patchouli, Sandalwood, Vanilla"
  },
  "tags": [
   "eros"
  ]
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
  "notes": {
   "top": "Pear, Lavender, Mint, Bergamot, Lemon",
   "heart": "Cinnamon, Clary Sage, Caraway",
   "base": "Black Vanilla, Amber, Patchouli, Cedarwood"
  },
  "tags": [
   "ultra male"
  ]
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
  "notes": {
   "top": "Orange Blossom, Lemon",
   "heart": "Lavender, Cardamom, Nutmeg, Rosemary, Coriander, Geranium",
   "base": "Litchi, Tonka Bean, Teak Wood, Vetiver"
  },
  "tags": [
   "silver scent"
  ]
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
  "notes": {
   "top": "Marine Notes, Bergamot",
   "heart": "Jasmine, Rosemary, Cedarwood",
   "base": "White Musk, Patchouli"
  },
  "tags": [
   "aqua di gio"
  ]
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
  "notes": {
   "top": "Marine Notes, Bergamot",
   "heart": "Rosemary, Sage, Geranium",
   "base": "Incense, Patchouli"
  },
  "tags": [
   "Acqua di Giò"
  ]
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
  "notes": {
   "top": "Ginger",
   "heart": "Maninka Fruit, Lavender",
   "base": "Leather Accord"
  },
  "tags": [
   "BOSS The Scent",
   "hugo boss the scent",
   "بوس ذا سينت"
  ]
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
  "notes": {
   "top": "Apple, Davana",
   "heart": "Damask Rose, Osmanthus, Cedarwood",
   "base": "Vanilla Absolute, Tonka Bean, Patchouli"
  },
  "tags": [
   "1 Million Elixir",
   "one million elixir",
   "ون مليون إليكسير"
  ]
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
  "notes": {
   "top": "Blood Mandarin, Grapefruit, Mint",
   "heart": "Cinnamon, Rose, Spicy Notes",
   "base": "Leathery Amber, Patchouli, Woody Notes"
  },
  "tags": [
   "1 Million",
   "one million",
   "ون مليون"
  ]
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
  "notes": {
   "top": "Rum Accord",
   "heart": "Lavender",
   "base": "Vanilla, Cedarwood"
  },
  "tags": [
   "Stronger With You Absolutely",
   "stronger with you powerfully",
   "سترونجر ويذ يو أبسولوتلي"
  ]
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
  "notes": {
   "top": "Pink Pepper, Violet Accord, Juniper",
   "heart": "Lavender, Sage, Iris, Cinnamon",
   "base": "Amber Woods, Vanilla, Sugared Chestnut, Suede"
  },
  "tags": [
   "stronger with you intensely",
   "سترونجر ويذ يو إنتنسلي"
  ]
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
  "notes": {
   "top": "Candied Chestnut, Cardamom, Pink Pepper, Violet Leaves",
   "heart": "Lavender, Tender Sage",
   "base": "Vanilla"
  },
  "tags": [
   "stronger with you"
  ]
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
  "notes": {
   "top": "Cardamom",
   "heart": "Lavender, Iris",
   "base": "Vanilla"
  },
  "tags": [
   "le male le parfum"
  ]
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
  "notes": {
   "top": "Plum",
   "heart": "Lavender",
   "base": "Tonka Bean"
  },
  "tags": [
   "Le Male Elixir Absolu",
   "لومال إليكسير أبسولو"
  ]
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
  "notes": {
   "top": "Lavender, Mint",
   "heart": "Vanilla, Benzoin",
   "base": "Tonka Bean"
  },
  "tags": [
   "le male elixir",
   "لومال إليكسير"
  ]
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
  "notes": {
   "top": "Grapefruit, Mandarin Orange, Marine Notes",
   "heart": "Bay Leaf, Jasmine",
   "base": "Guaiac Wood, Patchouli, Oakmoss, Ambergris"
  },
  "tags": [
   "Inspired by Invictus – Paco Rabanne"
  ]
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
  "notes": {
   "top": "Grapefruit, Coriander, Basil",
   "heart": "Ginger, Cardamom, Orange Blossom",
   "base": "Tobacco, Amber, Cedarwood"
  },
  "tags": [
   "The One – Dolce & Gabbana"
  ]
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
  "notes": {
   "top": "Coconut Water",
   "heart": "Green Fig",
   "base": "Sandalwood"
  },
  "tags": [
   "Inspired by Le Beau Paradise Garden – Jean Paul Gaultier"
  ]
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
  "notes": {
   "top": "Bergamot, Cardamom",
   "heart": "Lavender, Black Pepper, Cedarwood",
   "base": "Vetiver, Tonka Bean"
  },
  "tags": [
   "La Nuit de L’Homme – Yves Saint Laurent."
  ]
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
  "notes": {
   "top": "Lavender, Black Pepper",
   "heart": "Cinnamon, Cumin, Saffron",
   "base": "Tobacco, Bourbon, Vanilla, Woody Amber"
  },
  "tags": [
   "Spicebomb Extreme"
  ]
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
  "notes": {
   "top": "Lavender",
   "heart": "Iris, Ambrette, Pear",
   "base": "Virginia Cedar, Vetiver"
  },
  "tags": [
   "dior homme intense ديور هوم انتنس"
  ]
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
  "notes": {
   "top": "Grapefruit, Rosemary, Cardamom",
   "heart": "Tuberose, Ylang-Ylang",
   "base": "Cedarwood, Vetiver, Leather, Suede"
  },
  "tags": [
   "lacoste white"
  ]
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
  "notes": {
   "top": "Calabrian Bergamot, Grapefruit, Fig Leaf, Water Notes",
   "heart": "Violet Leaf, Papyrus, Patchouli, Black Pepper, Ambroxan",
   "base": "Musk, Incense, Tonka Bean, Saffron"
  },
  "tags": [
   "Versace Dylan Blue",
   "Versace Dylan Blue  blue"
  ]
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
  "notes": {
   "top": "Grapefruit, Lemon, Mint, Pink Pepper",
   "heart": "Ginger, Nutmeg, Jasmine, Iso E Super",
   "base": "Sandalwood, Cedarwood, Incense, Amber, Patchouli, Labdanum, White Musk"
  },
  "tags": [
   "blue de chanel BLUE MAJESTY"
  ]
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
  "notes": {
   "top": "Citrus, Aromatic Notes",
   "heart": "Sandalwood, Cistus Labdanum",
   "base": "Amber, Woody Notes, Leather Accords"
  },
  "tags": [
   "Amber",
   "Aromatic",
   "Autumn",
   "Bleu de Chanel Exclusif",
   "Bleu de Chanel L’Exclusif",
   "blue de chanel  blue icon",
   "Cedarwood",
   "Chanel",
   "Cistus",
   "Elegant",
   "Evening",
   "Extrait de Parfum",
   "Intense",
   "Labdanum",
   "Leather",
   "Luxury",
   "Men",
   "Sandalwood",
   "Warm",
   "Winter",
   "Woody",
   "أروماتيك",
   "أنيق",
   "اللادن",
   "بلو دي شانيل",
   "بلو دي شانيل إكسكلوسيف",
   "جلدي",
   "خريفي",
   "خشب الأرز",
   "خشب الصندل",
   "خشبي",
   "دافئ",
   "رجالي",
   "شانيل",
   "شتوي",
   "عطور رجالية",
   "عطور فاخرة",
   "عنبري",
   "لابدانوم",
   "مسائي",
   "مكثف"
  ]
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
  "notes": {
   "top": "Amalfi Lemon, Lavender",
   "heart": "Cypriol, Sea Notes",
   "base": "Amber, Patchouli"
  },
  "tags": [
   "Amber",
   "Aromatic",
   "Autumn",
   "balck l'exes",
   "Black XS L’Exces",
   "Citrus",
   "Cypriol",
   "Evening",
   "Extrait de Parfum",
   "Lavender",
   "Lemon",
   "Luxury",
   "Men",
   "Nagarmotha",
   "Paco Rabanne",
   "Patchouli",
   "Rabanne",
   "Sea Notes",
   "Winter",
   "Woody",
   "أروماتيك",
   "باتشولي",
   "باكو رابان",
   "بلاك إكس إس ليكسيس",
   "بلاك اكس اس",
   "حمضي",
   "خريفي",
   "خشبي",
   "رابان",
   "رجالي",
   "سيبريول",
   "شتوي",
   "عطور فاخرة",
   "عنبر",
   "عنبري",
   "لافندر",
   "ليمون",
   "مسائي",
   "ناغارموثا",
   "نوتات بحرية"
  ]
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
  "notes": {
   "top": "Calabrian Bergamot, Sicilian Lemon, Blackcurrant Leaf",
   "heart": "Pineapple, Pink Pepper, Jasmine",
   "base": "Birch, Patchouli, Musk"
  },
  "tags": [
   "All Seasons",
   "Ambergris",
   "Apple",
   "Aventus",
   "Bergamot",
   "Birch",
   "Blackcurrant",
   "Citrus",
   "Creed",
   "Creed Aventus",
   "Extrait de Parfum",
   "Fresh",
   "Fruity",
   "Jasmine",
   "Luxury",
   "Men",
   "Musk",
   "Niche",
   "Oakmoss",
   "Patchouli",
   "Pineapple",
   "Smoky",
   "Spring",
   "Summer",
   "Vanilla",
   "Woody",
   "أفينتوس",
   "أناناس",
   "افنتوس",
   "باتشولي",
   "برغموت",
   "تفاح",
   "جميع الفصول",
   "حمضي",
   "خشب البتولا",
   "خشبي",
   "دخاني",
   "ربيعي",
   "رجالي",
   "صيفي",
   "طحلب البلوط",
   "عطور فاخرة",
   "عطور نيش",
   "عنبر رمادي",
   "فانيليا",
   "فواكه",
   "كريد",
   "كريد افينتوس",
   "كشمش أسود",
   "مسك",
   "منعش",
   "ياسمين"
  ]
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
  "notes": {
   "top": "Almond, Bergamot, Pink Pepper",
   "heart": "Plum, Cinnamon, Heliotrope",
   "base": "Tobacco, Leather, Cedarwood, Patchouli"
  },
  "tags": [
   "Almond",
   "Amber",
   "Autumn",
   "Bergamot",
   "Cedarwood",
   "Cinnamon",
   "Evening",
   "Extrait de Parfum",
   "Guerlain",
   "Heliotrope",
   "Idéal Extrême – Guerlain.\nالاسم التجاري المقترح: IDEAL INTENSE",
   "L'Homme Idéal Extrême",
   "Leather",
   "Luxury",
   "L’Homme Ideal Extreme",
   "Men",
   "Patchouli",
   "Pink Pepper",
   "Plum",
   "Sweet",
   "Tobacco",
   "Warm Spicy",
   "Winter",
   "Woody",
   "باتشولي",
   "برغموت",
   "برقوق",
   "تبغ",
   "توابل دافئة",
   "جلد",
   "جيرلان",
   "حلو",
   "خريفي",
   "خشب الأرز",
   "خشبي",
   "رجالي",
   "شتوي",
   "عطور فاخرة",
   "عنبري",
   "غيرلان",
   "فلفل وردي",
   "قرفة",
   "لوز",
   "لوم إيديال إكستريم",
   "لوم ايديال اكستريم",
   "مسائي",
   "هليوتروب"
  ]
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
  "notes": {
   "top": "Orange, Mandarin, Sea Notes, Aldehydes",
   "heart": "Pepper, Neroli, Cedar",
   "base": "Tonka Bean, Vanilla, White Musk, Amber, Vetiver, Elemi"
  },
  "tags": [
   "Aldehydes",
   "allure homme soprt motion",
   "Allure Homme Sport",
   "Amber",
   "Aquatic",
   "Aromatic",
   "Cedarwood",
   "Chanel",
   "Citrus",
   "Daily Wear",
   "Extrait de Parfum",
   "Fresh",
   "Luxury",
   "Mandarin",
   "Men",
   "Neroli",
   "Orange",
   "Pepper",
   "Sea Notes",
   "Sport",
   "Spring",
   "Summer",
   "Tonka Bean",
   "Vanilla",
   "White Musk",
   "Woody",
   "أروماتيك",
   "ألدهيدات",
   "ألور هوم سبورت",
   "استخدام يومي",
   "الور هوم سبورت",
   "برتقال",
   "حبوب التونكا",
   "حمضي",
   "خشب الأرز",
   "خشبي",
   "ربيعي",
   "رجالي",
   "رياضي",
   "شانيل",
   "صيفي",
   "عطور فاخرة",
   "عنبر",
   "فانيليا",
   "فلفل",
   "مائي",
   "مسك أبيض",
   "منعش",
   "نوتات بحرية",
   "نيرولي",
   "يوسفي"
  ]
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
  "notes": {
   "top": "Sicilian Orange, Calabrian Bergamot, Sicilian Lemon",
   "heart": "Mediterranean Fruits",
   "base": "White Musk, Amber, Madagascar Vanilla"
  },
  "tags": [
   "Amber",
   "Bergamot",
   "Citrus",
   "Erba Pura",
   "erba pura pure aura",
   "Extrait de Parfum",
   "Fruity",
   "Lemon",
   "Luxury",
   "Madagascar Vanilla",
   "Men",
   "Mixed Fruits",
   "Musky",
   "Niche",
   "Sicilian Orange",
   "Spring",
   "Summer",
   "Sweet",
   "Unisex",
   "White Musk",
   "Women",
   "Xerjoff",
   "إيربا بورا",
   "ايربا بورا",
   "برتقال صقلي",
   "برغموت",
   "حريمي",
   "حلو",
   "حمضي",
   "ربيعي",
   "رجالي",
   "زيرجوف",
   "سيرجوف",
   "صيفي",
   "عطور فاخرة",
   "عطور نيش",
   "عنبر",
   "عنبري",
   "فانيليا مدغشقر",
   "فواكه",
   "للجنسين",
   "ليمون",
   "مزيج الفواكه",
   "مسك أبيض",
   "مسكي"
  ]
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
  "notes": {
   "top": "Rum, Cinnamon",
   "heart": "Tobacco",
   "base": "Vanilla"
  },
  "tags": [
   "after effect side effect"
  ]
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
  "notes": {
   "top": "Saffron",
   "heart": "Rose, Oud",
   "base": "Vanilla, Praline"
  },
  "tags": [
   "oud bouquet imperial oud"
  ]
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
  "notes": {
   "top": "Bergamot, Blackcurrant, Galbanum, Orange",
   "heart": "Tea, Ozonic Accord",
   "base": "Musk, Sandalwood"
  },
  "tags": [
   "Bergamot",
   "Blackcurrant",
   "Citrus",
   "Creed",
   "Extrait de Parfum",
   "Fresh",
   "Galbanum",
   "Green",
   "Green Tea",
   "Luxury",
   "Mandarin",
   "Musk",
   "Musky",
   "Niche",
   "Sandalwood",
   "Silver Mountain Water",
   "Silver stream  silver mountain water",
   "Spring",
   "Summer",
   "Unisex",
   "أخضر",
   "برغموت",
   "جالبانوم",
   "حمضي",
   "خشب الصندل",
   "ربيعي",
   "سيلفر ماونتن ووتر",
   "شاي أخضر",
   "صيفي",
   "عطور فاخرة",
   "عطور نيش",
   "كريد",
   "كشمش أسود",
   "للجنسين",
   "مسك",
   "مسكي",
   "منعش",
   "يوسفي"
  ]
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
  "notes": {
   "top": "Sicilian Citron, Calabrian Bergamot, Sicilian Orange",
   "heart": "Tunisian Neroli, Nigerian Ginger, Ceylon Cinnamon",
   "base": "Chinese Black Tea, Ambrox, Guaiac Wood, Olibanum"
  },
  "tags": [
   "imagination Bali"
  ]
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
  "notes": {
   "top": "Jasmine, Saffron",
   "heart": "Ambergris Accord, Dry Woody Notes",
   "base": "Cedarwood, Ethyl Maltol"
  },
  "tags": [
   "Abaq baccarat rouge 540 elixir 540",
   "Amber",
   "Ambergris Accord",
   "Autumn",
   "Baccarat Rouge 540",
   "Cedarwood",
   "Fir Balsam",
   "Floral",
   "Jasmine",
   "Luxury",
   "Maison Francis Kurkdjian",
   "MFK",
   "Niche",
   "Saffron",
   "Sweet",
   "Unisex",
   "Winter",
   "Woody",
   "العنبر الرمادي",
   "باكارات روج 540",
   "بكارات روج",
   "بلسم التنوب",
   "حلو",
   "خريفي",
   "خشب الأرز",
   "خشبي",
   "زعفران",
   "زهري",
   "شتوي",
   "عطور فاخرة",
   "عطور نيش",
   "عنبري",
   "فرانسيس كوركدجيان",
   "للجنسين",
   "ياسمين"
  ]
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
  "notes": {
   "top": "Pineapple, Hyacinth",
   "heart": "Iris, Jasmine, Pink Pepper",
   "base": "Amber, Musk, Vanilla, Patchouli, Vetiver"
  },
  "tags": [
   "Accento",
   "Amber",
   "Extrait de Parfum",
   "Floral",
   "Fruity",
   "Hyacinth",
   "Iris",
   "Jasmine",
   "Luxury",
   "Musk",
   "Musky",
   "Niche",
   "Patchouli",
   "Pineapple",
   "Pink Pepper",
   "Spring",
   "Summer",
   "Sweet",
   "Unisex",
   "Vanilla",
   "Vetiver",
   "Woody",
   "Xerjoff"
  ]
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
  "notes": {
   "top": "Sicilian Bergamot, Pink Pepper, Davana",
   "heart": "Agarwood (Oud), White Amber, Rosemary",
   "base": "Leather, Musk, Haitian Vetiver"
  },
  "tags": []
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
  "notes": {
   "top": "Raspberry, Cognac",
   "heart": "Bulgarian Rose, Cinnamon",
   "base": "Tonka Bean, Oak, Praline, Sandalwood"
  },
  "tags": []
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
  "notes": {
   "top": "Cognac",
   "heart": "Oak, Cinnamon",
   "base": "Tonka Bean, Sandalwood, Vanilla, Praline"
  },
  "tags": []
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
  "notes": {
   "top": "Pear, Bergamot, Ginger, Mandarin",
   "heart": "Orange Blossom, Georgywood",
   "base": "Ambrofix, Akigalawood, Musk"
  },
  "tags": []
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
  "notes": {
   "top": "Cannabis Accord, Green Notes",
   "heart": "Resins, Woody Notes, Tobacco, Coffee",
   "base": "Agarwood (Oud), Incense"
  },
  "tags": []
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
  "notes": {
   "top": "Blackcurrant, Citron, Lemon, Orange, Mint, Coriander",
   "heart": "Apricot, Basil, May Rose, Carrot Seeds",
   "base": "Ambrette, Fig, Dat"
  },
  "tags": []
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
  "notes": {
   "top": "Saffron",
   "heart": "Cinnamon",
   "base": "Vanilla, Sandalwood"
  },
  "tags": []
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
  "notes": {
   "top": "Mandarin, Pimento, Smoked Spices",
   "heart": "Incense, Labdanum, Orange Blossom, Patchouli",
   "base": "Tobacco, Amber, Tonka Bean, Benzoin, Praline"
  },
  "tags": [
   "ABAQ khamrah perfume unisex"
  ]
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
  "notes": {
   "top": "Ginger, Cinnamon, Cardamom",
   "heart": "Praline, Candied Fruits, White Flowers",
   "base": "Coffee Arabica, Tonka"
  },
  "tags": []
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
  "notes": {
   "top": "Bergamot, Cinnamon, Nutmeg",
   "heart": "Dates Accord, Lily of the Valley, Praline, Tuberose",
   "base": "Roasted Tonka, Benzoin, Myrrh, Akigalawood, Vanilla, Amber Wood"
  },
  "tags": [
   "ABAQ khamrah perfume unisex"
  ]
 }
];


const CATEGORY_LABELS = { men: "رجالي", women: "حريمي", unisex: "يونيسكس" };
const GOVERNORATES = ["القاهرة","الجيزة","الإسكندرية","القليوبية","الدقهلية","الشرقية","الغربية","المنوفية","البحيرة","كفر الشيخ","دمياط","بورسعيد","الإسماعيلية","السويس","الفيوم","بني سويف","المنيا","أسيوط","سوهاج","قنا","الأقصر","أسوان","البحر الأحمر","الوادي الجديد","مطروح","شمال سيناء","جنوب سيناء"];

/* ---------- الحالة ---------- */
let cart = load("abaq_cart", []);        // [{id,size,qty}]
let favorites = load("abaq_favs", []);   // [id]
let activeFilter = "all";
let searchQuery = "";
let sortMode = "featured";
const cardSize = {};                     // الحجم المختار لكل كارت

function load(key, fallback) {
  try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; }
  catch { return fallback; }
}
function save() {
  localStorage.setItem("abaq_cart", JSON.stringify(cart));
  localStorage.setItem("abaq_favs", JSON.stringify(favorites));
}
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const byId = id => PRODUCTS.find(p => p.id === id);
const imgUrl = (p, w = 700) => CONFIG.cdnBase + p.img + "?width=" + w;
const priceOf = (p, size) => size === 100 ? p.p100 : p.p50;
const fmt = n => n.toLocaleString("ar-EG") + " " + CONFIG.currency;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg; t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.hidden = true, 2600);
}

/* ---------- كارت المنتج ---------- */
function cardHTML(p) {
  const size = cardSize[p.id] || 50;
  const fav = favorites.includes(p.id);
  return `<article class="card" data-id="${p.id}">
    <div class="card-media" data-action="details" role="button" aria-label="تفاصيل ${esc(p.name)}">
      <img src="${imgUrl(p)}" alt="عطر ${esc(p.name)}" loading="lazy">
      ${p.best ? '<span class="card-badge">⭐ الأكثر مبيعًا</span>' : ""}
      <button class="fav-btn ${fav ? "active" : ""}" data-action="fav" aria-label="المفضلة">${fav ? "♥" : "♡"}</button>
    </div>
    <div class="card-body">
      <span class="card-cat">${CATEGORY_LABELS[p.cat]}</span>
      <h3 class="card-name" data-action="details">${esc(p.name)}</h3>
      ${p.inspired ? `<p class="card-inspired" dir="ltr" style="text-align:right">Inspired by ${esc(p.inspired)}</p>` : ""}
      <div class="size-toggle" role="group" aria-label="اختيار الحجم">
        <button data-action="size" data-size="50" class="${size === 50 ? "active" : ""}">50 مل</button>
        <button data-action="size" data-size="100" class="${size === 100 ? "active" : ""}">100 مل</button>
      </div>
      <div class="card-foot">
        <span class="price">${fmt(priceOf(p, size))}</span>
        <button class="add-btn" data-action="add">أضف للسلة</button>
      </div>
    </div>
  </article>`;
}

function renderBest() {
  const best = PRODUCTS.filter(p => p.best).sort((a, b) => a.bestOrder - b.bestOrder).slice(0, 8);
  $("#bestGrid").innerHTML = best.map(cardHTML).join("");
}

function visibleProducts() {
  let list = [...PRODUCTS];
  if (activeFilter === "best") list = list.filter(p => p.best);
  else if (activeFilter === "fav") list = list.filter(p => favorites.includes(p.id));
  else if (activeFilter !== "all") list = list.filter(p => p.cat === activeFilter);
  if (searchQuery) {
    const q = searchQuery.trim().toLowerCase();
    list = list.filter(p =>
      p.name.toLowerCase().includes(q) ||
      (p.inspired || "").toLowerCase().includes(q) ||
      (p.tags || []).some(t => t.toLowerCase().includes(q)));
  }
  if (sortMode === "price-asc") list.sort((a, b) => a.p50 - b.p50);
  else if (sortMode === "price-desc") list.sort((a, b) => b.p50 - a.p50);
  else if (sortMode === "name") list.sort((a, b) => a.name.localeCompare(b.name));
  else list.sort((a, b) => (b.best - a.best) || (a.bestOrder - b.bestOrder));
  return list;
}

function renderShop() {
  const list = visibleProducts();
  $("#shopGrid").innerHTML = list.map(cardHTML).join("");
  $("#shopEmpty").hidden = list.length > 0;
  $("#shopCount").textContent = `عرض ${list.length} من ${PRODUCTS.length} عطرًا`;
  $$("#filterChips .chip").forEach(c => c.classList.toggle("active", c.dataset.filter === activeFilter));
}

function setFilter(f, scroll = false) {
  activeFilter = f;
  renderShop();
  if (scroll) $("#shop").scrollIntoView({ behavior: "smooth" });
}

/* ---------- المفضلة ---------- */
function toggleFav(id) {
  favorites = favorites.includes(id) ? favorites.filter(f => f !== id) : [...favorites, id];
  save(); updateBadges(); renderBest(); renderShop();
  toast(favorites.includes(id) ? "أُضيف إلى المفضلة ♥" : "أُزيل من المفضلة");
}

/* ---------- السلة ---------- */
function addToCart(id, size, qty = 1) {
  const line = cart.find(i => i.id === id && i.size === size);
  if (line) line.qty += qty; else cart.push({ id, size, qty });
  save(); updateBadges(); renderCart();
  toast(`أُضيف ${byId(id).name} (${size} مل) إلى السلة 🛍️`);
}
function cartTotals() {
  const subtotal = cart.reduce((s, i) => s + priceOf(byId(i.id), i.size) * i.qty, 0);
  return { subtotal, shipping: CONFIG.shippingCost, total: subtotal + CONFIG.shippingCost,
           count: cart.reduce((s, i) => s + i.qty, 0) };
}
function updateBadges() {
  const { count } = cartTotals();
  const cc = $("#cartCount"); cc.textContent = count; cc.hidden = count === 0;
  const fc = $("#favCount"); fc.textContent = favorites.length; fc.hidden = favorites.length === 0;
}
function renderCart() {
  const box = $("#cartItems");
  const { subtotal, total, count } = cartTotals();
  $("#drawerCount").textContent = count ? `(${count})` : "";
  if (!cart.length) {
    box.innerHTML = `<div class="cart-empty"><p style="font-size:2.4rem">🧴</p>
      <p>سلتك فارغة حاليًا</p><p>اكتشف تشكيلتنا واختر عطرك المفضل</p></div>`;
  } else {
    box.innerHTML = cart.map((i, idx) => {
      const p = byId(i.id);
      return `<div class="cart-item">
        <img src="${imgUrl(p, 200)}" alt="${esc(p.name)}">
        <div class="cart-item-info">
          <strong>${esc(p.name)}</strong>
          <small>${i.size} مل · ${fmt(priceOf(p, i.size))}</small>
          <div class="qty">
            <button data-cart="inc" data-idx="${idx}" aria-label="زيادة">+</button>
            <span>${i.qty}</span>
            <button data-cart="dec" data-idx="${idx}" aria-label="تقليل">−</button>
          </div>
        </div>
        <div class="cart-item-side">
          <button class="remove-btn" data-cart="remove" data-idx="${idx}">حذف</button>
          <strong>${fmt(priceOf(p, i.size) * i.qty)}</strong>
        </div>
      </div>`;
    }).join("");
  }
  $("#cartSubtotal").textContent = fmt(subtotal);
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

/* ---------- مودال تفاصيل المنتج ---------- */
let modalSize = 50, modalQty = 1, modalId = null;
function openProduct(id) {
  const p = byId(id); if (!p) return;
  modalId = id; modalSize = cardSize[id] || 50; modalQty = 1;
  const n = p.notes || {};
  const noteRow = (label, val) => val ? `<div class="note"><strong>${label}</strong><span dir="ltr">${esc(val)}</span></div>` : "";
  $("#productModalBody").innerHTML = `<div class="pm">
    <div class="pm-media"><img src="${imgUrl(p, 900)}" alt="عطر ${esc(p.name)}"></div>
    <div class="pm-body">
      <span class="card-cat">${CATEGORY_LABELS[p.cat]}${p.best ? " · ⭐ الأكثر مبيعًا" : ""}</span>
      <h2 class="pm-name">${esc(p.name)}</h2>
      ${p.inspired ? `<p class="pm-inspired" dir="ltr" style="text-align:right">Inspired by <strong>${esc(p.inspired)}</strong></p>` : ""}
      <p class="pm-desc">عطر فاخر من دار ABAQ Fragrances، مصمم ليمنحك حضورًا لا يُنسى وثباتًا يليق بك طوال اليوم.</p>
      ${(n.top || n.heart || n.base) ? `<div class="notes">
        ${noteRow("النوتات العليا", n.top)}${noteRow("نوتات القلب", n.heart)}${noteRow("نوتات القاعدة", n.base)}
      </div>` : ""}
      <div class="size-toggle" id="modalSizes">
        <button data-msize="50" class="${modalSize === 50 ? "active" : ""}">50 مل — ${fmt(p.p50)}</button>
        <button data-msize="100" class="${modalSize === 100 ? "active" : ""}">100 مل — ${fmt(p.p100)}</button>
      </div>
      <p class="pm-price" id="modalPrice">${fmt(priceOf(p, modalSize))}</p>
      <div class="pm-actions">
        <div class="qty">
          <button id="mqInc" aria-label="زيادة الكمية">+</button><span id="mqVal">1</span>
          <button id="mqDec" aria-label="تقليل الكمية">−</button>
        </div>
        <button class="add-btn" id="modalAdd">أضف إلى السلة</button>
      </div>
      <p class="pay-note">شحن قياسي مجاني داخل مصر · الدفع عند الاستلام</p>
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

/* ---------- إتمام الطلب ---------- */
function openCheckout() {
  if (!cart.length) return;
  closeCart();
  const { subtotal, total } = cartTotals();
  $("#checkoutSummary").innerHTML =
    cart.map(i => { const p = byId(i.id);
      return `<div class="row"><span>${esc(p.name)} — ${i.size} مل × ${i.qty}</span><strong>${fmt(priceOf(p, i.size) * i.qty)}</strong></div>`;
    }).join("") +
    `<div class="row"><span>${CONFIG.shippingLabel}</span><strong class="free">مجاني</strong></div>
     <div class="row total"><span>الإجمالي عند الاستلام</span><strong>${fmt(total)}</strong></div>`;
  $("#checkoutNote").textContent = CONFIG.whatsappNumber
    ? "سيتم إرسال تفاصيل طلبك عبر واتساب لتأكيده."
    : "سيتم فتح بريدك الإلكتروني لإرسال تفاصيل الطلب إلى المتجر، وسنتواصل معك للتأكيد.";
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
  if (name.length < 3) return fail("من فضلك أدخل الاسم بالكامل.");
  if (!/^(\+?20)?0?1[0125]\d{8}$/.test(phone)) return fail("من فضلك أدخل رقم هاتف مصري صحيح (11 رقمًا يبدأ بـ 01).");
  if (!gov) return fail("من فضلك اختر المحافظة.");
  if (address.length < 8) return fail("من فضلك أدخل العنوان بالتفصيل.");
  err.hidden = true;

  const orderNo = "ABAQ-" + new Date().toISOString().slice(0, 10).replace(/-/g, "") +
                  "-" + Math.floor(1000 + Math.random() * 9000);
  const { subtotal, total } = cartTotals();
  const lines = cart.map((i, n) => { const p = byId(i.id);
    return `${n + 1}. ${p.name} — ${i.size} مل × ${i.qty} = ${priceOf(p, i.size) * i.qty} ${CONFIG.currency}`;
  });
  lastOrderText =
`طلب جديد من متجر ABAQ Fragrances
رقم الطلب: ${orderNo}
------------------------------
${lines.join("\n")}
------------------------------
المجموع الفرعي: ${subtotal} ${CONFIG.currency}
${CONFIG.shippingLabel}: مجاني
الإجمالي: ${total} ${CONFIG.currency}
طريقة الدفع: ${CONFIG.paymentMethod}
------------------------------
الاسم: ${name}
الهاتف: ${phone}
المحافظة: ${gov}
العنوان: ${address}${notes ? `\nملاحظات: ${notes}` : ""}`;

  if (CONFIG.whatsappNumber) {
    window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(lastOrderText)}`, "_blank");
  } else {
    location.href = `mailto:${CONFIG.storeEmail}?subject=${encodeURIComponent("طلب جديد " + orderNo + " — ABAQ Fragrances")}&body=${encodeURIComponent(lastOrderText)}`;
  }

  $("#checkoutForm").hidden = true;
  $("#orderSuccess").hidden = false;
  $("#successText").innerHTML = `رقم طلبك: <strong dir="ltr">${orderNo}</strong><br>` +
    (CONFIG.whatsappNumber
      ? "تم فتح واتساب لإرسال طلبك — اضغط إرسال هناك لتأكيده."
      : "تم فتح بريدك الإلكتروني لإرسال الطلب — اضغط إرسال هناك، وسنتواصل معك للتأكيد. يمكنك أيضًا نسخ التفاصيل أدناه.");
  $("#orderText").textContent = lastOrderText;
  cart = []; save(); updateBadges(); renderCart();
  e.target.reset();
}

/* ---------- الأحداث ---------- */
document.addEventListener("click", e => {
  const card = e.target.closest(".card");
  const actionEl = e.target.closest("[data-action]");
  if (card && actionEl) {
    const id = card.dataset.id, action = actionEl.dataset.action;
    if (action === "fav") { e.stopPropagation(); toggleFav(id); }
    else if (action === "size") { cardSize[id] = +actionEl.dataset.size; renderBest(); renderShop(); }
    else if (action === "add") { addToCart(id, cardSize[id] || 50); openCart(); }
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
});

$("#navCart").onclick = openCart;
$("#closeCart").onclick = closeCart;
$("#continueBtn").onclick = closeCart;
$("#overlay").onclick = closeCart;
$("#checkoutBtn").onclick = openCheckout;
$("#checkoutForm").addEventListener("submit", placeOrder);
$("#copyOrderBtn").onclick = async () => {
  try { await navigator.clipboard.writeText(lastOrderText); toast("تم نسخ تفاصيل الطلب ✓"); }
  catch { toast("انسخ التفاصيل يدويًا من المربع أعلاه"); }
};
$("#navSearch").onclick = () => { $("#shop").scrollIntoView({ behavior: "smooth" }); setTimeout(() => $("#searchInput").focus(), 500); };
$("#navFav").onclick = () => setFilter("fav", true);
$("#viewAllBest").onclick = () => setFilter("best", true);
$$(".collection-card").forEach(c => c.onclick = () => setFilter(c.dataset.filter, true));
$$("#filterChips .chip").forEach(c => c.onclick = () => setFilter(c.dataset.filter));
$("#searchInput").addEventListener("input", e => { searchQuery = e.target.value; renderShop(); });
$("#sortSelect").addEventListener("change", e => { sortMode = e.target.value; renderShop(); });
$("#newsletterForm").addEventListener("submit", e => {
  e.preventDefault();
  const email = $("#newsletterEmail").value.trim();
  const note = $("#newsletterNote");
  note.hidden = false;
  note.textContent = `شكرًا لانضمامك إلى نادي عبق، ${email} — سيصلك جديدنا قريبًا.`;
  location.href = `mailto:${CONFIG.storeEmail}?subject=${encodeURIComponent("اشتراك في نشرة ABAQ Fragrances")}&body=${encodeURIComponent("أرغب في الاشتراك في النشرة البريدية.\nبريدي: " + email)}`;
  e.target.reset();
});

/* ---------- التهيئة ---------- */
$("#govSelect").innerHTML = '<option value="">اختر المحافظة…</option>' +
  GOVERNORATES.map(g => `<option>${g}</option>`).join("");
$("#year").textContent = new Date().getFullYear();
cart = cart.filter(i => byId(i.id));
favorites = favorites.filter(id => byId(id));
renderBest(); renderShop(); renderCart(); updateBadges();
