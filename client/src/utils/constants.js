export const CATEGORIES = ['All', 'Women', 'Men', 'Jewellery', 'Accessories'];
export const OCCASIONS = ['All', 'Casual', 'Party', 'Wedding', 'Festive'];
export const COLLECTION_TAGS = ['All', 'New Arrivals', 'Best Sellers', 'Trending', 'Sale'];

export const PRICE_RANGES = [
  { label: 'All Prices', min: '', max: '' },
  { label: 'Under ₹2,000', min: 0, max: 2000 },
  { label: '₹2,000 – ₹15,000', min: 2000, max: 15000 },
  { label: '₹15,000 – ₹30,000', min: 15000, max: 30000 },
  { label: '₹30,000+', min: 30000, max: '' },
];

export const SORT_OPTIONS = [
  { label: 'New Arrivals', value: 'newest' },
  { label: 'Top Rated', value: 'rating' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
];

export const ORDER_STATUSES = [
  'Pending',
  'Confirmed',
  'Processing',
  'Shipped',
  'Delivered',
  'Cancelled',
];

export const HERO_SLIDES = [
  {
    id: 1,
    className: 'slide-1',
    tag: 'New Arrival',
    title: 'Modern Fashion',
    description: 'Discover latest styles made for everyday elegance',
    cta: 'Shop Now',
    link: '/shop?category=Women',
    image: '/assets/images/women11.png',
    alt: 'Modern Fashion',
  },
  {
    id: 2,
    className: 'slide-2',
    tag: 'Exclusive',
    title: 'Elegant Jewellery',
    description: 'Premium designs that shine with luxury',
    cta: 'Explore Jewellery',
    link: '/shop?category=Jewellery',
    image: '/assets/images/Jewellery.png',
    alt: 'Elegant Jewellery',
  },
  {
    id: 3,
    className: 'slide-3',
    tag: 'Trending',
    title: 'Stylish Accessories',
    description: 'Complete your look with premium accessories',
    cta: 'View Accessories',
    link: '/shop?category=Accessories',
    image: '/assets/images/Stylish-Accessories.png',
    alt: 'Stylish Accessories',
  },
  {
    id: 4,
    className: 'slide-4',
    tag: 'Limited Offer',
    title: 'Season Sale',
    description: 'Grab your favourites with special discounts',
    cta: 'Shop Offers',
    link: '/shop?collectionTag=Sale',
    image: '/assets/images/Season-Sale.png',
    alt: 'Season Sale',
  },
];

export const SERVICES_LIST = [
  {
    title: 'Event',
    backTitle: 'Event Planning',
    icon: 'fa-solid fa-champagne-glasses',
    description: 'Create unforgettable events that delight your guests and elevate your celebration.',
    link: '/events',
  },
  {
    title: 'Venues',
    backTitle: 'Event Venues',
    icon: 'fa-solid fa-hotel',
    description: 'Explore beautiful venues that elevate your celebrations and create lasting memories.',
    link: '/events#venues',
  },
  {
    title: 'Catering',
    backTitle: 'Royal Catering',
    icon: 'fa-solid fa-concierge-bell',
    description: 'Exceptional culinary experiences that impress your guests and make every occasion shine.',
    link: '/events#catering',
  },
  {
    title: 'Vendors',
    backTitle: 'Trusted Vendors',
    icon: 'fa-solid fa-user',
    description: 'Connect with experienced wedding vendors who turn your dream plans into reality.',
    link: '/events#vendors',
  },
];

export const GALLERY_IMAGES = [
  '/assets/images/c-i-1.jpg',
  '/assets/images/c-i-2.jpg',
  '/assets/images/c-i-3.jpg',
  '/assets/images/c-i-4.jpg',
  '/assets/images/c-i-5.jpg',
];

export const COUPON_CODES = {
  LUXE10: 0.1,
  WEDDING15: 0.15,
  FESTIVE20: 0.2,
};

export const STATUS_COLORS = {
  Pending: 'warning',
  Confirmed: 'info',
  Processing: 'info',
  Shipped: 'primary',
  Delivered: 'success',
  Cancelled: 'danger',
};
