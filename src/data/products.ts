import type { Product, Category } from '../types'

const DESCRIPTIONS = [
  'Crafted from premium breathable fabric, this piece combines comfort with contemporary style. Perfect for both casual outings and semi-formal occasions.',
  'An exquisite blend of tradition and modernity. Made from sustainable, ethically-sourced fabrics with intricate detailing.',
  'This wardrobe essential features a modern cut designed for the fashion-forward individual. High-quality material that maintains its shape wash after wash.',
  'A timeless classic reimagined for today. Lightweight yet structured, transitions effortlessly from day to evening.',
  'Inspired by contemporary street style, this design fuses functionality with artistic expression. Premium quality for lasting wear.',
]

const CATEGORY_IMAGES: Record<Category, string[]> = {
  women: [
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1554412933-514a83d2f3c8?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1583744946564-b52ac1c389c8?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=400&h=500&fit=crop&q=80',
  ],
  men: [
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1578681994506-b8f463449011?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop&q=80',
  ],
  kids: [
    'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1472162072942-cd5147eb3902?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1560089000-7433a4ebbd64?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=400&h=500&fit=crop&q=80',
  ],
  beauty: [
    'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1631214524020-3c69b7d98a41?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1586495777744-4e6232bf2794?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=400&h=500&fit=crop&q=80',
  ],
  footwear: [
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1518894781321-630e638d0742?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=400&h=500&fit=crop&q=80',
  ],
  accessories: [
    'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1601121141461-9d6647bef0a4?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1590548784585-643d2b9f2925?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1573408301185-9519bf21d705?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1627123424574-724758594913?w=400&h=500&fit=crop&q=80',
  ],
  sport: [
    'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=500&fit=crop&q=80',
  ],
  sale: [
    'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=400&h=500&fit=crop&q=80',
    'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=400&h=500&fit=crop&q=80',
  ],
}

const BRANDS: Record<Category, string[]> = {
  women: ['Zara', 'H&M', 'Mango', 'Only', 'Vero Moda', 'Forever 21', 'W', 'Biba', 'AND'],
  men: ["Levi's", 'Allen Solly', 'Puma', 'Adidas', 'Max', 'H&M', 'Zara', 'US Polo', 'Jack & Jones'],
  kids: ['H&M', 'Max', 'Zara', 'Mothercare', 'United Colors of Benetton', 'Gini & Jony'],
  beauty: ['Nykaa', 'Lakme', 'MAC', 'Maybelline', 'Biotique', 'Forest Essentials', 'Kama Ayurveda'],
  footwear: ['Nike', 'Adidas', 'Puma', 'Metro', 'Bata', 'Steve Madden', 'FabIndia', 'Catwalk'],
  accessories: ['Lavie', 'Caprese', 'Hidesign', 'Fossil', 'Titan', 'Aurelia', 'W'],
  sport: ['Nike', 'Adidas', 'Puma', 'Under Armour', 'Reebok', 'Decathlon', 'Asics'],
  sale: ['Zara', 'H&M', "Levi's", 'Adidas', 'Nike', 'Mango', 'Only', 'Vero Moda'],
}

const NAMES: Record<Category, string[]> = {
  women: ['Floral Wrap Dress', 'Ribbed Crop Top', 'Pleated Midi Skirt', 'Wide Leg Palazzo', 'Linen Blazer Set', 'Ruched Mini Dress', 'Oversized Shirt Dress', 'Satin Slip Dress', 'Puff Sleeve Blouse', 'Cargo Wide Leg Pants'],
  men: ['Slim Fit Chinos', 'Linen Casual Shirt', 'Cargo Joggers', 'Quarter Zip Sweatshirt', 'Tailored Blazer', 'Drop Shoulder Tee', 'Denim Trucker Jacket', 'Oxford Button-Down', 'Relaxed Fit Jeans', 'Printed Resort Shirt'],
  kids: ['Printed Tee Set', 'Denim Dungaree', 'Floral Sundress', 'Cartoon Hoodie', 'Jogger Set', 'Tiered Skirt', 'Dinosaur Sweatshirt'],
  beauty: ['Matte Lipstick', 'Cushion Foundation', 'Eyeshadow Palette', 'Setting Spray', 'Highlighter Stick', 'Kajal Liner', 'Tinted Moisturiser', 'Glow Serum'],
  footwear: ['Chunky Platform Sneakers', 'Strappy Block Heels', 'Leather Chelsea Boots', 'Canvas Low-top', 'Slide Sandals', 'Combat Boots', 'Espadrille Wedges', 'Sport Runners'],
  accessories: ['Quilted Crossbody Bag', 'Gold Hoop Earrings', 'Silk Scarf', 'Leather Tote Bag', 'Stainless Steel Watch', 'Beaded Bracelet Set', 'Structured Satchel'],
  sport: ['Compression Leggings', 'Performance Polo', 'Training Shorts', 'Gym Duffle Bag', 'Running Shoes', 'Sports Bra', 'Cycling Jersey'],
  sale: ['Classic Denim Jacket', 'Floral Summer Dress', 'Vintage Graphic Tee', 'Slip-on Sneakers', 'Woven Crossbody', 'Linen Trousers'],
}

