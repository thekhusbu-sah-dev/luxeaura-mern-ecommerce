import mongoose from 'mongoose';
import Wishlist from '../models/Wishlist.js';
import Product from '../models/Product.js';

const PRODUCT_POPULATE_FIELDS =
  'title description price rentalPrice images sizes colors stock rating numReviews category occasion collectionTag isFeatured';

const getPopulatedProducts = async (userId) => {
  const wishlist = await Wishlist.findOne({ userId }).populate(
    'products',
    PRODUCT_POPULATE_FIELDS
  );
  if (!wishlist) return [];
  return wishlist.products.filter(Boolean);
};

// @desc    Get logged-in user's wishlist
// @route   GET /api/wishlist
// @access  Private
export const getWishlist = async (req, res, next) => {
  try {
    let wishlist = await Wishlist.findOne({ userId: req.user._id }).populate(
      'products',
      PRODUCT_POPULATE_FIELDS
    );

    if (!wishlist) {
      wishlist = await Wishlist.create({ userId: req.user._id, products: [] });
    }

    const products = wishlist.products.filter(Boolean);

    return res.status(200).json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Add product to logged-in user's wishlist
// @route   POST /api/wishlist
// @route   POST /api/wishlist/:productId
// @access  Private
export const addToWishlist = async (req, res, next) => {
  try {
    const productId = req.body?.productId || req.params?.productId;

    if (!productId || !mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({
        success: false,
        message: 'A valid productId is required',
      });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    const existingWishlist = await Wishlist.findOne({ userId: req.user._id });
    const alreadySaved = existingWishlist?.products.some(
      (id) => id.toString() === product._id.toString()
    );

    await Wishlist.findOneAndUpdate(
      { userId: req.user._id },
      { $addToSet: { products: product._id } },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    const products = await getPopulatedProducts(req.user._id);

    return res.status(alreadySaved ? 200 : 201).json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Remove product from logged-in user's wishlist
// @route   DELETE /api/wishlist/:productId
// @access  Private
export const removeFromWishlist = async (req, res, next) => {
  try {
    const { productId } = req.params;

    if (!productId || !mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({
        success: false,
        message: 'A valid productId is required',
      });
    }

    await Wishlist.findOneAndUpdate(
      { userId: req.user._id },
      { $pull: { products: productId } },
      { new: true }
    );

    const products = await getPopulatedProducts(req.user._id);

    return res.status(200).json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    return next(error);
  }
};

// @desc    Clear logged-in user's wishlist
// @route   DELETE /api/wishlist
// @access  Private
export const clearWishlist = async (req, res, next) => {
  try {
    await Wishlist.findOneAndUpdate(
      { userId: req.user._id },
      { $set: { products: [] } },
      { new: true }
    );

    return res.status(200).json({
      success: true,
      count: 0,
      products: [],
    });
  } catch (error) {
    return next(error);
  }
};
