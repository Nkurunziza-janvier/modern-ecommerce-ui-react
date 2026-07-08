import { createSlice } from '@reduxjs/toolkit'

const productSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    featured: [],
    trending: [],
    newArrivals: [],
    bestSellers: [],
    current: null,
    related: [],
    loading: false,
    error: null,
  },
  reducers: {
    setProducts: (state, action) => { state.items = action.payload },
    setFeatured: (state, action) => { state.featured = action.payload },
    setTrending: (state, action) => { state.trending = action.payload },
    setNewArrivals: (state, action) => { state.newArrivals = action.payload },
    setBestSellers: (state, action) => { state.bestSellers = action.payload },
    setCurrentProduct: (state, action) => { state.current = action.payload },
    setRelated: (state, action) => { state.related = action.payload },
    setLoading: (state, action) => { state.loading = action.payload },
    setError: (state, action) => { state.error = action.payload },
  },
})

export const { setProducts, setFeatured, setTrending, setNewArrivals, setBestSellers, setCurrentProduct, setRelated, setLoading, setError } = productSlice.actions
export default productSlice.reducer