const MODIFIERS = ['Premium', 'Classic', 'Modern', 'Signature', 'Luxe', 'Essential', 'Relaxed', 'Tailored', 'Breezy', '']
const COLORS = ['#FF3F6C', '#14142B', '#F5F5F5', '#5E81AC', '#A3BE8C', '#EBCB8B', '#BF616A', '#D08770', '#B48EAD', '#88C0D0']
const SIZES_CLOTHING: Product['sizes'] = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
const SIZES_FOOTWEAR: Product['sizes'] = ['6', '7', '8', '9', '10', '11']

function seededRand(seed: number, max: number): number {
  const x = Math.sin(seed) * 10000
  return Math.floor((x - Math.floor(x)) * max)
}

let pid = 1

function generateProduct(cat: Category, index: number): Product {
  const seed = pid * 7 + index * 13
  const names = NAMES[cat]
  const baseName = names[seededRand(seed, names.length)]
  const modifier = MODIFIERS[seededRand(seed + 1, MODIFIERS.length)]
  const fullName = modifier ? `${baseName} — ${modifier}` : baseName

  const mrp = seededRand(seed + 2, 5000) + 799
  const discPct = seededRand(seed + 3, 65) + 10
  const price = Math.floor(mrp * (1 - discPct / 100))
  const rating = parseFloat((3.5 + (seededRand(seed + 4, 15)) / 10).toFixed(1))
  const reviewCount = seededRand(seed + 5, 8000) + 100
  const salesCount = seededRand(seed + 6, 12000) + 300

  const brands = BRANDS[cat]
  const imgs = CATEGORY_IMAGES[cat]
  const isFootwear = cat === 'footwear'

  const numColors = seededRand(seed + 7, 3) + 1
  const productColors = COLORS.slice(seededRand(seed + 8, 6), seededRand(seed + 8, 6) + numColors)

  const allSizes = isFootwear ? SIZES_FOOTWEAR : SIZES_CLOTHING
  const numSizes = seededRand(seed + 9, 4) + 2
  const startSize = seededRand(seed + 10, allSizes.length - numSizes)
  const productSizes = allSizes.slice(startSize, startSize + numSizes)

  const imageUrl = imgs[seededRand(seed + 12, imgs.length)]
  const imageUrl2 = imgs[seededRand(seed + 17, imgs.length)]

  return {
    id: pid++,
    name: fullName,
    brand: brands[seededRand(seed + 11, brands.length)],
    category: cat,
    emoji: imageUrl,
    price,
    mrp,
    discount: discPct,
    rating,
    reviewCount,
    salesCount,
    badge: discPct >= 55 ? 'sale' : index < 4 ? 'new' : seededRand(seed + 13, 10) > 7 ? 'hot' : null,
    isNew: index < 6,
    isBestSeller: seededRand(seed + 14, 10) > 5,
    isTrending: seededRand(seed + 15, 10) > 6,
    description: DESCRIPTIONS[seededRand(seed + 16, DESCRIPTIONS.length)],
    colors: productColors.length > 0 ? productColors : ['#14142B'],
    sizes: productSizes,
    images: [imageUrl, imageUrl2],
    specifications: {
      Material: ['Cotton', 'Polyester', 'Linen', 'Rayon', 'Silk', 'Wool'][seededRand(seed + 18, 6)],
      Fit: ['Regular Fit', 'Slim Fit', 'Relaxed Fit', 'Oversized'][seededRand(seed + 19, 4)],
      'Country of Origin': 'India',
      'Care Instructions': 'Machine wash cold, Do not tumble dry',
      'Return Policy': '30-day easy return',
    },
    inStock: seededRand(seed + 20, 10) > 1,
  }
}

