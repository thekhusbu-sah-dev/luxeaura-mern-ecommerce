import mongoose from 'mongoose';
import Cart from '../models/Cart.js';
import Product from '../models/Product.js';

const PRODUCT_POPULATE_FIELDS =
  'title price rentalPrice images sizes colors stock category occasion rating numReviews';

const formatCartItems = (cart) => {
  if (!cart || !Array.isArray(cart.items)) return [];

  return cart.items
    .filter((item) => item.productId)
    .map((item) => {
      const prod = item.productId;
      const prodIdStr = prod._id ? prod._id.toString() : prod.toString();
      const isRent = item.purchaseType === 'Rent';
      const unitPrice =
        isRent && prod.rentalPrice > 0 ? prod.rentalPrice : prod.price || 0;

      return {
        _id: item._id.toString(),
        key: item._id.toString(),
        productId: prodIdStr,
        product: prodIdStr,
        title: prod.title || 'LuxeAura Item',
        image: prod.images?.[0] || '/assets/images/women.jpg',
        price: unitPrice,
        regularPrice: prod.price || 0,
        rentalPrice: prod.rentalPrice || 0,
        stock: prod.stock ?? 99,
        sizes: prod.sizes || ['S', 'M', 'L', 'XL'],
        colors: prod.colors || ['Blush Pink', 'Ivory'],
        quantity: item.quantity,
        size: item.size || prod.sizes?.[0] || 'M',
        color: item.color || prod.colors?.[0] || 'Blush Pink',
        purchaseType: item.purchaseType || 'Buy',
      };
    });
};

const getPopulatedCartResponse = async (userId) => {
  let cart = await Cart.findOne({ userId }).populate(
    'items.productId',
    PRODUCT_POPULATE_FIELDS
  );
  if (!cart) {
    cart = await Cart.create({ userId, items: [] });
  }
  const items = formatCartItems(cart);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  return { items, count };
};

// @desc    Get logged-in user's cart
// @route   GET /api/cart
// @access  Private
export const getCart = async (req, res, next) => {
  try {
    const { items, count } = await getPopulatedCartResponse(req.user._id);
    return res.status(200).json({ success: true, count, items });
  } catch (error) {
    return next(error);
  }
};

// @desc    Add item to logged-in user's cart (or increment quantity)
// @route   POST /api/cart
// @access  Private
export const addToCart = async (req, res, next) => {
  try {
    const { productId, quantity = 1, size, color, purchaseType = 'Buy' } = req.body;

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

    const normalizedType = purchaseType === 'Rent' ? 'Rent' : 'Buy';
    const normalizedSize = size || product.sizes?.[0] || 'M';
    const normalizedColor = color || product.colors?.[0] || 'Blush Pink';
    const qty = Math.max(1, Number(quantity) || 1);

    let cart = await Cart.findOne({ userId: req.user._id });
    if (!cart) {
      cart = new Cart({ userId: req.user._id, items: [] });
    }




    const existingIndex = cart.items.findIndex(
      (item) =>
        item.productId.toString() === product._id.toString() &&
        item.size === normalizedSize &&
        item.purchaseType === normalizedType
    );

    const isNewItem = existingIndex === -1;

    if (!isNewItem) {
      cart.items[existingIndex].quantity = Math.min(
        cart.items[existingIndex].quantity + qty,
        product.stock || 99
      );
    } else {
      cart.items.push({
        productId: product._id,
        quantity: Math.min(qty, product.stock || 99),
        size: normalizedSize,
        color: normalizedColor,
        purchaseType: normalizedType,
      });
    }

    await cart.save();

    const { items, count } = await getPopulatedCartResponse(req.user._id);
    return res.status(isNewItem ? 201 : 200).json({ success: true, count, items });
  } catch (error) {
    return next(error);
  }
};

// @desc    Update cart item quantity/size/color
// @route   PUT /api/cart/:itemId
// @access  Private
export const updateCartItem = async (req, res, next) => {
  try {
    const { itemId } = req.params;
    const { quantity, size, color } = req.body;

    if (!itemId || !mongoose.Types.ObjectId.isValid(itemId)) {
      return res.status(400).json({
        success: false,
        message: 'A valid itemId is required',
      });
    }

    const cart = await Cart.findOne({ userId: req.user._id });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found',
      });
    }

    const item =
      cart.items.id(itemId) ||
      cart.items.find((i) => i.productId.toString() === itemId);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Cart item not found',
      });
    }

    if (quantity !== undefined) item.quantity = Math.max(1, Number(quantity) || 1);
    if (size) item.size = size;
    if (color) item.color = color;

    await cart.save();

    const { items, count } = await getPopulatedCartResponse(req.user._id);
    return res.status(200).json({ success: true, count, items });
  } catch (error) {
    return next(error);
  }
};

// @desc    Remove item from logged-in user's cart
// @route   DELETE /api/cart/:itemId
// @access  Private
export const removeCartItem = async (req, res, next) => {
  try {
    const { itemId } = req.params;

    if (!itemId || !mongoose.Types.ObjectId.isValid(itemId)) {
      return res.status(400).json({
        success: false,
        message: 'A valid itemId is required',
      });
    }

    const cart = await Cart.findOne({ userId: req.user._id });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found',
      });
    }

    cart.items = cart.items.filter(
      (item) =>
        item._id.toString() !== itemId &&
        item.productId.toString() !== itemId
    );
    await cart.save();

    const { items, count } = await getPopulatedCartResponse(req.user._id);
    return res.status(200).json({ success: true, count, items });
  } catch (error) {
    return next(error);
  }
};

// @desc    Clear logged-in user's cart
// @route   DELETE /api/cart
// @access  Private
export const clearCart = async (req, res, next) => {
  try {
    await Cart.findOneAndUpdate(
      { userId: req.user._id },
      { $set: { items: [] } },
      { new: true }
    );

    return res.status(200).json({
      success: true,
      count: 0,
      items: [],
    });
  } catch (error) {
    return next(error);
  }
};
