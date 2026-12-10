export type ProductSegment =
  | "Women"
  | "Men"
  | "Kids"
  | "Jewellery & Accessories";

export type ProductCategory =
  | "Lehengas"
  | "Sarees"
  | "Kurta Sets"
  | "Indo-Western"
  | "Menswear"
  | "Contemporary"
  | "Jewellery & Potlis";

export type ProductOccasion =
  | "Wedding"
  | "Sangeet"
  | "Reception & Cocktail"
  | "Mehendi"
  | "Roka"
  | "Haldi";

export interface FashionProduct {
  id: string;
  slug: string;
  designer: string;
  title: string;
  segment: ProductSegment;
  category: ProductCategory;
  occasion?: ProductOccasion;
  price: number;
  originalPrice?: number;
  badge?: string;
  deliveryNote: string;
  primaryImage: string;
  gallery?: string[];
  objectPosition?: string;
  colors: { name: string; hex: string }[];
  sizes: string[];
  href: string;
  readyToShip?: boolean;
  isNew?: boolean;
  description?: string;
  fabric?: string;
  craftsmanship?: string;
}

export interface KidsBannerData {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  objectPosition: string;
  ctaLabel: string;
  ctaHref: string;
}

export const TRENDING_PRODUCTS: FashionProduct[] = [
  {
    id: "prod-1",
    slug: "terracotta-zardozi-raw-silk-lehenga-set",
    designer: "Tarun Tahiliani",
    title: "Terracotta Zardozi Raw Silk Lehenga Set",
    segment: "Women",
    category: "Lehengas",
    occasion: "Wedding",
    price: 1850,
    badge: "Aza Exclusive",
    deliveryNote: "Made to Order",
    primaryImage: "/hero/look-1.jpg",
    gallery: ["/hero/look-1.jpg", "/categories/cat-jewellery.jpg", "/hero/look-4.jpg"],
    objectPosition: "50% 18%",
    colors: [
      { name: "Terracotta Rust", hex: "#9e3b24" },
      { name: "Antique Champagne", hex: "#d6b98c" },
    ],
    sizes: ["XS", "S", "M", "L", "Custom"],
    href: "/products/terracotta-zardozi-raw-silk-lehenga-set",
    isNew: true,
    description:
      "An heirloom bridal lehenga crafted in luminous handwoven raw silk, richly hand-embroidered with antique gold zardozi and resham florals and paired with a sunlit sheer organza dupatta.",
    fabric: "100% Pure Raw Silk Skirt & Blouse · Silk Organza Dupatta",
    craftsmanship: "Handcrafted Zardozi, Resham & Dabka Work (280+ artisan hours)",
  },
  {
    id: "prod-2",
    slug: "sage-embroidered-kurta-scalloped-sharara",
    designer: "Seema Gujral",
    title: "Sage Embroidered Kurta & Scalloped Sharara",
    segment: "Women",
    category: "Kurta Sets",
    occasion: "Mehendi",
    price: 1120,
    originalPrice: 1320,
    badge: "Ready To Ship",
    deliveryNote: "Ships in 48h",
    readyToShip: true,
    primaryImage: "/designers/seema-gujral.jpg",
    gallery: ["/designers/seema-gujral.jpg", "/hero/look-3.jpg", "/categories/cat-jewellery.jpg"],
    objectPosition: "50% 15%",
    colors: [
      { name: "Sage Pistachio", hex: "#8e9f87" },
      { name: "Blush Rose", hex: "#dfb9aa" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    href: "/products/sage-embroidered-kurta-scalloped-sharara",
    description:
      "Tailored sage-pistachio silk kurta adorned with tonal sequin and pearl artistry, elevated by flared sharara trousers and a contrasting blush-peach scalloped organza dupatta.",
    fabric: "Chanderi Silk Kurta & Sharara · Scalloped Organza Dupatta",
    craftsmanship: "Hand-embellished Sequins, Cutdana & Pearl Tassels",
  },
  {
    id: "prod-3",
    slug: "sculpted-champagne-metallic-saree-gown",
    designer: "Charu And Vasundhara",
    title: "Sculpted Champagne Metallic Saree Gown",
    segment: "Women",
    category: "Indo-Western",
    occasion: "Reception & Cocktail",
    price: 1490,
    badge: "New Season",
    deliveryNote: "Ships in 5 days",
    readyToShip: true,
    primaryImage: "/hero/look-2.jpg",
    gallery: ["/hero/look-2.jpg", "/hero/look-4.jpg", "/categories/cat-jewellery.jpg"],
    objectPosition: "50% 15%",
    colors: [
      { name: "Ivory Champagne", hex: "#e5dac8" },
      { name: "Burnished Bronze", hex: "#9d6a49" },
    ],
    sizes: ["XS", "S", "M", "L"],
    href: "/products/sculpted-champagne-metallic-saree-gown",
    isNew: true,
    description:
      "A modern architectural pre-draped saree gown featuring a boned corset bodice and fluid metallic-sheen pleats designed for effortless evening movement.",
    fabric: "Lurex Silk Georgette · Satin Crepe Lining",
    craftsmanship: "Structured Corsetry & Hand-Beaded Waist Belt",
  },
  {
    id: "prod-4",
    slug: "ivory-hand-embroidered-raw-silk-sherwani",
    designer: "Rohit Bal",
    title: "Ivory Hand-Embroidered Raw Silk Sherwani",
    segment: "Men",
    category: "Menswear",
    occasion: "Wedding",
    price: 1640,
    badge: "Bespoke Edit",
    deliveryNote: "Tailored Fit",
    primaryImage: "/categories/cat-menswear.jpg",
    gallery: ["/categories/cat-menswear.jpg", "/occasions/mehendi.jpg", "/occasions/roka.jpg"],
    objectPosition: "50% 15%",
    colors: [
      { name: "Ivory Gold", hex: "#ebe3d0" },
      { name: "Forest Emerald", hex: "#213830" },
    ],
    sizes: ["S", "M", "L", "XL", "42"],
    href: "/products/ivory-hand-embroidered-raw-silk-sherwani",
    description:
      "Regal ivory raw silk sherwani finished with delicate antique-gold botanical embroidery along the bandhgala collar, cuffs, and front placket, complete with a matching stole.",
    fabric: "Handloom Matka Raw Silk · Mulberry Silk Lining",
    craftsmanship: "Artisanal Tilla & Zardozi Embroidery",
  },
  {
    id: "prod-5",
    slug: "crimson-antique-gold-banarasi-silk-saree",
    designer: "Sabyasachi",
    title: "Crimson & Antique Gold Banarasi Silk Saree",
    segment: "Women",
    category: "Sarees",
    occasion: "Wedding",
    price: 2150,
    badge: "Heritage Weave",
    deliveryNote: "Ships in 48h",
    readyToShip: true,
    primaryImage: "/categories/cat-saree.jpg",
    gallery: ["/categories/cat-saree.jpg", "/categories/cat-jewellery.jpg", "/hero/look-1.jpg"],
    objectPosition: "50% 18%",
    colors: [
      { name: "Crimson Gold", hex: "#9a2a22" },
      { name: "Ochre Sand", hex: "#c89d66" },
    ],
    sizes: ["Free Size"],
    href: "/products/crimson-antique-gold-banarasi-silk-saree",
    isNew: true,
    description:
      "Handwoven in Varanasi using pure katan silk and real zari threads, featuring traditional floral jaal motifs and a richly woven heirloom pallu.",
    fabric: "100% Pure Katan Banarasi Silk · Unstitched Blouse Included",
    craftsmanship: "Traditional Kadwa Handloom Zari Weaving",
  },
  {
    id: "prod-6",
    slug: "botanical-ink-brush-organza-shirt-dress",
    designer: "Shahin Mannan",
    title: "Botanical Ink-Brush Organza Shirt Dress",
    segment: "Women",
    category: "Contemporary",
    occasion: "Roka",
    price: 420,
    originalPrice: 495,
    badge: "Ready To Ship",
    deliveryNote: "Express 24h",
    readyToShip: true,
    primaryImage: "/designers/shahin-mannan.jpg",
    gallery: ["/designers/shahin-mannan.jpg", "/designers/abraham-thakore.jpg"],
    objectPosition: "50% 14%",
    colors: [
      { name: "Ivory Ink", hex: "#f0ede6" },
      { name: "Obsidian", hex: "#1f1f1f" },
    ],
    sizes: ["XS", "S", "M", "L"],
    href: "/products/botanical-ink-brush-organza-shirt-dress",
    description:
      "Effortlessly relaxed cotton-silk midi shirt dress showcasing bold hand-painted ink-brush botanicals, crisp tailored collar, and concealed placket.",
    fabric: "Breathable Cotton-Silk Poplin",
    craftsmanship: "Hand-illustrated Botanical Print & French Seams",
  },
  {
    id: "prod-7",
    slug: "charcoal-emerald-zardozi-bandhgala-suit",
    designer: "Raghavendra Rathore",
    title: "Charcoal Emerald Zardozi Bandhgala Suit",
    segment: "Men",
    category: "Menswear",
    occasion: "Reception & Cocktail",
    price: 1290,
    badge: "Ready To Ship",
    deliveryNote: "Ships in 48h",
    readyToShip: true,
    primaryImage: "/categories/cat-menswear-detail.jpg",
    gallery: ["/categories/cat-menswear-detail.jpg", "/occasions/sangeet.jpg", "/occasions/haldi.jpg"],
    objectPosition: "50% 16%",
    colors: [
      { name: "Charcoal Emerald", hex: "#21342d" },
      { name: "Ivory Silk", hex: "#ede6d6" },
    ],
    sizes: ["38", "40", "42", "44"],
    href: "/products/charcoal-emerald-zardozi-bandhgala-suit",
    description:
      "Sharp architectural Jodhpur bandhgala tailored in deep charcoal-emerald raw silk, accented with hand-embroidered collar motifs and a silk pocket square.",
    fabric: "Textured Raw Silk · Bemberg Cupro Lining",
    craftsmanship: "Bespoke Savile-Inspired Cut & Collar Zardozi",
  },
  {
    id: "prod-8",
    slug: "crimson-noir-color-blocked-tunic-dress",
    designer: "Deepika Arora",
    title: "Crimson & Noir Color-Blocked Tunic Dress",
    segment: "Women",
    category: "Contemporary",
    occasion: "Sangeet",
    price: 380,
    badge: "Trending",
    deliveryNote: "Ships in 48h",
    readyToShip: true,
    primaryImage: "/designers/deepika-arora.jpg",
    gallery: ["/designers/deepika-arora.jpg", "/designers/shahin-mannan.jpg"],
    objectPosition: "50% 14%",
    colors: [
      { name: "Crimson Noir", hex: "#8e2022" },
      { name: "Jet Black", hex: "#1a1a1a" },
    ],
    sizes: ["XS", "S", "M", "L"],
    href: "/products/crimson-noir-color-blocked-tunic-dress",
    isNew: true,
    description:
      "Contemporary split-panel shirt tunic pairing bold crimson with jet black, detailed with delicate tonal stitch embroidery down the center seam.",
    fabric: "Lightweight Mercerized Cotton Satin",
    craftsmanship: "Precision Color-Blocking & Artisan Trim",
  },
];

export const GROOM_PRODUCTS: FashionProduct[] = [
  {
    id: "groom-1",
    slug: "champagne-safa-hand-embroidered-silk-sherwani",
    designer: "Sabyasachi",
    title: "Champagne Safa & Hand-Embroidered Silk Sherwani",
    segment: "Men",
    category: "Menswear",
    occasion: "Wedding",
    price: 2450,
    badge: "Royal Groom",
    deliveryNote: "Bespoke Fit",
    primaryImage: "/groom/groom-safa-sherwani.jpg",
    gallery: ["/groom/groom-safa-sherwani.jpg", "/categories/cat-menswear.jpg", "/occasions/roka.jpg"],
    objectPosition: "50% 12%",
    colors: [
      { name: "Champagne Ivory", hex: "#e6dbc6" },
      { name: "Antique Gold", hex: "#c3a36b" },
    ],
    sizes: ["38", "40", "42", "44", "Custom"],
    href: "/products/champagne-safa-hand-embroidered-silk-sherwani",
    isNew: true,
    description:
      "Signature royal wedding sherwani in champagne-ivory raw silk with all-over heritage flora embroidery, paired with a coordinated tissue stole, churidar, and matching safa.",
    fabric: "Handspun Raw Silk · Zari Tissue Stole",
    craftsmanship: "Heritage Marori & Antique Gold Zardozi",
  },
  {
    id: "groom-2",
    slug: "royal-maroon-velvet-zardozi-sherwani-set",
    designer: "Manish Malhotra",
    title: "Royal Maroon Velvet Zardozi Sherwani Set",
    segment: "Men",
    category: "Menswear",
    occasion: "Sangeet",
    price: 2180,
    originalPrice: 2490,
    badge: "Baraat Edit",
    deliveryNote: "Made to Order",
    primaryImage: "/groom/groom-maroon-sherwani.jpg",
    gallery: ["/groom/groom-maroon-sherwani.jpg", "/groom/groom-safa-sherwani.jpg"],
    objectPosition: "50% 14%",
    colors: [
      { name: "Royal Maroon", hex: "#6a141c" },
      { name: "Tissue Gold", hex: "#cbb07a" },
    ],
    sizes: ["38", "40", "42", "44", "Custom"],
    href: "/products/royal-maroon-velvet-zardozi-sherwani-set",
    description:
      "Sumptuous deep maroon silk-velvet sherwani framed with intricate antique gold zardozi borders along the placket, hem, and cuffs, draped with a sheer gold stole.",
    fabric: "Pure Silk Micro-Velvet · Raw Silk Trousers",
    craftsmanship: "Heirloom Gold Dabka & Resham Bordering",
  },
  {
    id: "groom-3",
    slug: "midnight-noir-velvet-jodhpuri-bandhgala",
    designer: "Raghavendra Rathore",
    title: "Midnight Noir Velvet Jodhpuri Bandhgala",
    segment: "Men",
    category: "Menswear",
    occasion: "Reception & Cocktail",
    price: 1590,
    badge: "Cocktail & Reception",
    deliveryNote: "Ships in 48h",
    readyToShip: true,
    primaryImage: "/groom/groom-midnight-achkan.jpg",
    gallery: ["/groom/groom-midnight-achkan.jpg", "/categories/cat-menswear-detail.jpg"],
    objectPosition: "50% 14%",
    colors: [
      { name: "Midnight Noir", hex: "#17171a" },
      { name: "Pewter Slate", hex: "#545861" },
    ],
    sizes: ["38", "40", "42", "44"],
    href: "/products/midnight-noir-velvet-jodhpuri-bandhgala",
    isNew: true,
    description:
      "Refined midnight-black velvet bandhgala achkan featuring tonal threadwork along the collar and hem, anchored by heritage pewter crest buttons.",
    fabric: "Italian Silk Velvet · Tailored Wool-Blend Trousers",
    craftsmanship: "Tonal Kashidakari Embroidery & Hand-Finished Buttons",
  },
  {
    id: "groom-4",
    slug: "ivory-raw-silk-embroidered-wedding-sherwani",
    designer: "Rohit Bal",
    title: "Ivory Raw Silk Embroidered Wedding Sherwani",
    segment: "Men",
    category: "Menswear",
    occasion: "Mehendi",
    price: 1890,
    badge: "Heritage Couture",
    deliveryNote: "Tailored Fit",
    primaryImage: "/occasions/mehendi.jpg",
    gallery: ["/occasions/mehendi.jpg", "/categories/cat-menswear.jpg"],
    objectPosition: "50% 15%",
    colors: [
      { name: "Ivory Cream", hex: "#efe7d6" },
      { name: "Burnished Gold", hex: "#b89558" },
    ],
    sizes: ["38", "40", "42", "44", "Custom"],
    href: "/products/ivory-raw-silk-embroidered-wedding-sherwani",
    description:
      "Classic daytime celebration sherwani tailored in warm ivory raw silk with fine gold-thread embroidery and matching handwoven dupatta.",
    fabric: "Pure Mulberry Raw Silk",
    craftsmanship: "Hand-embroidered Collar & Placket Motifs",
  },
  {
    id: "groom-5",
    slug: "emerald-gold-collar-zardozi-bandhgala",
    designer: "Tarun Tahiliani",
    title: "Emerald Gold-Collar Zardozi Bandhgala",
    segment: "Men",
    category: "Menswear",
    occasion: "Haldi",
    price: 1420,
    originalPrice: 1650,
    badge: "Ready To Ship",
    deliveryNote: "Ships in 48h",
    readyToShip: true,
    primaryImage: "/occasions/haldi.jpg",
    gallery: ["/occasions/haldi.jpg", "/categories/cat-menswear-detail.jpg"],
    objectPosition: "50% 16%",
    colors: [
      { name: "Charcoal Emerald", hex: "#21352d" },
      { name: "Antique Brass", hex: "#b5915a" },
    ],
    sizes: ["38", "40", "42", "44"],
    href: "/products/emerald-gold-collar-zardozi-bandhgala",
    description:
      "Crisp jewel-toned emerald bandhgala jacket featuring ornate gold zardozi collar detailing and matching pocket square for daytime or evening festivities.",
    fabric: "Handloom Tussar Raw Silk",
    craftsmanship: "Fine Zardozi Collar & Sleeve Trim",
  },
  {
    id: "groom-6",
    slug: "sandstone-ivory-heritage-sherwani-stole",
    designer: "Anita Dongre",
    title: "Sandstone Ivory Heritage Sherwani & Stole",
    segment: "Men",
    category: "Menswear",
    occasion: "Roka",
    price: 1740,
    badge: "Aza Exclusive",
    deliveryNote: "Ships in 5 days",
    readyToShip: true,
    primaryImage: "/occasions/roka.jpg",
    gallery: ["/occasions/roka.jpg", "/groom/groom-safa-sherwani.jpg"],
    objectPosition: "50% 14%",
    colors: [
      { name: "Sandstone Ivory", hex: "#e8decb" },
      { name: "Warm Bronze", hex: "#9c7850" },
    ],
    sizes: ["38", "40", "42", "44", "Custom"],
    href: "/products/sandstone-ivory-heritage-sherwani-stole",
    description:
      "Warm sandstone-ivory sherwani with tonal resham and gota patti accents, crafted for effortless elegance at Roka and intimate wedding ceremonies.",
    fabric: "Handwoven Chanderi & Raw Silk",
    craftsmanship: "Signature Gota Patti & Resham Detailing",
  },
];

export const KIDS_BANNER: KidsBannerData = {
  eyebrow: "Kids Festive Edit",
  title: "Little Royalty",
  description:
    "Lightweight silk kurta sets, soft-lined lehengas, and heirloom festive wear crafted for comfort.",
  image: "/hero/look-4.jpg",
  objectPosition: "50% 22%",
  ctaLabel: "Shop Kids Edit",
  ctaHref: "/products?segment=Kids",
};

export const KIDS_PRODUCTS: FashionProduct[] = [
  {
    id: "kids-1",
    slug: "junior-pastel-sage-embroidered-kurta-sharara",
    designer: "Little Luxury",
    title: "Junior Pastel Sage Embroidered Kurta & Sharara",
    segment: "Kids",
    category: "Kurta Sets",
    occasion: "Mehendi",
    price: 240,
    originalPrice: 285,
    badge: "Festive Kids",
    deliveryNote: "Ships in 48h",
    readyToShip: true,
    primaryImage: "/designers/Junior Pastel Sage Embroidered Kurta & Sharara.jpeg",
    gallery: [
      "/designers/Junior Pastel Sage Embroidered Kurta & Sharara.jpeg",
      "/designers/Girls Terracotta Organza Embroidered Lehenga.jpeg",
    ],
    objectPosition: "50% 15%",
    colors: [
      { name: "Sage Mint", hex: "#94a68e" },
      { name: "Blush Peach", hex: "#e5bfb0" },
    ],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-12Y"],
    href: "/products/junior-pastel-sage-embroidered-kurta-sharara",
    description:
      "Soft cotton-lined sage festive kurta and sharara set with gentle metallic thread embroidery and lightweight scalloped organza dupatta.",
    fabric: "Pure Mulmul Lining · Soft Chanderi Outer",
    craftsmanship: "Child-Safe Soft Thread & Pearl Embroidery",
  },
  {
    id: "kids-2",
    slug: "boys-ivory-gold-raw-silk-festive-sherwani-set",
    designer: "Mini Atelier",
    title: "Boys Ivory & Gold Raw Silk Festive Sherwani Set",
    segment: "Kids",
    category: "Menswear",
    occasion: "Wedding",
    price: 295,
    badge: "Bestseller",
    deliveryNote: "Ships in 48h",
    readyToShip: true,
    primaryImage: "/designers/Boys Ivory & Gold Raw Silk Festive Sherwani Set.jpeg",
    gallery: [
      "/designers/Boys Ivory & Gold Raw Silk Festive Sherwani Set.jpeg",
      "/designers/Boys Emerald Velvet Zardozi Bandhgala Set.jpeg",
    ],
    objectPosition: "50% 15%",
    colors: [
      { name: "Ivory Cream", hex: "#efe7d6" },
      { name: "Sandstone Gold", hex: "#c8a974" },
    ],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-12Y"],
    href: "/products/boys-ivory-gold-raw-silk-festive-sherwani-set",
    description:
      "Miniature heirloom sherwani tailored in breathable ivory silk with subtle antique-gold collar and placket embroidery plus elasticated trousers.",
    fabric: "Soft Silk Blend · Breathable Cotton Lining",
    craftsmanship: "Delicate Zari Border & Covered Silk Buttons",
  },
  {
    id: "kids-3",
    slug: "girls-terracotta-organza-embroidered-lehenga",
    designer: "Tiber Taber",
    title: "Girls Terracotta Organza Embroidered Lehenga",
    segment: "Kids",
    category: "Lehengas",
    occasion: "Haldi",
    price: 260,
    badge: "New Arrival",
    deliveryNote: "Soft Lining",
    readyToShip: true,
    primaryImage: "/designers/Girls Terracotta Organza Embroidered Lehenga.jpeg",
    gallery: [
      "/designers/Girls Terracotta Organza Embroidered Lehenga.jpeg",
      "/designers/Girls Champagne Sculpted Festive Drape Dress.jpeg",
    ],
    objectPosition: "50% 18%",
    colors: [
      { name: "Terracotta", hex: "#a6432a" },
      { name: "Champagne", hex: "#dcc5a1" },
    ],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-12Y"],
    href: "/products/girls-terracotta-organza-embroidered-lehenga",
    isNew: true,
    description:
      "Joyful twirl-worthy lehenga in warm terracotta silk with a featherlight gold-bordered organza dupatta and soft cotton inner lining.",
    fabric: "Silk Organza · Pure Cotton Voile Lining",
    craftsmanship: "Fine Gotta & Floral Resham Embroidery",
  },
  {
    id: "kids-4",
    slug: "boys-emerald-velvet-zardozi-bandhgala-set",
    designer: "Choti Kothi",
    title: "Boys Emerald Velvet Zardozi Bandhgala Set",
    segment: "Kids",
    category: "Menswear",
    occasion: "Sangeet",
    price: 275,
    originalPrice: 320,
    badge: "Ready To Ship",
    deliveryNote: "Ships in 48h",
    readyToShip: true,
    primaryImage: "/designers/Boys Emerald Velvet Zardozi Bandhgala Set.jpeg",
    gallery: [
      "/designers/Boys Emerald Velvet Zardozi Bandhgala Set.jpeg",
      "/designers/Boys Ivory & Gold Raw Silk Festive Sherwani Set.jpeg",
    ],
    objectPosition: "50% 16%",
    colors: [
      { name: "Forest Emerald", hex: "#213830" },
      { name: "Antique Gold", hex: "#b89558" },
    ],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-12Y"],
    href: "/products/boys-emerald-velvet-zardozi-bandhgala-set",
    description:
      "Dapper emerald bandhgala jacket crafted for young celebration-goers, finished with embroidered collar detailing and comfortable matching trousers.",
    fabric: "Soft Silk-Velvet Blend · Cotton Inner Lining",
    craftsmanship: "Lightweight Hand-Embroidered Collar Trim",
  },
  {
    id: "kids-5",
    slug: "girls-champagne-sculpted-festive-drape-dress",
    designer: "Aza Junior",
    title: "Girls Champagne Sculpted Festive Drape Dress",
    segment: "Kids",
    category: "Indo-Western",
    occasion: "Reception & Cocktail",
    price: 215,
    badge: "Aza Exclusive",
    deliveryNote: "Express 24h",
    readyToShip: true,
    primaryImage: "/designers/Girls Champagne Sculpted Festive Drape Dress.jpeg",
    gallery: [
      "/designers/Girls Champagne Sculpted Festive Drape Dress.jpeg",
      "/designers/Junior Pastel Sage Embroidered Kurta & Sharara.jpeg",
    ],
    objectPosition: "50% 15%",
    colors: [
      { name: "Ivory Champagne", hex: "#e7dccb" },
      { name: "Warm Sand", hex: "#c7b194" },
    ],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-12Y"],
    href: "/products/girls-champagne-sculpted-festive-drape-dress",
    description:
      "Pre-stitched champagne drape silhouette designed for fuss-free celebration comfort with delicate metallic border embroidery.",
    fabric: "Soft Georgette · Mulmul Comfort Lining",
    craftsmanship: "Pre-Pleated Drape & Subtle Pearl Trims",
  },
  {
    id: "kids-6",
    slug: "junior-royal-maroon-velvet-embroidered-sherwani",
    designer: "Biba Couture Jr.",
    title: "Junior Royal Maroon Velvet Embroidered Sherwani",
    segment: "Kids",
    category: "Menswear",
    occasion: "Wedding",
    price: 310,
    badge: "Wedding Edit",
    deliveryNote: "Ships in 5 days",
    primaryImage: "/designers/Junior Royal Maroon Velvet Embroidered Sherwani.jpeg",
    gallery: [
      "/designers/Junior Royal Maroon Velvet Embroidered Sherwani.jpeg",
      "/designers/Boys Ivory & Gold Raw Silk Festive Sherwani Set.jpeg",
    ],
    objectPosition: "50% 14%",
    colors: [
      { name: "Royal Maroon", hex: "#6a141c" },
      { name: "Tissue Gold", hex: "#cbb07a" },
    ],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-12Y"],
    href: "/products/junior-royal-maroon-velvet-embroidered-sherwani",
    description:
      "Regal maroon velvet festive sherwani for boys featuring antique gold borders and a featherlight tissue stole.",
    fabric: "Micro Silk-Velvet · Cotton Lining",
    craftsmanship: "Heritage Border Embroidery",
  },
];

const EXTRA_CATALOG_PRODUCTS: FashionProduct[] = [
  {
    id: "extra-1",
    slug: "hand-printed-monochrome-botanical-silk-tunic",
    designer: "Abraham And Thakore",
    title: "Hand-Printed Monochrome Botanical Silk Tunic",
    segment: "Women",
    category: "Contemporary",
    occasion: "Roka",
    price: 460,
    badge: "Designer Spotlight",
    deliveryNote: "Ships in 48h",
    readyToShip: true,
    primaryImage: "/designers/abraham-thakore.jpg",
    gallery: ["/designers/abraham-thakore.jpg", "/designers/shahin-mannan.jpg"],
    objectPosition: "50% 12%",
    colors: [
      { name: "Ivory Ink", hex: "#f0ede6" },
      { name: "Charcoal", hex: "#303030" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    href: "/products/hand-printed-monochrome-botanical-silk-tunic",
    isNew: true,
    description:
      "Crisp monochrome botanical tunic tailored in handloom linen-silk with signature minimalist line-art foliage motif.",
    fabric: "Handloom Linen-Silk",
    craftsmanship: "Artisanal Screen Printing & Tailored Collar",
  },
  {
    id: "extra-2",
    slug: "emerald-velvet-zardozi-embroidered-kurta-set",
    designer: "Sabyasachi",
    title: "Emerald Velvet Zardozi Embroidered Kurta Set",
    segment: "Women",
    category: "Kurta Sets",
    occasion: "Sangeet",
    price: 1380,
    badge: "Aza Exclusive",
    deliveryNote: "Made to Order",
    primaryImage: "/hero/look-3.jpg",
    gallery: ["/hero/look-3.jpg", "/categories/cat-jewellery.jpg"],
    objectPosition: "50% 16%",
    colors: [
      { name: "Forest Emerald", hex: "#1b3d2f" },
      { name: "Burnished Gold", hex: "#c39d5c" },
    ],
    sizes: ["XS", "S", "M", "L", "Custom"],
    href: "/products/emerald-velvet-zardozi-embroidered-kurta-set",
    description:
      "Deep forest-emerald silk velvet kurta enriched with ornate burnished gold zardozi sleeves and neckline embroidery.",
    fabric: "Pure Silk Velvet · Raw Silk Trousers",
    craftsmanship: "Intricate Zardozi & Tilla Needlecraft",
  },
  {
    id: "extra-3",
    slug: "uncut-polki-kundan-necklace-silk-potli-set",
    designer: "Anita Dongre",
    title: "Uncut Polki Kundan Necklace & Silk Potli Set",
    segment: "Jewellery & Accessories",
    category: "Jewellery & Potlis",
    occasion: "Wedding",
    price: 680,
    originalPrice: 790,
    badge: "Heirloom Edit",
    deliveryNote: "Ships in 48h",
    readyToShip: true,
    primaryImage: "/categories/cat-jewellery.jpg",
    gallery: ["/categories/cat-jewellery.jpg", "/categories/cat-saree.jpg"],
    objectPosition: "50% 30%",
    colors: [
      { name: "Champagne Gold", hex: "#d6be92" },
      { name: "Pearl Ivory", hex: "#f2ece1" },
    ],
    sizes: ["Free Size"],
    href: "/products/uncut-polki-kundan-necklace-silk-potli-set",
    isNew: true,
    description:
      "Handcrafted 22k gold-plated uncut polki kundan collar necklace and chandbali earrings curated alongside a zardozi champagne-silk potli clutch.",
    fabric: "22k Gold-Plated Silver Alloy · Raw Silk Potli",
    craftsmanship: "Traditional Bikaneri Jadau & Pearl Droplet Setting",
  },
  {
    id: "extra-4",
    slug: "dusk-colonnade-copper-ivory-couture-gown",
    designer: "Tarun Tahiliani",
    title: "Dusk Colonnade Copper & Ivory Couture Gown",
    segment: "Women",
    category: "Indo-Western",
    occasion: "Reception & Cocktail",
    price: 1920,
    badge: "Runway Edit",
    deliveryNote: "Made to Order",
    primaryImage: "/hero/look-4.jpg",
    gallery: ["/hero/look-4.jpg", "/hero/look-2.jpg"],
    objectPosition: "35% 20%",
    colors: [
      { name: "Burnished Bronze", hex: "#9d6a49" },
      { name: "Ivory Champagne", hex: "#e5dac8" },
    ],
    sizes: ["XS", "S", "M", "L", "Custom"],
    href: "/products/dusk-colonnade-copper-ivory-couture-gown",
    description:
      "Sweeping sculptural runway gown draped in liquid copper silk chiffon with a dramatic cape train and hand-pleated bodice.",
    fabric: "100% Pure Silk Chiffon & Crêpe",
    craftsmanship: "Artisanal Bias Draping & Hand-Pleating",
  },
];

export const ALL_PRODUCTS: FashionProduct[] = [
  ...TRENDING_PRODUCTS,
  ...GROOM_PRODUCTS,
  ...KIDS_PRODUCTS,
  ...EXTRA_CATALOG_PRODUCTS,
];

export function getProductBySlug(slug: string): FashionProduct | undefined {
  return ALL_PRODUCTS.find((product) => product.slug === slug);
}

export function getRelatedProducts(
  product: FashionProduct,
  limit = 4
): FashionProduct[] {
  const sameCategoryOrDesigner = ALL_PRODUCTS.filter(
    (item) =>
      item.id !== product.id &&
      (item.category === product.category ||
        item.designer === product.designer ||
        item.segment === product.segment)
  );
  const fallback = ALL_PRODUCTS.filter(
    (item) =>
      item.id !== product.id &&
      !sameCategoryOrDesigner.some((existing) => existing.id === item.id)
  );
  return [...sameCategoryOrDesigner, ...fallback].slice(0, limit);
}

export const ALL_SEGMENTS: ProductSegment[] = [
  "Women",
  "Men",
  "Kids",
  "Jewellery & Accessories",
];

export const ALL_CATEGORIES: ProductCategory[] = [
  "Lehengas",
  "Sarees",
  "Kurta Sets",
  "Indo-Western",
  "Menswear",
  "Contemporary",
  "Jewellery & Potlis",
];

export const ALL_OCCASIONS: ProductOccasion[] = [
  "Wedding",
  "Sangeet",
  "Reception & Cocktail",
  "Mehendi",
  "Roka",
  "Haldi",
];
