import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { wishlistService } from '../services/wishlistService';

export const fetchWishlist = createAsyncThunk(
  'wishlist/fetchWishlist',
  async (_, { rejectWithValue }) => {
    try {
      const data = await wishlistService.getWishlist();
      return data.products || [];
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const addToWishlist = createAsyncThunk(
  'wishlist/addToWishlist',
  async (productOrId, { rejectWithValue }) => {
    try {
      const productId =
        typeof productOrId === 'string'
          ? productOrId
          : productOrId?._id || productOrId?.id;
      if (!productId) return rejectWithValue('Invalid product ID');

      const data = await wishlistService.addToWishlist(productId);
      return data.products || [];
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const removeWishlistItem = createAsyncThunk(
  'wishlist/removeWishlistItem',
  async (productOrId, { rejectWithValue }) => {
    try {
      const productId =
        typeof productOrId === 'string'
          ? productOrId
          : productOrId?._id || productOrId?.id;
      if (!productId) return rejectWithValue('Invalid product ID');

      const data = await wishlistService.removeFromWishlist(productId);
      return data.products || [];
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const toggleWishlistItem = createAsyncThunk(
  'wishlist/toggleWishlistItem',
  async (product, { getState, rejectWithValue }) => {
    try {
      const productId = product?._id || product?.id;
      if (!productId) return rejectWithValue('Invalid product ID');

      const exists = getState().wishlist.items.some(
        (item) => (item._id || item.id) === productId
      );

      const data = exists
        ? await wishlistService.removeFromWishlist(productId)
        : await wishlistService.addToWishlist(productId);

      return data.products || [];
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const initialState = {
  items: [],
  loading: false,
  error: null,
};

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    clearWishlist: (state) => {
      state.items = [];
      state.error = null;
    },
    resetWishlistState: () => ({ ...initialState }),
    clearWishlistError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWishlist.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWishlist.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchWishlist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addToWishlist.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(addToWishlist.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(removeWishlistItem.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(removeWishlistItem.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(toggleWishlistItem.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(toggleWishlistItem.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export const { clearWishlist, resetWishlistState, clearWishlistError } = wishlistSlice.actions;
export default wishlistSlice.reducer;
