import express from 'express';
import {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
  clearWishlist,
} from '../controllers/wishlistController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// All wishlist endpoints require authentication and are scoped to req.user._id
router.use(protect);

router
  .route('/')
  .get(getWishlist)
  .post(addToWishlist)
  .delete(clearWishlist);

router
  .route('/:productId')
  .post(addToWishlist)
  .delete(removeFromWishlist);

export default router;
