import { createSlice } from '@reduxjs/toolkit'

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    isAuthenticated: false,
    loading: false,
    error: null,
  },
  reducers: {
    loginStart: (state) => { state.loading = true; state.error = null },
    loginSuccess: (state, action) => { state.loading = false; state.user = action.payload; state.isAuthenticated = true },
    loginFailure: (state, action) => { state.loading = false; state.error = action.payload },
    logout: (state) => { state.user = null; state.isAuthenticated = false; state.error = null },
    registerStart: (state) => { state.loading = true; state.error = null },
    registerSuccess: (state, action) => { state.loading = false; state.user = action.payload; state.isAuthenticated = true },
    registerFailure: (state, action) => { state.loading = false; state.error = action.payload },
    updateUser: (state, action) => { state.user = { ...state.user, ...action.payload } },
    clearError: (state) => { state.error = null },
  },
})

export const { loginStart, loginSuccess, loginFailure, logout, registerStart, registerSuccess, registerFailure, updateUser, clearError } = authSlice.actions
export default authSlice.reducer
