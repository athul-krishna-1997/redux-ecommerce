import { configureStore } from '@reduxjs/toolkit';
import productsReducer from '../redux/ProductSlice';
import categoryReducer from '../redux/categorySlice';

export const store = configureStore({
  reducer: {
    products: productsReducer,
    category: categoryReducer,
  },
});
