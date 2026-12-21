import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    name: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

const specificationSchema = new mongoose.Schema(
  {
    label: { type: String, required: true },
    value: { type: String, required: true },
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Product title is required'],
      trim: true,
      maxlength: [140, 'Title cannot exceed 140 characters'],
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Product description is required'],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Product price is required'],
      min: [0, 'Price must be non-negative'],
    },
    rentalPrice: {
      type: Number,
      default: 0,
      min: [0, 'Rental price must be non-negative'],
    },
    category: {
      type: String,
      required: [true, 'Product category is required'],
      enum: ['Women', 'Men', 'Jewellery', 'Accessories'],
      index: true,
    },
    occasion: {
      type: String,
      enum: ['Casual', 'Party', 'Wedding', 'Festive'],
      default: 'Wedding',
      index: true,
    },
    collectionTag: {
      type: String,
      enum: ['New Arrivals', 'Best Sellers', 'Trending', 'Sale'],
      default: 'New Arrivals',
    },
    images: {
      type: [String],
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length > 0,
        message: 'At least one product image is required',
      },
    },
    sizes: {
      type: [String],
      default: ['S', 'M', 'L', 'XL', 'XXL'],
    },
    colors: {
      type: [String],
      default: ['Blush Pink', 'Ivory', 'Crimson'],
    },
    stock: {
      type: Number,
      required: true,
      min: [0, 'Stock cannot be negative'],
      default: 10,
    },
    rating: {
      type: Number,
      default: 4.5,
      min: 0,
      max: 5,
    },
    numReviews: {
      type: Number,
      default: 0,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    specifications: {
      type: [specificationSchema],
      default: [],
    },
    reviews: {
      type: [reviewSchema],
      default: [],
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true,
  }
);

productSchema.index({ title: 'text', description: 'text', category: 'text', occasion: 'text' });

productSchema.pre('validate', function (next) {
  if (this.title && !this.slug) {
    this.slug = `${this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')}-${Date.now().toString(36).slice(-4)}`;
  }
  next();
});

const Product = mongoose.model('Product', productSchema);
export default Product;
