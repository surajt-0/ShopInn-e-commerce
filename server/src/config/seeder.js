const mongoose = require('mongoose');
const dotenv = require('dotenv');
const colors = require('colors');
const bcrypt = require('bcryptjs');

const path = require('path');
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const User = require('../models/User');
const Product = require('../models/Product');

mongoose.connect(process.env.MONGO_URI);

const users = [
  {
    name: 'Admin User',
    email: 'admin@shopinn.in',
    password: 'Admin@123',
    role: 'admin',
    phone: '9876543210',
  },
  {
    name: 'Suraj T',
    email: 'user@shopinn.in',
    password: 'User@123',
    role: 'user',
    phone: '9876543211',
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// 20 REAL PRODUCTS with real images + prices
// ─────────────────────────────────────────────────────────────────────────────
const products = [
  {
    name: 'Apple iPhone 15 Pro Max 256GB Natural Titanium',
    slug: 'apple-iphone-15-pro-max-256gb-natural-titanium',
    description: 'Powered by the A17 Pro chip, the iPhone 15 Pro Max delivers console-quality gaming and pro-level photography. Titanium design, 48MP main camera with 5x optical zoom, USB-C with USB 3 speeds.',
    price: 134900, originalPrice: 159900,
    category: 'Electronics', subcategory: 'Smartphones', brand: 'Apple', stock: 48,
    images: [
      { url: 'https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-15-pro-finish-select-202309-6-7inch-naturaltitanium?wid=800&hei=800&fmt=jpeg&qlt=90', public_id: 'iphone15pro_1' },
      { url: 'https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-15-pro-finish-select-202309-6-7inch-bluetitanium?wid=800&hei=800&fmt=jpeg&qlt=90', public_id: 'iphone15pro_2' },
    ],
    ratings: 4.8, numReviews: 1240, isFeatured: true, badge: 'bestseller',
    specifications: [
      { key: 'Chip', value: 'A17 Pro' }, { key: 'Display', value: '6.7" Super Retina XDR OLED' },
      { key: 'Camera', value: '48MP + 12MP + 12MP 5x Telephoto' }, { key: 'Battery', value: '4422 mAh, 29 hrs video' },
      { key: 'Storage', value: '256 GB' }, { key: 'OS', value: 'iOS 17' },
    ],
    tags: ['iphone', 'apple', 'smartphone', '5g', 'flagship', 'ios'],
  },
  {
    name: 'Samsung Galaxy S24 Ultra 12GB/256GB Titanium Black',
    slug: 'samsung-galaxy-s24-ultra-256gb-titanium-black',
    description: 'Galaxy S24 Ultra — Snapdragon 8 Gen 3, 200MP camera, integrated S Pen, and Galaxy AI. Circle to Search, Live Translate, and Note Assist redefine smartphone intelligence.',
    price: 124999, originalPrice: 134999,
    category: 'Electronics', subcategory: 'Smartphones', brand: 'Samsung', stock: 65,
    images: [
      { url: 'https://images.samsung.com/in/smartphones/galaxy-s24-ultra/images/galaxy-s24-ultra-highlights-color-titaniumblack.jpg', public_id: 's24ultra_1' },
    ],
    ratings: 4.7, numReviews: 892, isFeatured: true, badge: 'new',
    specifications: [
      { key: 'Processor', value: 'Snapdragon 8 Gen 3' }, { key: 'RAM', value: '12 GB' },
      { key: 'Display', value: '6.8" QHD+ AMOLED 2X 120Hz' }, { key: 'Camera', value: '200MP + 12MP + 10MP + 50MP' },
      { key: 'Battery', value: '5000 mAh, 45W' }, { key: 'Storage', value: '256 GB UFS 4.0' },
    ],
    tags: ['samsung', 'galaxy', 's24', 'android', 'spen', 'flagship'],
  },
  {
    name: 'Sony WH-1000XM5 Wireless Noise-Cancelling Headphones',
    slug: 'sony-wh-1000xm5-wireless-headphones',
    description: 'Industry-leading noise cancellation. Two processors, eight microphones, 30-hour battery, Multipoint connection, and crystal-clear hands-free calling. The gold standard for headphones.',
    price: 24990, originalPrice: 34990,
    category: 'Electronics', subcategory: 'Audio', brand: 'Sony', stock: 120,
    images: [
      { url: 'https://www.sony.co.in/image/5d02da5df552836db8bb2f9c5b853c66?fmt=pjpeg&wid=800&bgcolor=FFFFFF', public_id: 'xm5_1' },
    ],
    ratings: 4.9, numReviews: 2310, isFeatured: true, badge: 'bestseller',
    specifications: [
      { key: 'Driver', value: '30mm dome' }, { key: 'Frequency', value: '4 Hz – 40,000 Hz' },
      { key: 'Battery Life', value: '30 hours ANC on' }, { key: 'Charging', value: 'USB-C, 3 min = 3 hrs' },
      { key: 'Bluetooth', value: '5.2, Multipoint (2 devices)' }, { key: 'Weight', value: '250 g' },
    ],
    tags: ['sony', 'headphones', 'anc', 'wireless', 'noise cancelling', 'audio'],
  },
  {
    name: 'Apple MacBook Air 15" M3 Chip 8GB/256GB Midnight',
    slug: 'apple-macbook-air-15-m3-8gb-256gb-midnight',
    description: 'World\'s best thin and light laptop. M3 chip with 8-core CPU, 10-core GPU, stunning Liquid Retina display, and up to 18 hours battery. Fanless, silent, and blindingly fast.',
    price: 129900, originalPrice: 134900,
    category: 'Electronics', subcategory: 'Laptops', brand: 'Apple', stock: 30,
    images: [
      { url: 'https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/macbook-air-midnight-select-20220606?wid=800&hei=800&fmt=jpeg&qlt=90', public_id: 'mba15_1' },
    ],
    ratings: 4.8, numReviews: 542, isFeatured: true, badge: 'deal',
    specifications: [
      { key: 'Chip', value: 'Apple M3 (8-core CPU, 10-core GPU)' }, { key: 'Memory', value: '8 GB unified' },
      { key: 'Storage', value: '256 GB SSD' }, { key: 'Display', value: '15.3" Liquid Retina 2880x1864' },
      { key: 'Battery', value: '18 hours, MagSafe 3' }, { key: 'Weight', value: '1.51 kg' },
    ],
    tags: ['apple', 'macbook', 'laptop', 'm3', 'macos', 'thin light'],
  },
  {
    name: 'PlayStation 5 Slim Disc Edition Console',
    slug: 'playstation-5-slim-disc-edition',
    description: 'More compact PS5 with custom SSD, haptic feedback DualSense controller, ray tracing, and 4K gaming. Includes Astro\'s Playroom. Experience the future of gaming.',
    price: 54990, originalPrice: 54990,
    category: 'Electronics', subcategory: 'Gaming', brand: 'Sony', stock: 25,
    images: [
      { url: 'https://gmedia.playstation.com/is/image/SIEPDC/ps5-slim-product-thumbnail-01-en-14sep23?$native--t$', public_id: 'ps5slim_1' },
    ],
    ratings: 4.9, numReviews: 4521, isFeatured: true, badge: 'bestseller',
    specifications: [
      { key: 'CPU', value: 'AMD Zen 2, 8-core @ 3.5GHz' }, { key: 'GPU', value: 'AMD RDNA 2, 10.28 TFLOPS' },
      { key: 'RAM', value: '16 GB GDDR6' }, { key: 'Storage', value: '1 TB Custom NVMe SSD' },
      { key: 'Optical', value: 'Ultra HD Blu-ray' }, { key: 'Resolution', value: 'Up to 8K' },
    ],
    tags: ['playstation', 'ps5', 'gaming', 'console', 'sony', '4k'],
  },
  {
    name: 'OnePlus 12 5G 16GB/512GB Silky Black',
    slug: 'oneplus-12-5g-16gb-512gb-silky-black',
    description: 'Snapdragon 8 Gen 3, 50MP Hasselblad camera system, 100W SUPERVOOC charging (0-100% in 26 min), and 6.82" LTPO AMOLED 4500 nits display. The true flagship killer.',
    price: 64999, originalPrice: 74999,
    category: 'Electronics', subcategory: 'Smartphones', brand: 'OnePlus', stock: 80,
    images: [
      { url: 'https://image01.oneplus.net/ebp/202312/12/1-m00-52-57-rb8bwgv6cniabzpnaaenf6hfqbc989.png', public_id: 'op12_1' },
    ],
    ratings: 4.7, numReviews: 984, isFeatured: true, badge: 'new',
    specifications: [
      { key: 'Processor', value: 'Snapdragon 8 Gen 3' }, { key: 'RAM', value: '16 GB LPDDR5X' },
      { key: 'Display', value: '6.82" LTPO AMOLED 1-120Hz 4500 nits' },
      { key: 'Camera', value: '50MP Hasselblad + 48MP UW + 64MP Periscope' },
      { key: 'Battery', value: '5400 mAh, 100W SUPERVOOC' }, { key: 'Storage', value: '512 GB UFS 4.0' },
    ],
    tags: ['oneplus', 'snapdragon', '5g', 'flagship', 'hasselblad', 'fast charging'],
  },
  {
    name: 'Samsung Galaxy Watch 6 Classic 47mm Black',
    slug: 'samsung-galaxy-watch-6-classic-47mm-black',
    description: 'Iconic rotating bezel, premium stainless-steel body, advanced health tracking — ECG, blood pressure, body composition — and Wear OS 4 with Samsung One UI Watch 5.',
    price: 34999, originalPrice: 44999,
    category: 'Electronics', subcategory: 'Wearables', brand: 'Samsung', stock: 60,
    images: [
      { url: 'https://images.samsung.com/in/smartphones/galaxy-watch6-classic/images/galaxy-watch6-classic-highlights-kv-black.jpg', public_id: 'gw6_1' },
    ],
    ratings: 4.6, numReviews: 890, isFeatured: false, badge: 'deal',
    specifications: [
      { key: 'Display', value: '1.5" Super AMOLED 480x480' }, { key: 'Battery', value: '425 mAh, 40 hrs' },
      { key: 'Water Resistance', value: '5ATM + IP68' }, { key: 'Health', value: 'ECG, BP, BioActive Sensor' },
    ],
    tags: ['samsung', 'watch', 'smartwatch', 'wearable', 'health'],
  },
  {
    name: 'Dell XPS 15 9530 Core i7 32GB/1TB OLED Touch',
    slug: 'dell-xps-15-9530-i7-32gb-1tb-oled',
    description: '15.6" 3.5K OLED touchscreen, Intel Core i7-13700H, NVIDIA RTX 4060 8GB, 32GB DDR5. Premium performance for video editors, designers and developers.',
    price: 149999, originalPrice: 199999,
    category: 'Electronics', subcategory: 'Laptops', brand: 'Dell', stock: 18,
    images: [
      { url: 'https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/xps-notebooks/xps-15-9530/media-gallery/laptop-xps-15-9530-black-gallery-2.psd?fmt=pjpg&pscan=auto&scl=1&hei=800&wid=800', public_id: 'xps15_1' },
    ],
    ratings: 4.7, numReviews: 512, isFeatured: true, badge: 'deal',
    specifications: [
      { key: 'Processor', value: 'Intel Core i7-13700H' }, { key: 'RAM', value: '32 GB DDR5' },
      { key: 'GPU', value: 'NVIDIA RTX 4060 8GB' }, { key: 'Display', value: '15.6" 3.5K OLED Touch 120Hz' },
      { key: 'Storage', value: '1 TB PCIe 4 NVMe' }, { key: 'Weight', value: '1.86 kg' },
    ],
    tags: ['dell', 'xps', 'laptop', 'oled', 'rtx4060', 'creator'],
  },
  {
    name: "boAt Airdopes 141 Bluetooth TWS Earbuds",
    slug: 'boat-airdopes-141-tws-earbuds',
    description: '42-hour total playback, BEAST™ mode 60ms low-latency for gaming, ENx™ ENC for clear calls, IPX4 water resistance. India\'s #1 TWS under ₹1,000.',
    price: 999, originalPrice: 2990,
    category: 'Electronics', subcategory: 'Audio', brand: 'boAt', stock: 500,
    images: [
      { url: 'https://www.boat-lifestyle.com/cdn/shop/files/Airdopes141_Active_Black_1.jpg?v=1688992024&width=800', public_id: 'airdopes141_1' },
    ],
    ratings: 4.2, numReviews: 15320, isFeatured: false, badge: 'deal',
    specifications: [
      { key: 'Driver', value: '6mm dynamic' }, { key: 'Playback', value: '42 hours total' },
      { key: 'Bluetooth', value: '5.3' }, { key: 'Latency', value: '60ms BEAST mode' },
    ],
    tags: ['boat', 'earbuds', 'tws', 'wireless', 'gaming', 'budget'],
  },
  {
    name: "Levi's 511 Slim Fit Jeans Dark Blue Stonewash",
    slug: 'levis-511-slim-fit-jeans-dark-blue',
    description: 'The iconic Levi\'s 511 slim — cut close from hip to ankle. 98% cotton stretch denim for all-day comfort. A timeless wardrobe staple that works for work or weekends.',
    price: 2799, originalPrice: 3999,
    category: 'Fashion', subcategory: "Men's Jeans", brand: "Levi's", stock: 200,
    images: [
      { url: 'https://lsco.scene7.com/is/image/lsco/045110208-front-pdp?fmt=jpeg&qlt=70&resMode=sharp2&op_usm=0.6,0.6,8&wid=800&hei=800', public_id: 'levis511_1' },
      { url: 'https://lsco.scene7.com/is/image/lsco/045110208-back-pdp?fmt=jpeg&qlt=70&resMode=sharp2&op_usm=0.6,0.6,8&wid=800&hei=800', public_id: 'levis511_2' },
    ],
    ratings: 4.5, numReviews: 3210, isFeatured: true, badge: 'bestseller',
    specifications: [
      { key: 'Fit', value: 'Slim' }, { key: 'Fabric', value: '98% Cotton, 2% Elastane' },
      { key: 'Wash', value: 'Dark Blue Stonewash' }, { key: 'Rise', value: 'Mid rise' },
    ],
    tags: ['levis', 'jeans', 'slim fit', 'denim', 'fashion', 'men'],
  },
  {
    name: "Nike Air Max 270 React Men's Running Shoes",
    slug: 'nike-air-max-270-react-mens',
    description: 'Nike Air Max 270 + React foam = supremely soft ride with lightweight energy return. Mesh upper, Continental sole. Maximum comfort for running and casual wear.',
    price: 10995, originalPrice: 13495,
    category: 'Sports', subcategory: 'Running Shoes', brand: 'Nike', stock: 150,
    images: [
      { url: 'https://static.nike.com/a/images/t_PDP_1280_v1/f_auto,q_auto:eco/i1-665455a5-45de-40fb-945f-c1852b82400d/air-max-270-react-shoes-wl9WGV.png', public_id: 'airmax270_1' },
    ],
    ratings: 4.6, numReviews: 1820, isFeatured: false, badge: 'new',
    specifications: [
      { key: 'Upper', value: 'Mesh + synthetic overlays' }, { key: 'Midsole', value: 'React foam + Air Max 270' },
      { key: 'Weight', value: '298g approx.' }, { key: 'Drop', value: '10mm' },
    ],
    tags: ['nike', 'airmax', 'running', 'shoes', 'sneakers', 'sports'],
  },
  {
    name: 'Instant Pot Duo 7-in-1 Electric Pressure Cooker 6L',
    slug: 'instant-pot-duo-7in1-pressure-cooker-6l',
    description: 'Replace 7 appliances in one pot: pressure cooker, slow cooker, rice cooker, steamer, sauté, yogurt maker, and food warmer. Cook up to 70% faster.',
    price: 7499, originalPrice: 9999,
    category: 'Home & Kitchen', subcategory: 'Kitchen Appliances', brand: 'Instant Pot', stock: 90,
    images: [
      { url: 'https://www.instantpot.com/wp-content/uploads/2021/10/Duo-7-in-1-6-quart.png', public_id: 'instantpot_1' },
    ],
    ratings: 4.7, numReviews: 5640, isFeatured: false, badge: 'bestseller',
    specifications: [
      { key: 'Capacity', value: '6 Litres' }, { key: 'Functions', value: '7-in-1' },
      { key: 'Power', value: '1000W' }, { key: 'Programmes', value: '14 smart programmes' },
    ],
    tags: ['instant pot', 'pressure cooker', 'kitchen', 'cooking', 'home'],
  },
  {
    name: 'Atomic Habits by James Clear — Paperback',
    slug: 'atomic-habits-james-clear-paperback',
    description: '#1 NYT bestseller. Proven framework for getting 1% better every day. James Clear uses psychology and neuroscience to teach you how to build good habits and break bad ones permanently.',
    price: 399, originalPrice: 599,
    category: 'Books', subcategory: 'Self-Help', brand: 'Penguin Random House', stock: 300,
    images: [
      { url: 'https://m.media-amazon.com/images/I/81wgcld4wxL._SL1500_.jpg', public_id: 'atomichabits_1' },
    ],
    ratings: 4.8, numReviews: 42100, isFeatured: false, badge: 'bestseller',
    specifications: [
      { key: 'Author', value: 'James Clear' }, { key: 'Pages', value: '320' },
      { key: 'Publisher', value: 'Penguin Random House' }, { key: 'Format', value: 'Paperback' },
    ],
    tags: ['books', 'self-help', 'habits', 'productivity', 'james clear'],
  },
  {
    name: "L'Oréal Paris Revitalift 2.5% Pure Retinol Serum 30ml",
    slug: 'loreal-revitalift-retinol-serum-30ml',
    description: 'Highest-concentration Retinol serum available without prescription. Visibly reduces wrinkles and firms skin overnight. Works with Hyaluronic Acid for deep hydration.',
    price: 1199, originalPrice: 1699,
    category: 'Beauty', subcategory: 'Serums', brand: "L'Oréal Paris", stock: 180,
    images: [
      { url: 'https://www.loreal-paris.in/medias/51e9db64-5bc1-48e4-97a8-7cb06e20a9fb.png?context=bWFzdGVyfHJvb3R8MTMyNzgyfGltYWdlL3BuZ3xhRFUwTDJoa01DOHhOakl5TXpFd05EWTJORGN6TlRjMkxuQnVad3wxMGQzNWVlMTIxNzdmMzNiODc2YTViZjkxMGU5MTY3MTk5Y2M3ZTJhN2Q5YWY5M2UzOWQ3ZGYxNTU1YTdjZTVk&wid=800', public_id: 'revitalift_1' },
    ],
    ratings: 4.4, numReviews: 2780, isFeatured: false, badge: 'deal',
    specifications: [
      { key: 'Key Ingredient', value: '2.5% Pure Retinol + Hyaluronic Acid' }, { key: 'Volume', value: '30 ml' },
      { key: 'Skin Type', value: 'All skin types' }, { key: 'Use', value: 'Night serum' },
    ],
    tags: ['loreal', 'serum', 'retinol', 'skincare', 'beauty', 'anti-ageing'],
  },
  {
    name: 'Dyson V15 Detect Absolute Cordless Vacuum Cleaner',
    slug: 'dyson-v15-detect-absolute-cordless-vacuum',
    description: 'Laser reveals invisible dust. Piezo-sensor counts particles and displays data on LCD screen. 60 minutes fade-free power, HEPA filtration, and up to 240 AW suction.',
    price: 62900, originalPrice: 75900,
    category: 'Home & Kitchen', subcategory: 'Vacuum Cleaners', brand: 'Dyson', stock: 22,
    images: [
      { url: 'https://dyson-h.assetsadobe2.com/is/image/content/dam/dyson/products/vacuum-cleaners/sticks/dyson-v15-detect-absolute/nz/453702-01.png?$responsive$&cropPathE=mobile&fit=stretch,1&wid=800', public_id: 'dysonv15_1' },
    ],
    ratings: 4.8, numReviews: 1102, isFeatured: false, badge: '',
    specifications: [
      { key: 'Suction', value: '240 AW max' }, { key: 'Run time', value: 'Up to 60 min' },
      { key: 'Filter', value: 'Whole-machine HEPA' }, { key: 'Weight', value: '3.1 kg' },
    ],
    tags: ['dyson', 'vacuum', 'cordless', 'home', 'cleaning', 'v15'],
  },
  {
    name: 'LEGO Technic Bugatti Chiron 42083 (3599 Pieces)',
    slug: 'lego-technic-bugatti-chiron-42083',
    description: '1:8 scale Bugatti Chiron LEGO Technic with working W16 engine, 8-speed gearbox, and adjustable rear spoiler. 3599 pieces for ages 16+. The ultimate collector set.',
    price: 29999, originalPrice: 34999,
    category: 'Toys', subcategory: 'Building Sets', brand: 'LEGO', stock: 35,
    images: [
      { url: 'https://www.lego.com/cdn/cs/set/assets/blt9e4d9f8ebedc3eb4/42083_alt1.jpg?fit=bounds&format=jpg&quality=80&width=800&height=800&dpr=1', public_id: 'legobugatti_1' },
    ],
    ratings: 4.9, numReviews: 2450, isFeatured: false, badge: 'bestseller',
    specifications: [
      { key: 'Pieces', value: '3599' }, { key: 'Age', value: '16+' },
      { key: 'Dimensions', value: '14×55×25 cm built' }, { key: 'Theme', value: 'LEGO Technic' },
    ],
    tags: ['lego', 'technic', 'bugatti', 'toys', 'building', 'collector'],
  },
  {
    name: 'Fitbit Charge 6 Advanced Fitness Tracker Black',
    slug: 'fitbit-charge-6-fitness-tracker-black',
    description: 'Built-in GPS, Google Maps & YouTube Music, ECG, SpO2, AFib detection, skin temperature, 7-day battery, 50m swim-proof. The most advanced Fitbit tracker ever.',
    price: 14999, originalPrice: 17999,
    category: 'Health', subcategory: 'Fitness Trackers', brand: 'Fitbit', stock: 75,
    images: [
      { url: 'https://www.fitbit.com/global/content/assets/images/product/charge6/product-color-carousel/charge6-color-black-2up.png', public_id: 'fitbit_1' },
    ],
    ratings: 4.5, numReviews: 3210, isFeatured: false, badge: 'new',
    specifications: [
      { key: 'GPS', value: 'Built-in GPS + GLONASS' }, { key: 'Battery', value: 'Up to 7 days' },
      { key: 'Water Resistance', value: '50m swim-proof' }, { key: 'Health', value: 'ECG, SpO2, HRV, AFib' },
    ],
    tags: ['fitbit', 'fitness tracker', 'health', 'wearable', 'ecg', 'gps'],
  },
  {
    name: "Adidas Ultraboost 23 Men's Running Shoes Core Black",
    slug: 'adidas-ultraboost-23-mens-core-black',
    description: 'Primeknit+ upper, full-length BOOST midsole, and Continental Rubber outsole. Go the distance in the most comfortable running shoe adidas has ever made.',
    price: 16999, originalPrice: 19999,
    category: 'Sports', subcategory: 'Running Shoes', brand: 'Adidas', stock: 110,
    images: [
      { url: 'https://assets.adidas.com/images/h_840,f_auto,q_auto,fl_lossy,c_fill,g_auto/0db3b6de3e3a48d6b900af730101c059_9366/Ultraboost_23_Shoes_Black_HQ8596_01_standard.jpg', public_id: 'ub23_1' },
    ],
    ratings: 4.6, numReviews: 2140, isFeatured: true, badge: 'bestseller',
    specifications: [
      { key: 'Upper', value: 'Primeknit+' }, { key: 'Midsole', value: 'Full-length BOOST' },
      { key: 'Outsole', value: 'Continental Rubber' }, { key: 'Drop', value: '10mm' },
    ],
    tags: ['adidas', 'ultraboost', 'running', 'shoes', 'boost', 'sports'],
  },
  {
    name: 'Nescafé Gold Blend Instant Coffee 200g Tin',
    slug: 'nescafe-gold-blend-instant-coffee-200g',
    description: 'Mountain-grown Arabica & Robusta blend. 2-step roasting creates a smooth, sophisticated taste with rich aroma. NMR purity tested. Perfect cup every time.',
    price: 699, originalPrice: 799,
    category: 'Grocery', subcategory: 'Coffee & Tea', brand: 'Nescafé', stock: 400,
    images: [
      { url: 'https://www.nescafe.com/gb/sites/default/files/2021-01/Gold-Blend-Instant-Coffee-200g.png', public_id: 'nescafe_1' },
    ],
    ratings: 4.5, numReviews: 8920, isFeatured: false, badge: '',
    specifications: [
      { key: 'Type', value: 'Instant Coffee' }, { key: 'Weight', value: '200 g' },
      { key: 'Beans', value: 'Arabica & Robusta blend' }, { key: 'Roast', value: 'Medium-dark' },
    ],
    tags: ['nescafe', 'coffee', 'instant', 'grocery', 'beverages'],
  },
  // ─────────────────────────────────────────────────────────────────────────
  // DUMMY PRODUCTS (21–50) — placeholder images, realistic data
  // ─────────────────────────────────────────────────────────────────────────
  { name: 'Realme Narzo 60 Pro 5G 8GB/128GB', slug: 'realme-narzo-60-pro-5g', description: 'MediaTek Dimensity 7050, 67W SUPERVOOC charging, 100MP camera. Great value 5G phone.', price: 18999, originalPrice: 21999, category: 'Electronics', subcategory: 'Smartphones', brand: 'Realme', stock: 90, images: [{ url: 'https://placehold.co/600x600/0f172a/ffffff?text=Realme+Narzo+60+Pro', public_id: 'd1' }], ratings: 4.1, numReviews: 430, isFeatured: false, badge: '', tags: ['realme', 'narzo', '5g', 'budget'] },
  { name: 'Wipro 9W LED Bulb Warm White (Pack of 6)', slug: 'wipro-9w-led-bulb-pack-6', description: 'Energy-saving 9W LED, 900 lumens, BEE 5-star, 25000 hours lifespan.', price: 349, originalPrice: 499, category: 'Home & Kitchen', subcategory: 'Lighting', brand: 'Wipro', stock: 600, images: [{ url: 'https://placehold.co/600x600/f1f5f9/0f172a?text=Wipro+LED+Bulb', public_id: 'd2' }], ratings: 4.4, numReviews: 2180, isFeatured: false, badge: 'deal', tags: ['wipro', 'led', 'bulb', 'lighting'] },
  { name: 'Fastrack Casual Analog Watch for Men', slug: 'fastrack-casual-analog-watch-men', description: 'Mineral crystal glass, stainless-steel case, genuine leather strap. Water-resistant 30m.', price: 1495, originalPrice: 2495, category: 'Fashion', subcategory: "Men's Watches", brand: 'Fastrack', stock: 130, images: [{ url: 'https://placehold.co/600x600/1e293b/f8fafc?text=Fastrack+Watch', public_id: 'd3' }], ratings: 4.0, numReviews: 880, isFeatured: false, badge: '', tags: ['fastrack', 'watch', 'fashion', 'men'] },
  { name: "Puma Men's DriFit T-Shirt Combo Pack of 2", slug: 'puma-men-drifit-tshirt-pack-2', description: 'dryCELL fabric wicks moisture. Perfect for gym, running, or casual wear.', price: 899, originalPrice: 1499, category: 'Sports', subcategory: 'Activewear', brand: 'Puma', stock: 250, images: [{ url: 'https://placehold.co/600x600/0ea5e9/ffffff?text=Puma+T-Shirt', public_id: 'd4' }], ratings: 4.3, numReviews: 1240, isFeatured: false, badge: 'deal', tags: ['puma', 'tshirt', 'sports', 'activewear'] },
  { name: 'Milton Thermosteel Flask 500ml Silver', slug: 'milton-thermosteel-flask-500ml', description: 'Keeps hot 24h, cold 48h. Double-wall vacuum insulation. Leak-proof, BPA-free.', price: 599, originalPrice: 899, category: 'Home & Kitchen', subcategory: 'Bottles', brand: 'Milton', stock: 350, images: [{ url: 'https://placehold.co/600x600/94a3b8/ffffff?text=Milton+Flask', public_id: 'd5' }], ratings: 4.5, numReviews: 6230, isFeatured: false, badge: 'bestseller', tags: ['milton', 'flask', 'thermos'] },
  { name: 'Mamaearth Onion Hair Oil 250ml', slug: 'mamaearth-onion-hair-oil-250ml', description: '14 potent oils to reduce hair fall, strengthen roots, promote growth. Paraben-free.', price: 349, originalPrice: 499, category: 'Beauty', subcategory: 'Hair Care', brand: 'Mamaearth', stock: 280, images: [{ url: 'https://placehold.co/600x600/fef9c3/713f12?text=Mamaearth+Oil', public_id: 'd6' }], ratings: 4.3, numReviews: 7800, isFeatured: false, badge: '', tags: ['mamaearth', 'hair oil', 'beauty'] },
  { name: 'Cosco Primo Cricket Kit (Tennis Ball)', slug: 'cosco-primo-cricket-kit', description: 'Full cricket kit with willow bat, stumps, balls, batting gloves, and carry bag.', price: 1699, originalPrice: 2499, category: 'Sports', subcategory: 'Cricket', brand: 'Cosco', stock: 60, images: [{ url: 'https://placehold.co/600x600/047857/ecfdf5?text=Cricket+Kit', public_id: 'd7' }], ratings: 4.1, numReviews: 540, isFeatured: false, badge: '', tags: ['cricket', 'kit', 'cosco', 'sports'] },
  { name: "Johnson's Baby Lotion 500ml", slug: 'johnsons-baby-lotion-500ml', description: 'Clinically proven mild formula for baby delicate skin. Hypoallergenic, paraben-free.', price: 289, originalPrice: 349, category: 'Health', subcategory: 'Baby Care', brand: "Johnson's", stock: 500, images: [{ url: 'https://placehold.co/600x600/fce7f3/831843?text=Johnsons+Lotion', public_id: 'd8' }], ratings: 4.7, numReviews: 12300, isFeatured: false, badge: 'bestseller', tags: ['johnsons', 'baby', 'health', 'skincare'] },
  { name: 'Mi Box 4K Android TV Stick', slug: 'mi-box-4k-android-tv-stick', description: 'Stream 4K HDR with Dolby Vision. Android TV 9.0, Google Assistant, Netflix, Prime.', price: 3499, originalPrice: 3999, category: 'Electronics', subcategory: 'Streaming Devices', brand: 'Xiaomi', stock: 200, images: [{ url: 'https://placehold.co/600x600/111827/f9fafb?text=Mi+Box+4K', public_id: 'd9' }], ratings: 4.3, numReviews: 3890, isFeatured: false, badge: '', tags: ['xiaomi', 'mi box', '4k', 'streaming'] },
  { name: 'Orient Electric Stand Fan Ultima Pro 400mm', slug: 'orient-ultima-pro-stand-fan-400mm', description: 'High-speed 5-leaf aerodynamic blade, 3-speed control, adjustable height 110–130cm.', price: 2799, originalPrice: 3699, category: 'Home & Kitchen', subcategory: 'Fans', brand: 'Orient Electric', stock: 70, images: [{ url: 'https://placehold.co/600x600/e0f2fe/0369a1?text=Orient+Fan', public_id: 'd10' }], ratings: 4.2, numReviews: 1560, isFeatured: false, badge: 'deal', tags: ['orient', 'fan', 'home', 'appliances'] },
  { name: 'Prestige Iris Plus 750W Mixer Grinder 3 Jars', slug: 'prestige-iris-plus-750w-mixer-3-jars', description: '750W motor, 3 speed + pulse, 3 stainless steel jars. 5-year motor warranty.', price: 2099, originalPrice: 3199, category: 'Home & Kitchen', subcategory: 'Mixer Grinders', brand: 'Prestige', stock: 95, images: [{ url: 'https://placehold.co/600x600/f0fdf4/14532d?text=Prestige+Mixer', public_id: 'd11' }], ratings: 4.4, numReviews: 4120, isFeatured: false, badge: 'deal', tags: ['prestige', 'mixer grinder', 'kitchen', 'home'] },
  { name: 'Himalaya Purifying Neem Face Wash 150ml', slug: 'himalaya-neem-face-wash-150ml', description: 'Neem and turmeric deeply cleanse, remove excess oil, and prevent pimples. Daily use safe.', price: 165, originalPrice: 200, category: 'Beauty', subcategory: 'Face Wash', brand: 'Himalaya', stock: 600, images: [{ url: 'https://placehold.co/600x600/d1fae5/065f46?text=Himalaya+FaceWash', public_id: 'd12' }], ratings: 4.4, numReviews: 21400, isFeatured: false, badge: 'bestseller', tags: ['himalaya', 'face wash', 'beauty', 'skincare'] },
  { name: 'Tata Sampann Unpolished Masoor Dal 1kg', slug: 'tata-sampann-masoor-dal-1kg', description: 'Naturally sourced, retains natural oils and proteins. Rich plant protein, no preservatives.', price: 149, originalPrice: 175, category: 'Grocery', subcategory: 'Dal & Pulses', brand: 'Tata Sampann', stock: 800, images: [{ url: 'https://placehold.co/600x600/fef3c7/92400e?text=Tata+Masoor+Dal', public_id: 'd14' }], ratings: 4.5, numReviews: 8750, isFeatured: false, badge: '', tags: ['tata', 'dal', 'grocery', 'protein'] },
  { name: 'Bosch GSB 550 Impact Drill 550W with Accessories', slug: 'bosch-gsb-550-impact-drill-550w', description: '550W drill for wood, metal, masonry. Keyless chuck, 2-speed, 26-piece accessory kit.', price: 3299, originalPrice: 4499, category: 'Tools', subcategory: 'Power Tools', brand: 'Bosch', stock: 55, images: [{ url: 'https://placehold.co/600x600/1e3a5f/dbeafe?text=Bosch+Drill', public_id: 'd15' }], ratings: 4.6, numReviews: 2310, isFeatured: false, badge: 'deal', tags: ['bosch', 'drill', 'power tools', 'diy'] },
  { name: 'Nutrilite Daily Multivitamin & Multimineral 120 Tabs', slug: 'nutrilite-daily-multivitamin-120tabs', description: '24 vitamins & minerals. Vitamin C from Acerola cherries. Supports energy and immunity.', price: 1299, originalPrice: 1499, category: 'Health', subcategory: 'Vitamins', brand: 'Nutrilite', stock: 160, images: [{ url: 'https://placehold.co/600x600/f0f9ff/0c4a6e?text=Nutrilite+Multi', public_id: 'd16' }], ratings: 4.3, numReviews: 5400, isFeatured: false, badge: '', tags: ['nutrilite', 'multivitamin', 'health', 'supplements'] },
  { name: 'Funskool Giggles Baby Rattle Teether Set', slug: 'funskool-giggles-baby-rattle-teether', description: '4 baby toys: rattle, teether, keys, squeeze toy. BPA-free. Ages 3–18 months.', price: 349, originalPrice: 499, category: 'Toys', subcategory: 'Baby Toys', brand: 'Funskool', stock: 220, images: [{ url: 'https://placehold.co/600x600/fdf4ff/7e22ce?text=Baby+Rattle+Set', public_id: 'd17' }], ratings: 4.4, numReviews: 1890, isFeatured: false, badge: '', tags: ['funskool', 'baby', 'rattle', 'toys'] },
  { name: 'Redmi Smart TV X55 4K 55 Inch Dolby Audio', slug: 'redmi-smart-tv-x55-4k-55inch', description: '4K UHD, Dolby Vision, HDR10+, Android TV 11, Google Assistant, 30W Dolby Audio.', price: 37999, originalPrice: 49999, category: 'Electronics', subcategory: 'Televisions', brand: 'Xiaomi', stock: 40, images: [{ url: 'https://placehold.co/600x600/020617/818cf8?text=Redmi+TV+X55', public_id: 'd18' }], ratings: 4.3, numReviews: 2890, isFeatured: false, badge: 'deal', tags: ['redmi', 'tv', '4k', 'smart tv', 'xiaomi'] },
  { name: 'Syska 1.5 Ton 3-Star Inverter Split AC', slug: 'syska-1-5ton-3-star-inverter-split-ac', description: 'Copper condenser, auto-clean, 4-in-1 convertible, PM 2.5 filter. 5-year compressor warranty.', price: 31990, originalPrice: 39990, category: 'Home & Kitchen', subcategory: 'Air Conditioners', brand: 'Syska', stock: 20, images: [{ url: 'https://placehold.co/600x600/ecfeff/164e63?text=Syska+1.5T+AC', public_id: 'd19' }], ratings: 4.1, numReviews: 620, isFeatured: false, badge: '', tags: ['syska', 'ac', 'inverter', 'home'] },
  { name: 'Philips Air Fryer HD9200 4.1L 1400W', slug: 'philips-air-fryer-hd9200-4-1l', description: 'Rapid Air Technology, 90% less fat, 4.1L for 4-6 people, dishwasher-safe basket.', price: 7995, originalPrice: 10995, category: 'Home & Kitchen', subcategory: 'Air Fryers', brand: 'Philips', stock: 50, images: [{ url: 'https://placehold.co/600x600/fef2f2/7f1d1d?text=Philips+Air+Fryer', public_id: 'd26' }], ratings: 4.5, numReviews: 6780, isFeatured: false, badge: 'deal', tags: ['philips', 'air fryer', 'kitchen', 'healthy'] },
  { name: 'WD My Passport 2TB Portable External HDD USB 3.0', slug: 'wd-my-passport-2tb-usb3-hdd', description: '2TB ultra-compact, USB 3.0, hardware AES-256 encryption, WD Backup software.', price: 5499, originalPrice: 6999, category: 'Electronics', subcategory: 'Storage', brand: 'Western Digital', stock: 80, images: [{ url: 'https://placehold.co/600x600/1e40af/bfdbfe?text=WD+Passport+2TB', public_id: 'd25' }], ratings: 4.6, numReviews: 4890, isFeatured: false, badge: '', tags: ['wd', 'hard drive', 'external', 'storage', 'portable'] },
  { name: 'Fujifilm Instax Mini 12 Instant Camera Lilac Purple', slug: 'fujifilm-instax-mini-12-lilac-purple', description: 'Auto exposure, Close-Up mode for 35cm portraits, selfie mirror. Prints credit-card photos instantly.', price: 7999, originalPrice: 9999, category: 'Electronics', subcategory: 'Cameras', brand: 'Fujifilm', stock: 55, images: [{ url: 'https://placehold.co/600x600/f5d0fe/701a75?text=Instax+Mini+12', public_id: 'd24' }], ratings: 4.5, numReviews: 3120, isFeatured: false, badge: 'new', tags: ['fujifilm', 'instax', 'camera', 'instant', 'gift'] },
  { name: 'Boat Stone 352 Bluetooth Speaker 10W IPX7', slug: 'boat-stone-352-bluetooth-speaker-10w', description: '10W RMS stereo, passive radiators deep bass, IPX7 waterproof, 12-hour playtime.', price: 1199, originalPrice: 2499, category: 'Electronics', subcategory: 'Speakers', brand: 'boAt', stock: 300, images: [{ url: 'https://placehold.co/600x600/18181b/a3e635?text=boAt+Stone+352', public_id: 'd22' }], ratings: 4.2, numReviews: 11200, isFeatured: false, badge: 'deal', tags: ['boat', 'bluetooth speaker', 'audio', 'portable'] },
  { name: 'Dabur Honey 1kg NMR Tested Pure', slug: 'dabur-honey-1kg-nmr-tested', description: 'NMR purity tested (global gold standard). No added sugar, no corn syrup. For immunity and cooking.', price: 335, originalPrice: 429, category: 'Grocery', subcategory: 'Honey & Jams', brand: 'Dabur', stock: 500, images: [{ url: 'https://placehold.co/600x600/fef08a/713f12?text=Dabur+Honey', public_id: 'd23' }], ratings: 4.6, numReviews: 18900, isFeatured: false, badge: 'bestseller', tags: ['dabur', 'honey', 'grocery', 'natural'] },
  { name: 'VIP Skybags Trooper 55cm Cabin Trolley Blue', slug: 'vip-skybags-trooper-cabin-trolley-blue', description: 'Polycarbonate hard-shell, 360° spinner wheels, TSA lock, expandable compartment.', price: 3999, originalPrice: 6999, category: 'Fashion', subcategory: 'Luggage', brand: 'Skybags', stock: 70, images: [{ url: 'https://placehold.co/600x600/172554/93c5fd?text=Skybags+Trolley', public_id: 'd30' }], ratings: 4.3, numReviews: 2450, isFeatured: false, badge: 'deal', tags: ['skybags', 'trolley', 'luggage', 'travel'] },
  { name: 'Maruti Genuine 4S Car Care Kit 10 Products', slug: 'maruti-4s-car-care-kit-10-products', description: 'Official Maruti kit: dashboard polish, tyre shiner, car shampoo, microfibre cloth, and more.', price: 1199, originalPrice: 1799, category: 'Automotive', subcategory: 'Car Care', brand: 'Maruti Genuine', stock: 100, images: [{ url: 'https://placehold.co/600x600/1c1917/fafaf9?text=Maruti+Car+Kit', public_id: 'd20' }], ratings: 4.2, numReviews: 890, isFeatured: false, badge: '', tags: ['maruti', 'car care', 'automotive'] },
  { name: 'Crompton Greaves 16L Storage Water Heater', slug: 'crompton-greaves-16l-water-heater', description: 'Anode rod protection, anti-siphon system, BEE 5-star rated. 5-year tank warranty.', price: 7499, originalPrice: 9999, category: 'Home & Kitchen', subcategory: 'Water Heaters', brand: 'Crompton', stock: 35, images: [{ url: 'https://placehold.co/600x600/fff7ed/7c2d12?text=Crompton+Geyser', public_id: 'd21' }], ratings: 4.3, numReviews: 1450, isFeatured: false, badge: 'deal', tags: ['crompton', 'water heater', 'geyser', 'home'] },
  { name: 'DSP Black Belt Gym Gloves With Wrist Support', slug: 'dsp-gym-gloves-wrist-support', description: 'Anti-slip silicon, padded palm, double stitched, adjustable wrist strap. For weightlifting.', price: 449, originalPrice: 799, category: 'Sports', subcategory: 'Gym & Fitness', brand: 'DSP', stock: 200, images: [{ url: 'https://placehold.co/600x600/18181b/fbbf24?text=Gym+Gloves', public_id: 'd29' }], ratings: 4.1, numReviews: 3420, isFeatured: false, badge: 'deal', tags: ['dsp', 'gym gloves', 'fitness', 'sports'] },
  { name: 'Skullcandy Hesh Evo Wireless On-Ear Headphones', slug: 'skullcandy-hesh-evo-wireless', description: '36-hour battery, Rapid Charge (10 min = 4 hrs), built-in Tile tracker. 40mm deep-bass drivers.', price: 3999, originalPrice: 5999, category: 'Electronics', subcategory: 'Audio', brand: 'Skullcandy', stock: 90, images: [{ url: 'https://placehold.co/600x600/0f172a/38bdf8?text=Skullcandy+Hesh', public_id: 'd28' }], ratings: 4.1, numReviews: 2100, isFeatured: false, badge: '', tags: ['skullcandy', 'headphones', 'wireless', 'audio'] },
  { name: 'VLCC Pedicure and Manicure Kit 7in1', slug: 'vlcc-pedicure-manicure-kit-7in1', description: 'Complete salon-at-home kit: foot cream, scrub, massage lotion, nail buffer. Derm tested.', price: 799, originalPrice: 1199, category: 'Beauty', subcategory: 'Nail Care', brand: 'VLCC', stock: 150, images: [{ url: 'https://placehold.co/600x600/fdf2f8/9d174d?text=VLCC+Mani+Pedi', public_id: 'd27' }], ratings: 4.2, numReviews: 1890, isFeatured: false, badge: '', tags: ['vlcc', 'pedicure', 'manicure', 'beauty'] },
];

const seedDB = async () => {
  try {
    await User.deleteMany();
    await Product.deleteMany();

    const hashedUsers = await Promise.all(
      users.map(async (u) => ({
        ...u,
        password: await bcrypt.hash(u.password, 10),
      }))
    );

    await User.insertMany(hashedUsers);
    await Product.insertMany(products);

    console.log(`\n✅ Database seeded successfully!`.green.bold);
    console.log(`📦 ${products.length} products inserted (20 real + 30 dummy)`.cyan);
    console.log('👤 Admin: admin@shopinn.in / Admin@123'.cyan);
    console.log('👤 User:  user@shopinn.in  / User@123'.cyan);
    process.exit(0);
  } catch (err) {
    console.error(`❌ Seed error: ${err.message}`.red);
    console.error(err);
    process.exit(1);
  }
};

seedDB();
