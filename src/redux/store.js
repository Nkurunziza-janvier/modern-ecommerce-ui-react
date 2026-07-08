import { configureStore } from '@reduxjs/toolkit'
import uiReducer from './slices/uiSlice'
import authReducer from './slices/authSlice'
import productReducer from './slices/productSlice'
import filterReducer from './slices/filterSlice'

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    auth: authReducer,
    products: productReducer,
    filters: filterReducer,
  },
})
