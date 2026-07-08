import React, { createContext, useContext, useReducer, useCallback } from 'react'

const CompareContext = createContext()

function compareReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE':
      const exists = state.items.some(i => i.id === action.payload.id)
      if (exists) {
        return { ...state, items: state.items.filter(i => i.id !== action.payload.id) }
      }
      if (state.items.length >= 4) return state
      return { ...state, items: [...state.items, action.payload] }
    case 'REMOVE':
      return { ...state, items: state.items.filter(i => i.id !== action.payload.id) }
    case 'CLEAR':
      return { ...state, items: [] }
    default:
      return state
  }
}

export function CompareProvider({ children }) {
  const [state, dispatch] = useReducer(compareReducer, { items: [] })

  const toggleCompare = useCallback((item) => dispatch({ type: 'TOGGLE', payload: item }), [])
  const removeFromCompare = useCallback((item) => dispatch({ type: 'REMOVE', payload: item }), [])
  const clearCompare = useCallback(() => dispatch({ type: 'CLEAR' }), [])
  const isInCompare = useCallback((id) => state.items.some(i => i.id === id), [state.items])

  return (
    <CompareContext.Provider value={{ items: state.items, toggleCompare, removeFromCompare, clearCompare, isInCompare }}>
      {children}
    </CompareContext.Provider>
  )
}

export function useCompare() {
  const context = useContext(CompareContext)
  if (!context) throw new Error('useCompare must be used within CompareProvider')
  return context
}
