import Order from '../models/Order.js';
import Product from '../models/Product.js';
import Cart from '../models/Cart.js';
import asyncHandler from '../utils/asyncHandler.js';

const COUPONS = {
  LUXE10: 0.1,
  WEDDING15: 0.15,
  FESTIVE20: 0.2,
};

// @desc    Create a new order
// @route   POST /api/orders
// @access  Private
export const createOrder = asyncHandler(async (req, res) => {
  const { orderItems, shippingAddress, paymentMethod = 'COD', couponCode = '' } = req.body;

  if (!orderItems || !Array.isArray(orderItems) || orderItems.length === 0) {
    res.status(400);
    throw new Error('No order items provided');
  }

  // Recompute prices server-side from MongoDB to prevent client-side price tampering
  const verifiedItems = [];
  let itemsPrice = 0;

  for (const item of orderItems) {
    const product = await Product.findById(item.product);
    if (!product) {
      res.status(404);
      throw new Error(`Product not found: ${item.title || item.product}`);
    }

    const quantity = Math.max(1, Number(item.quantity) || 1);
    const purchaseType = item.purchaseType === 'Rent' ? 'Rent' : 'Buy';
    const unitPrice =
      purchaseType === 'Rent' && product.rentalPrice > 0 ? product.rentalPrice : product.price;

    itemsPrice += unitPrice * quantity;

    verifiedItems.push({
      product: product._id,
      title: product.title,
      image: product.images[0],
      price: unitPrice,
      quantity,
      size: item.size || 'M',
      color: item.color || 'Blush Pink',
      purchaseType,
    });

    if (product.stock >= quantity) {
      product.stock -= quantity;
      await product.save();
    }
  }

  const normalizedCoupon = couponCode.trim().toUpperCase();
  const discountRate = COUPONS[normalizedCoupon] || 0;
  const discountAmount = Math.round(itemsPrice * discountRate);
  const discountedSubtotal = Math.max(0, itemsPrice - discountAmount);
  const shippingPrice = discountedSubtotal >= 2999 || discountedSubtotal === 0 ? 0 : 199;
  const taxPrice = Math.round(discountedSubtotal * 0.05);
  const totalPrice = discountedSubtotal + shippingPrice + taxPrice;

  const order = await Order.create({
    user: req.user._id,
    orderItems: verifiedItems,
    shippingAddress,
    paymentMethod,
    couponCode: discountRate > 0 ? normalizedCoupon : '',
    discountAmount,
    itemsPrice,
    shippingPrice,
    taxPrice,
    totalPrice,
    isPaid: paymentMethod !== 'COD',
    paidAt: paymentMethod !== 'COD' ? new Date() : undefined,
    orderStatus: paymentMethod !== 'COD' ? 'Confirmed' : 'Pending',
  });

  // Clear user's persisted cart after successful checkout
  await Cart.findOneAndUpdate({ userId: req.user._id }, { $set: { items: [] } });

  res.status(201).json({
    success: true,
    order,
  });
});

// @desc    Get logged-in user's orders
// @route   GET /api/orders/myorders
// @access  Private
export const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({
    success: true,
    count: orders.length,
    orders,
  });
});

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
export const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate('user', 'name email phone');

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized to view this order');
  }

  res.json({
    success: true,
    order,
  });
});

// @desc    Get all orders (Admin)
// @route   GET /api/orders
// @access  Private/Admin
export const getAllOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({})
    .populate('user', 'name email')
    .sort({ createdAt: -1 });

  const totalRevenue = orders
    .filter((o) => o.orderStatus !== 'Cancelled')
    .reduce((sum, o) => sum + o.totalPrice, 0);

  res.json({
    success: true,
    count: orders.length,
    totalRevenue,
    orders,
  });
});

// @desc    Update order status (Admin)
// @route   PUT /api/orders/:id/status
// @access  Private/Admin
export const updateOrderStatus = asyncHandler(async (req, res) => {
  const { orderStatus } = req.body;
  const order = await Order.findById(req.params.id);

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  order.orderStatus = orderStatus;
  if (orderStatus === 'Delivered') {
    order.isDelivered = true;
    order.deliveredAt = new Date();
    order.isPaid = true;
    order.paidAt = order.paidAt || new Date();
  }

  const updated = await order.save();

  res.json({
    success: true,
    order: updated,
  });
});
