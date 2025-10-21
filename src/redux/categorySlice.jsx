import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getProducts } from '../services/ProductService';


export const fetchCategories = createAsyncThunk(
  'category/fetchCategories',
  async () => {
    const products = await getProducts();
    const categories = Array.from(new Set(products.map(p => normalizeCategory(p.category))));
    return ['All', ...categories];
  }
);

function normalizeCategory(value) {
  if (!value) return 'Other';
  const s = String(value).toLowerCase();
  if (s.includes('women')) return 'Women';
  if (s.includes('men')) return 'Men';
  if (s.includes('bag')) return 'Bags';
  if (s.includes('jewel')) return 'Jewelry';
  if (s.includes('elect')) return 'Electronics';
  return value.charAt(0).toUpperCase() + value.slice(1);
}


const categorySlice = createSlice({
  name: 'category',
  initialState: {
    categories: ['All'],
    selected: 'All',
    status: 'idle',
    error: null,
  },
  reducers: {
    setCategory(state, action) {
      state.selected = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error?.message;
      });
  },
});

export const { setCategory } = categorySlice.actions;
export default categorySlice.reducer;
