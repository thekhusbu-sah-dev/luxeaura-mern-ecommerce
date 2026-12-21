import User from '../models/User.js';
import Product from '../models/Product.js';

export const sampleProducts = [
  {
    title: 'Royal Blush Bridal Gown',
    description:
      'Hand-embroidered blush bridal gown crafted from layered French tulle and silk organza with delicate pearl work. Ideal for receptions and grand celebrations.',
    price: 48999,
    rentalPrice: 7499,
    category: 'Women',
    occasion: 'Wedding',
    collectionTag: 'Best Sellers',
    images: ['/assets/images/women.jpg', '/assets/images/women2.jpg', '/assets/images/women3.jpg'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL', '3XL'],
    colors: ['Blush Pink', 'Ivory', 'Champagne'],
    stock: 12,
    rating: 4.9,
    numReviews: 24,
    isFeatured: true,
    specifications: [
      { label: 'Fabric', value: 'Silk Organza & French Tulle' },
      { label: 'Work', value: 'Handcrafted Pearl & Zari' },
      { label: 'Fit', value: 'Fitted Bodice, Flared Skirt' },
      { label: 'Care', value: 'Professional Dry Clean Only' },
    ],
  },
  {
    title: 'Ivory Velvet Evening Gown',
    description:
      'Graceful evening gown featuring delicate sequin trails, soft satin lining, and a flattering silhouette made for cocktail nights and sangeet evenings.',
    price: 32499,
    rentalPrice: 4999,
    category: 'Women',
    occasion: 'Party',
    collectionTag: 'Trending',
    images: ['/assets/images/women3.jpg', '/assets/images/women4.jpg', '/assets/images/women5.jpg'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Ivory', 'Rose Gold', 'Wine'],
    stock: 18,
    rating: 4.7,
    numReviews: 19,
    isFeatured: true,
    specifications: [
      { label: 'Fabric', value: 'Micro Velvet & Satin' },
      { label: 'Work', value: 'Sequin Detailing' },
      { label: 'Length', value: 'Floor Length' },
      { label: 'Occasion', value: 'Cocktail & Reception' },
    ],
  },
  {
    title: 'Crimson Heritage Lehenga',
    description:
      'Timeless crimson bridal ensemble finished with antique gold zari borders and a sheer embroidered dupatta for unforgettable wedding portraits.',
    price: 26799,
    rentalPrice: 4299,
    category: 'Women',
    occasion: 'Festive',
    collectionTag: 'New Arrivals',
    images: ['/assets/images/women5.jpg', '/assets/images/women6.jpg', '/assets/images/women7.jpg'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Crimson', 'Blush Pink', 'Maroon'],
    stock: 15,
    rating: 4.8,
    numReviews: 31,
    isFeatured: true,
    specifications: [
      { label: 'Fabric', value: 'Raw Silk' },
      { label: 'Dupatta', value: 'Net with Scallop Border' },
      { label: 'Work', value: 'Antique Gold Zari' },
      { label: 'Care', value: 'Dry Clean Only' },
    ],
  },
  {
    title: 'Champagne Drape Couture Gown',
    description:
      'Sculpted asymmetrical drape gown with luminous champagne shimmer and breathable crepe lining for effortless movement.',
    price: 29999,
    rentalPrice: 4499,
    category: 'Women',
    occasion: 'Party',
    collectionTag: 'New Arrivals',
    images: ['/assets/images/women7.jpg', '/assets/images/women8.jpg', '/assets/images/women9.jpg'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Champagne', 'Pearl White'],
    stock: 14,
    rating: 4.6,
    numReviews: 12,
    isFeatured: true,
    specifications: [
      { label: 'Fabric', value: 'Shimmer Georgette' },
      { label: 'Lining', value: 'Pure Crepe' },
      { label: 'Neckline', value: 'One-Shoulder Drape' },
    ],
  },
  {
    title: 'Rosewood Pleated Reception Gown',
    description:
      'Soft pleated gown with delicate ruffled shoulders and hand-sewn crystal waist accent tailored for daytime garden weddings.',
    price: 21499,
    rentalPrice: 3199,
    category: 'Women',
    occasion: 'Wedding',
    collectionTag: 'Sale',
    images: ['/assets/images/women8.jpg', '/assets/images/women9.jpg', '/assets/images/women10.png'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Rosewood', 'Dusty Pink'],
    stock: 9,
    rating: 4.5,
    numReviews: 9,
    isFeatured: false,
    specifications: [
      { label: 'Fabric', value: 'Pleated Chiffon' },
      { label: 'Work', value: 'Crystal Waistband' },
    ],
  },
  {
    title: 'Petal Silk Festive Ensemble',
    description:
      'Feather-light festive gown crafted with woven brocade undertones, crafted for effortless elegance at mehendi and festive gatherings.',
    price: 18999,
    rentalPrice: 2899,
    category: 'Women',
    occasion: 'Festive',
    collectionTag: 'Best Sellers',
    images: ['/assets/images/women10.png', '/assets/images/women11.png', '/assets/images/women.jpg'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Blush Pink', 'Peach'],
    stock: 20,
    rating: 4.8,
    numReviews: 15,
    isFeatured: true,
    specifications: [
      { label: 'Fabric', value: 'Banarasi Soft Silk' },
      { label: 'Closure', value: 'Concealed Side Zip' },
    ],
  },
  {
    title: 'Kundan Royal Bridal Necklace Set',
    description:
      'Statement handcrafted Kundan choker paired with teardrop jhumkas and maang tikka. Plated in 22K matte gold polish for regal shine.',
    price: 15999,
    rentalPrice: 2499,
    category: 'Jewellery',
    occasion: 'Wedding',
    collectionTag: 'Best Sellers',
    images: ['/assets/images/Jewellery.png', '/assets/images/banner-jewelery.png'],
    sizes: ['Free Size'],
    colors: ['Antique Gold', 'Rose Gold'],
    stock: 25,
    rating: 4.9,
    numReviews: 42,
    isFeatured: true,
    specifications: [
      { label: 'Material', value: 'Brass with 22K Gold Plating' },
      { label: 'Stones', value: 'Uncut Kundan & Freshwater Pearls' },
      { label: 'Set Includes', value: 'Choker, Earrings & Maang Tikka' },
    ],
  },
  {
    title: 'Polki Pearl Layered Haram',
    description:
      'Three-tier heritage Polki pearl haram necklace designed to complement bridal lehengas and silk sarees with subtle sparkle.',
    price: 11499,
    rentalPrice: 1799,
    category: 'Jewellery',
    occasion: 'Festive',
    collectionTag: 'Trending',
    images: ['/assets/images/banner-jewelery.png', '/assets/images/Jewellery.png'],
    sizes: ['Free Size'],
    colors: ['Pearl Gold', 'Champagne'],
    stock: 16,
    rating: 4.7,
    numReviews: 18,
    isFeatured: false,
    specifications: [
      { label: 'Length', value: 'Adjustable Tassel Closure' },
      { label: 'Weight', value: '95g Lightweight Craft' },
    ],
  },
  {
    title: 'Signature Embroidered Potli & Clutch',
    description:
      'Artisanal zardozi potli clutch embellished with pearl handles and velvet tassel accents — the finishing touch for wedding guests.',
    price: 2799,
    rentalPrice: 599,
    category: 'Accessories',
    occasion: 'Party',
    collectionTag: 'Trending',
    images: ['/assets/images/Stylish-Accessories.png', '/assets/images/home-2-shop-categories-3.png'],
    sizes: ['Standard'],
    colors: ['Blush Pink', 'Gold', 'Ivory'],
    stock: 40,
    rating: 4.6,
    numReviews: 29,
    isFeatured: true,
    specifications: [
      { label: 'Material', value: 'Raw Silk & Pearl Chain' },
      { label: 'Dimensions', value: '20cm x 18cm' },
    ],
  },
  {
    title: 'Celestial Crystal Hair Tiara',
    description:
      'Hand-wired crystal bridal tiara with botanical leaf motifs crafted for modern brides and engagement portraits.',
    price: 949,
    rentalPrice: 299,
    category: 'Accessories',
    occasion: 'Wedding',
    collectionTag: 'Sale',
    images: ['/assets/images/home-2-shop-categories-4.png', '/assets/images/Stylish-Accessories.png'],
    sizes: ['Free Size'],
    colors: ['Silver', 'Rose Gold'],
    stock: 35,
    rating: 4.5,
    numReviews: 14,
    isFeatured: false,
    specifications: [
      { label: 'Material', value: 'Rhodium-Plated Alloy & Cubic Zirconia' },
      { label: 'Fit', value: 'Flexible Pin Loops' },
    ],
  },
  {
    title: 'Ivory Royal Sherwani Ensemble',
    description:
      'Tailored ivory silk sherwani with tonal resham embroidery, paired with a structured churidar and hand-woven stole.',
    price: 34999,
    rentalPrice: 5499,
    category: 'Men',
    occasion: 'Wedding',
    collectionTag: 'Best Sellers',
    images: ['/assets/images/home-2-shop-categories-2.png', '/assets/images/slidehome1_2.jpg'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Ivory', 'Champagne Gold'],
    stock: 10,
    rating: 4.8,
    numReviews: 21,
    isFeatured: true,
    specifications: [
      { label: 'Fabric', value: 'Tussar Silk' },
      { label: 'Embroidery', value: 'Tonal Resham Threadwork' },
      { label: 'Includes', value: 'Sherwani, Churidar & Stole' },
    ],
  },
  {
    title: 'Midnight Bandhgala Celebration Suit',
    description:
      'Sharp modern Bandhgala jacket with satin lapel detailing and antique brass buttons crafted for receptions and gala dinners.',
    price: 19499,
    rentalPrice: 2999,
    category: 'Men',
    occasion: 'Party',
    collectionTag: 'New Arrivals',
    images: ['/assets/images/home-2-shop-categories-5.png', '/assets/images/slidehome1_1.jpg'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Midnight Blue', 'Charcoal'],
    stock: 14,
    rating: 4.7,
    numReviews: 16,
    isFeatured: false,
    specifications: [
      { label: 'Fabric', value: 'Italian Terry Wool Blend' },
      { label: 'Fit', value: 'Tailored Slim Fit' },
    ],
  },
  {
    title: 'Blush Silk Casual Kurta Set',
    description:
      'Breathable pastel silk kurta set finished with subtle pintuck detailing — perfect for intimate celebrations and festive mornings.',
    price: 2499,
    rentalPrice: 599,
    category: 'Women',
    occasion: 'Casual',
    collectionTag: 'Sale',
    images: ['/assets/images/home-2-shop-categories-1-new.png', '/assets/images/women4.jpg'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Blush Pink', 'Mint'],
    stock: 28,
    rating: 4.4,
    numReviews: 11,
    isFeatured: false,
    specifications: [
      { label: 'Fabric', value: 'Modal Chanderi' },
      { label: 'Care', value: 'Gentle Hand Wash' },
    ],
  },
  {
    title: 'Luxe Pearl Bridal Veil & Stole',
    description:
      'Sheer gossamer veil dotted with scattered faux pearls and soft scalloped edges for timeless bridal photography.',
    price: 1899,
    rentalPrice: 449,
    category: 'Accessories',
    occasion: 'Wedding',
    collectionTag: 'New Arrivals',
    images: ['/assets/images/home-2-shop-categories-6.png', '/assets/images/c-i-1.jpg'],
    sizes: ['Long (2.5m)', 'Medium (1.8m)'],
    colors: ['Ivory', 'Pure White'],
    stock: 30,
    rating: 4.6,
    numReviews: 8,
    isFeatured: false,
    specifications: [
      { label: 'Fabric', value: 'Bridal Illusion Tulle' },
      { label: 'Attachment', value: 'Hidden Metal Comb' },
    ],
  },
];

export const seedUsersAndProducts = async () => {
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@luxeaura.in';
  let adminUser = await User.findOne({ email: adminEmail });

  if (!adminUser) {
    adminUser = await User.create({
      name: 'LuxeAura Admin',
      email: adminEmail,
      password: process.env.ADMIN_PASSWORD || 'Admin@123',
      phone: '+91 98765 43210',
      role: 'admin',
      address: {
        street: '14 Rose Avenue, Bandra West',
        city: 'Mumbai',
        state: 'Maharashtra',
        postalCode: '400050',
        country: 'India',
      },
    });
  }

  const demoEmail = 'priya@luxeaura.in';
  const demoExists = await User.findOne({ email: demoEmail });
  if (!demoExists) {
    await User.create({
      name: 'Priya Sharma',
      email: demoEmail,
      password: process.env.DEMO_USER_PASSWORD || 'User@123',
      phone: '+91 91234 56789',
      role: 'user',
      address: {
        street: '22 Park Street',
        city: 'Jaipur',
        state: 'Rajasthan',
        postalCode: '302001',
        country: 'India',
      },
    });
  }

  const createdProducts = sampleProducts.map((product) => ({
    ...product,
    createdBy: adminUser._id,
  }));

  await Product.insertMany(createdProducts);
  return createdProducts.length;
};

export const seedIfEmpty = async () => {
  const count = await Product.countDocuments();
  if (count === 0) {
    const inserted = await seedUsersAndProducts();
    console.log(`Auto-seeded ${inserted} products and demo users into MongoDB.`);
  }
};
