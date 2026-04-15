import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';
import toast from 'react-hot-toast';

export const fetchWishlist = createAsyncThunk('wishlist/fetch', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/users/wishlist');
    return data.wishlist;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});

export const toggleWishlist = createAsyncThunk('wishlist/toggle', async (productId, { rejectWithValue }) => {
  try {
    const { data } = await api.post(`/users/wishlist/${productId}`);
    if (data.wishlisted) toast.success('Added to wishlist ❤️');
    else toast.success('Removed from wishlist');
    return { productId, wishlisted: data.wishlisted };
  } catch (err) {
    return rejectWithValue(err.response?.data?.message);
  }
});

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: { items: [], loading: false },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWishlist.fulfilled, (state, action) => { state.items = action.payload; })
      .addCase(toggleWishlist.fulfilled, (state, action) => {
        const { productId, wishlisted } = action.payload;
        if (wishlisted) {
          if (!state.items.find(i => (i._id || i) === productId)) state.items.push(productId);
        } else {
          state.items = state.items.filter(i => (i._id || i) !== productId);
        }
      });
  },
});

export default wishlistSlice.reducer;
