import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';
import toast from 'react-hot-toast';

export const fetchCart = createAsyncThunk('cart/fetchCart', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/cart');
    return data.cart;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});

export const addToCart = createAsyncThunk('cart/addToCart', async ({ productId, quantity = 1 }, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/cart', { productId, quantity });
    toast.success('Added to cart!');
    return data.cart;
  } catch (err) {
    toast.error(err.response?.data?.message || 'Failed to add');
    return rejectWithValue(err.response?.data?.message);
  }
});

export const updateCartItem = createAsyncThunk('cart/updateCartItem', async ({ itemId, quantity }, { rejectWithValue }) => {
  try {
    const { data } = await api.put(`/cart/${itemId}`, { quantity });
    return data.cart;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});

export const removeFromCart = createAsyncThunk('cart/removeFromCart', async (itemId, { rejectWithValue }) => {
  try {
    const { data } = await api.delete(`/cart/${itemId}`);
    toast.success('Item removed');
    return data.cart;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});

export const clearCart = createAsyncThunk('cart/clearCart', async () => {
  await api.delete('/cart');
  return { items: [] };
});

export const applyCoupon = createAsyncThunk('cart/applyCoupon', async (couponCode, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/cart/coupon', { couponCode });
    toast.success('Coupon applied!');
    return data.cart;
  } catch (err) {
    toast.error(err.response?.data?.message || 'Invalid coupon');
    return rejectWithValue(err.response?.data?.message);
  }
});

// Local cart for guests
const loadLocalCart = () => {
  try { return JSON.parse(localStorage.getItem('guestCart')) || []; }
  catch { return []; }
};

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
    localItems: loadLocalCart(),
    subtotal: 0,
    totalItems: 0,
    discountAmount: 0,
    couponCode: null,
    loading: false,
    error: null,
  },
  reducers: {
    addLocalItem: (state, action) => {
      const { product, quantity = 1 } = action.payload;
      const idx = state.localItems.findIndex(i => i.product._id === product._id);
      if (idx > -1) state.localItems[idx].quantity += quantity;
      else state.localItems.push({ product, quantity, price: product.price });
      localStorage.setItem('guestCart', JSON.stringify(state.localItems));
      toast.success('Added to cart!');
    },
    removeLocalItem: (state, action) => {
      state.localItems = state.localItems.filter(i => i.product._id !== action.payload);
      localStorage.setItem('guestCart', JSON.stringify(state.localItems));
    },
    updateLocalItem: (state, action) => {
      const { productId, quantity } = action.payload;
      const idx = state.localItems.findIndex(i => i.product._id === productId);
      if (idx > -1) {
        if (quantity <= 0) state.localItems.splice(idx, 1);
        else state.localItems[idx].quantity = quantity;
      }
      localStorage.setItem('guestCart', JSON.stringify(state.localItems));
    },
    clearLocalCart: (state) => {
      state.localItems = [];
      localStorage.removeItem('guestCart');
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (state) => { state.loading = true; })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload?.items || [];
        state.subtotal = action.payload?.subtotal || 0;
        state.totalItems = action.payload?.totalItems || 0;
        state.discountAmount = action.payload?.discountAmount || 0;
        state.couponCode = action.payload?.couponCode || null;
      })
      .addCase(fetchCart.rejected, (state) => { state.loading = false; })
      .addMatcher(
        (action) => ['cart/addToCart', 'cart/updateCartItem', 'cart/removeFromCart', 'cart/clearCart', 'cart/applyCoupon'].some(t => action.type === `${t}/fulfilled`),
        (state, action) => {
          state.loading = false;
          state.items = action.payload?.items || [];
          state.subtotal = action.payload?.subtotal || 0;
          state.totalItems = action.payload?.totalItems || 0;
          state.discountAmount = action.payload?.discountAmount || 0;
          state.couponCode = action.payload?.couponCode || null;
        }
      );
  },
});

export const { addLocalItem, removeLocalItem, updateLocalItem, clearLocalCart } = cartSlice.actions;
export default cartSlice.reducer;
