import Product from '../models/Product.js';
import asyncHandler from '../utils/asyncHandler.js';

// @desc    Fetch products with search, filter, sort, and pagination
// @route   GET /api/products
// @access  Public
export const getProducts = asyncHandler(async (req, res) => {
  const page = Math.max(Number(req.query.page) || 1, 1);
  const limit = Math.min(Math.max(Number(req.query.limit) || 12, 1), 50);
  const skip = (page - 1) * limit;

  const filter = {};

  if (req.query.search) {
    const keyword = req.query.search.trim();
    filter.$or = [
      { title: { $regex: keyword, $options: 'i' } },
      { description: { $regex: keyword, $options: 'i' } },
      { category: { $regex: keyword, $options: 'i' } },
      { occasion: { $regex: keyword, $options: 'i' } },
    ];
  }

  if (req.query.category && req.query.category !== 'All') {
    filter.category = req.query.category;
  }

  if (req.query.occasion && req.query.occasion !== 'All') {
    filter.occasion = req.query.occasion;
  }

  if (req.query.collectionTag && req.query.collectionTag !== 'All') {
    filter.collectionTag = req.query.collectionTag;
  }

  if (req.query.featured === 'true') {
    filter.isFeatured = true;
  }

  if (req.query.minPrice || req.query.maxPrice) {
    filter.price = {};
    if (req.query.minPrice) filter.price.$gte = Number(req.query.minPrice);
    if (req.query.maxPrice) filter.price.$lte = Number(req.query.maxPrice);
  }

  let sortOption = { createdAt: -1 };
  switch (req.query.sort) {
    case 'price_asc':
      sortOption = { price: 1 };
      break;
    case 'price_desc':
      sortOption = { price: -1 };
      break;
    case 'rating':
      sortOption = { rating: -1 };
      break;
    case 'newest':
    default:
      sortOption = { createdAt: -1 };
      break;
  }

  const [products, total] = await Promise.all([
    Product.find(filter).sort(sortOption).skip(skip).limit(limit),
    Product.countDocuments(filter),
  ]);

  res.json({
    success: true,
    products,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit) || 1,
    },
  });
});

// @desc    Fetch single product by ID
// @route   GET /api/products/:id
// @access  Public
export const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  res.json({
    success: true,
    product,
  });
});

// @desc    Create a new product (Admin)
// @route   POST /api/products
// @access  Private/Admin
export const createProduct = asyncHandler(async (req, res) => {
  const {
    title,
    description,
    price,
    rentalPrice,
    category,
    occasion,
    collectionTag,
    images,
    sizes,
    colors,
    stock,
    isFeatured,
    specifications,
  } = req.body;

  const product = await Product.create({
    title,
    description,
    price: Number(price),
    rentalPrice: Number(rentalPrice) || Math.round(Number(price) * 0.15),
    category,
    occasion: occasion || 'Wedding',
    collectionTag: collectionTag || 'New Arrivals',
    images: Array.isArray(images) && images.length > 0 ? images : ['/assets/images/women.jpg'],
    sizes: Array.isArray(sizes) && sizes.length > 0 ? sizes : ['S', 'M', 'L', 'XL'],
    colors: Array.isArray(colors) && colors.length > 0 ? colors : ['Blush Pink', 'Ivory'],
    stock: Number(stock) ?? 10,
    isFeatured: Boolean(isFeatured),
    specifications: specifications || [],
    createdBy: req.user._id,
  });

  res.status(201).json({
    success: true,
    product,
  });
});

// @desc    Update a product (Admin)
// @route   PUT /api/products/:id
// @access  Private/Admin
export const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  const allowedFields = [
    'title',
    'description',
    'price',
    'rentalPrice',
    'category',
    'occasion',
    'collectionTag',
    'images',
    'sizes',
    'colors',
    'stock',
    'isFeatured',
    'specifications',
  ];

  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) {
      product[field] = req.body[field];
    }
  });

  const updated = await product.save();

  res.json({
    success: true,
    product: updated,
  });
});

// @desc    Delete a product (Admin)
// @route   DELETE /api/products/:id
// @access  Private/Admin
export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  await product.deleteOne();

  res.json({
    success: true,
    message: 'Product removed successfully',
  });
});

// @desc    Create a product review
// @route   POST /api/products/:id/reviews
// @access  Private
export const createProductReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  const alreadyReviewed = product.reviews.find(
    (r) => r.user.toString() === req.user._id.toString()
  );

  if (alreadyReviewed) {
    res.status(400);
    throw new Error('You have already reviewed this product');
  }

  product.reviews.push({
    user: req.user._id,
    name: req.user.name,
    rating: Number(rating),
    comment,
  });

  product.numReviews = product.reviews.length;
  product.rating =
    product.reviews.reduce((acc, item) => acc + item.rating, 0) / product.reviews.length;

  await product.save();

  res.status(201).json({
    success: true,
    message: 'Review added successfully',
    product,
  });
});
