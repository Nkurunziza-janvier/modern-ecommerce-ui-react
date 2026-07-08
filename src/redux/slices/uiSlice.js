import { createSlice } from '@reduxjs/toolkit'

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    isMobileMenuOpen: false,
    isSearchOpen: false,
    isQuickViewOpen: false,
    quickViewProduct: null,
    isCompareOpen: false,
    isNewsletterOpen: false,
    toasts: [],
    loading: false,
  },
  reducers: {
    toggleMobileMenu: (state) => { state.isMobileMenuOpen = !state.isMobileMenuOpen },
    setMobileMenuOpen: (state, action) => { state.isMobileMenuOpen = action.payload },
    toggleSearch: (state) => { state.isSearchOpen = !state.isSearchOpen },
    setSearchOpen: (state, action) => { state.isSearchOpen = action.payload },
    openQuickView: (state, action) => { state.isQuickViewOpen = true; state.quickViewProduct = action.payload },
    closeQuickView: (state) => { state.isQuickViewOpen = false; state.quickViewProduct = null },
    toggleCompare: (state) => { state.isCompareOpen = !state.isCompareOpen },
    addToast: (state, action) => { state.toasts.push({ id: Date.now(), ...action.payload }) },
    removeToast: (state, action) => { state.toasts = state.toasts.filter(t => t.id !== action.payload) },
    setLoading: (state, action) => { state.loading = action.payload },
  },
})

export const { toggleMobileMenu, setMobileMenuOpen, toggleSearch, setSearchOpen, openQuickView, closeQuickView, toggleCompare, addToast, removeToast, setLoading } = uiSlice.actions
export default uiSlice.reducer
