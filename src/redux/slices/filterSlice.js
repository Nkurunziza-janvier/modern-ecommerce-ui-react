import { createSlice } from '@reduxjs/toolkit'

const filterSlice = createSlice({
  name: 'filters',
  initialState: {
    category: null,
    brand: null,
    priceRange: [0, 1000],
    colors: [],
    sizes: [],
    rating: null,
    availability: null,
    discount: null,
    sortBy: 'newest',
    searchQuery: '',
    viewMode: 'grid',
    currentPage: 1,
    itemsPerPage: 12,
  },
  reducers: {
    setCategory: (state, action) => { state.category = action.payload; state.currentPage = 1 },
    setBrand: (state, action) => { state.brand = action.payload; state.currentPage = 1 },
    setPriceRange: (state, action) => { state.priceRange = action.payload; state.currentPage = 1 },
    toggleColor: (state, action) => {
      const color = action.payload
      state.colors = state.colors.includes(color) ? state.colors.filter(c => c !== color) : [...state.colors, color]
      state.currentPage = 1
    },
    toggleSize: (state, action) => {
      const size = action.payload
      state.sizes = state.sizes.includes(size) ? state.sizes.filter(s => s !== size) : [...state.sizes, size]
      state.currentPage = 1
    },
    setRating: (state, action) => { state.rating = action.payload; state.currentPage = 1 },
    setAvailability: (state, action) => { state.availability = action.payload; state.currentPage = 1 },
    setDiscount: (state, action) => { state.discount = action.payload; state.currentPage = 1 },
    setSortBy: (state, action) => { state.sortBy = action.payload },
    setSearchQuery: (state, action) => { state.searchQuery = action.payload; state.currentPage = 1 },
    setViewMode: (state, action) => { state.viewMode = action.payload },
    setCurrentPage: (state, action) => { state.currentPage = action.payload },
    resetFilters: (state) => {
      state.category = null; state.brand = null; state.priceRange = [0, 1000]
      state.colors = []; state.sizes = []; state.rating = null
      state.availability = null; state.discount = null; state.currentPage = 1
    },
  },
})

export const { setCategory, setBrand, setPriceRange, toggleColor, toggleSize, setRating, setAvailability, setDiscount, setSortBy, setSearchQuery, setViewMode, setCurrentPage, resetFilters } = filterSlice.actions
export default filterSlice.reducer