const CATEGORIES: Category[] = ['women', 'men', 'kids', 'beauty', 'footwear', 'accessories', 'sport', 'sale']
const PRODUCTS_PER_CAT = 28

export const ALL_PRODUCTS: Product[] = CATEGORIES.flatMap(cat =>
  Array.from({ length: PRODUCTS_PER_CAT }, (_, i) => generateProduct(cat, i))
)

export const getProductById = (id: number): Product | undefined =>
  ALL_PRODUCTS.find(p => p.id === id)

export const getProductsByCategory = (cat: Category | 'all'): Product[] =>
  cat === 'all' ? ALL_PRODUCTS : ALL_PRODUCTS.filter(p => p.category === cat)

export const getTrending = (limit = 8): Product[] =>
  ALL_PRODUCTS.filter(p => p.isTrending).slice(0, limit)

export const getNewArrivals = (limit = 8): Product[] =>
  ALL_PRODUCTS.filter(p => p.isNew).slice(0, limit)

export const getBestSellers = (limit = 8): Product[] =>
  ALL_PRODUCTS.filter(p => p.isBestSeller).slice(0, limit)

export const getFlashSale = (limit = 10): Product[] =>
  ALL_PRODUCTS.filter(p => p.discount >= 40).slice(0, limit)

export const getSimilarProducts = (product: Product, limit = 4): Product[] =>
  ALL_PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, limit)

export const searchProducts = (query: string): Product[] => {
  const q = query.toLowerCase()
  return ALL_PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.brand.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q)
  )
}

export const BRAND_LIST = [
  { name: 'Zara', initials: 'Z', bg: '#000', color: '#fff' },
  { name: 'H&M', initials: 'H&M', bg: '#E50010', color: '#fff' },
  { name: "Levi's", initials: 'LV', bg: '#C41230', color: '#fff' },
  { name: 'Nike', initials: 'NK', bg: '#111', color: '#fff' },
  { name: 'Adidas', initials: 'AD', bg: '#000', color: '#fff' },
  { name: 'Puma', initials: 'PM', bg: '#E51B24', color: '#fff' },
  { name: 'Mango', initials: 'MG', bg: '#A8683A', color: '#fff' },
  { name: 'Fabindia', initials: 'FI', bg: '#8B4513', color: '#fff' },
  { name: 'Only', initials: 'ON', bg: '#333', color: '#fff' },
  { name: 'Biba', initials: 'BB', bg: '#C9171E', color: '#fff' },
]

export const TESTIMONIALS = [
  { text: 'Absolutely love the quality! My Zara dress arrived in perfect condition within 2 days. Will definitely shop again!', author: 'Priya Menon', city: 'Mumbai', rating: 5, avatar: 'PM' },
  { text: 'ShopVerse has completely changed how I shop online. The curation is spot-on and returns are hassle-free. 10/10!', author: 'Aditya Kapoor', city: 'Delhi', rating: 5, avatar: 'AK' },
  { text: 'Found my dream wedding outfit here! The ethnic wear collection is stunning. Got compliments all night!', author: 'Sneha Reddy', city: 'Bangalore', rating: 5, avatar: 'SR' },
  { text: 'As a busy professional, I rely on ShopVerse for workwear. Quality is consistently excellent.', author: 'Karan Malhotra', city: 'Pune', rating: 4, avatar: 'KM' },
  { text: "The kids section is amazing! Found beautiful outfits at reasonable prices. Quality is superb.", author: 'Divya Nair', city: 'Chennai', rating: 5, avatar: 'DN' },
  { text: 'First-time buyer and I was blown away. All 3 dresses fit perfectly. ShopVerse has a loyal customer!', author: 'Ananya Singh', city: 'Hyderabad', rating: 5, avatar: 'AS' },
]

export const OFFER_BANNERS = [
  { tag: "Women's Edit", title: 'Up to 70% Off', sub: 'On top international brands', emoji: '👗', cta: 'Shop Now', category: 'women' },
  { tag: 'New Arrivals', title: "Summer '25 Collection", sub: 'Fresh drops every Tuesday', emoji: '✨', cta: 'Explore', category: 'all' },
  { tag: 'Flash Deal', title: 'Footwear Fiesta', sub: 'Up to 60% off Nike & Adidas', emoji: '👟', cta: 'Grab Now', category: 'footwear' },
]