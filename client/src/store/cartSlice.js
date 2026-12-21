import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { cartService } from '../services/cartService';

export const fetchCart = createAsyncThunk(
  'cart/fetchCart',
  async (_, { rejectWithValue }) => {
    try {
      const data = await cartService.getCart();
      return data.items || [];
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const addToCart = createAsyncThunk(
  'cart/addToCart',
  async (
    { product, productId, quantity = 1, size, color, purchaseType = 'Buy' },
    { rejectWithValue }
  ) => {
    try {
      const resolvedId = productId || product?._id || product?.id;
      if (!resolvedId) {
        return rejectWithValue('Invalid product ID');
      }
      const data = await cartService.addToCart({
        productId: resolvedId,
        quantity,
        size: size || product?.sizes?.[0] || 'M',
        color: color || product?.colors?.[0] || 'Blush Pink',
        purchaseType,
      });
      return data.items || [];
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const updateCartItem = createAsyncThunk(
  'cart/updateCartItem',
  async ({ key, itemId, quantity, size, color }, { rejectWithValue }) => {
    try {
      const id = itemId || key;
      const data = await cartService.updateCartItem(id, { quantity, size, color });
      return data.items || [];
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const removeFromCart = createAsyncThunk(
  'cart/removeFromCart',
  async (itemId, { rejectWithValue }) => {
    try {
      const data = await cartService.removeCartItem(itemId);
      return data.items || [];
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const clearCartAsync = createAsyncThunk(
  'cart/clearCartAsync',
  async (_, { rejectWithValue }) => {
    try {
      await cartService.clearCart();
      return [];
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const initialState = {
  items: [],
  previousItems: [],
  drawerOpen: false,
  couponCode: '',
  discountRate: 0,
  loading: false,
  error: null,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    clearCart: (state) => {
      state.items = [];
      state.couponCode = '';
      state.discountRate = 0;
      state.error = null;
    },
    resetCartState: () => ({ ...initialState }),
    applyCoupon: (state, action) => {
      state.couponCode = action.payload.code;
      state.discountRate = action.payload.rate;
    },
    setDrawerOpen: (state, action) => {
      state.drawerOpen = Boolean(action.payload);
    },
    clearCartError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addToCart.pending, (state) => {
        state.error = null;
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(addToCart.rejected, (state, action) => {
        state.error = action.payload;
      })
      // Optimistic quantity update so stepper & header badge update immediately
      .addCase(updateCartItem.pending, (state, action) => {
        state.error = null;
        state.previousItems = state.items.map((item) => ({ ...item }));
        const { key, itemId, quantity, size, color } = action.meta.arg || {};
        const targetId = itemId || key;
        const target = state.items.find((i) => i.key === targetId || i._id === targetId);
        if (target) {
          if (quantity !== undefined) target.quantity = Math.max(1, Number(quantity) || 1);
          if (size) target.size = size;
          if (color) target.color = color;
        }
      })
      .addCase(updateCartItem.fulfilled, (state, action) => {
        state.items = action.payload;
        state.previousItems = [];
      })
      .addCase(updateCartItem.rejected, (state, action) => {
        if (state.previousItems.length) {
          state.items = state.previousItems;
          state.previousItems = [];
        }
        state.error = action.payload;
      })
      // Optimistic item removal so header badge updates immediately
      .addCase(removeFromCart.pending, (state, action) => {
        state.error = null;
        state.previousItems = state.items.map((item) => ({ ...item }));
        const id = action.meta.arg;
        state.items = state.items.filter((item) => item.key !== id && item._id !== id);
      })
      .addCase(removeFromCart.fulfilled, (state, action) => {
        state.items = action.payload;
        state.previousItems = [];
      })
      .addCase(removeFromCart.rejected, (state, action) => {
        if (state.previousItems.length) {
          state.items = state.previousItems;
          state.previousItems = [];
        }
        state.error = action.payload;
      })
      .addCase(clearCartAsync.fulfilled, (state) => {
        state.items = [];
        state.couponCode = '';
        state.discountRate = 0;
      });
  },
});

export const {
  clearCart,
  resetCartState,
  applyCoupon,
  setDrawerOpen,
  clearCartError,
} = cartSlice.actions;

export const selectCartCount = (state) =>
  state.cart.items.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);

export const selectCartSubtotal = (state) =>
  state.cart.items.reduce(
    (sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 0),
    0
  );

export default cartSlice.reducer;
