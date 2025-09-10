import { createContext, useContext, useReducer, useMemo, useEffect } from 'react'
import { useAuth } from './AuthContext.jsx'
import { useProducts } from './ProductContext.jsx'
import { getCart, addCartItem, updateCartItem, removeCartItem } from '../api/cart.js'

const CartContext = createContext()

const MAX_CART_QUANTITY = 10
const initialState = { items: [], savedForLater: [] }

function cartReducer(state, action) {
  switch (action.type) {
    case 'SET_ITEMS':
      return { ...state, items: action.items }
    case 'ADD': {
      const existing = state.items.find(i => i.id === action.item.id)
      if (existing) {
        const newQuantity = existing.quantity + (action.quantity || 1)
        if (newQuantity > MAX_CART_QUANTITY) {
          alert('Your cart is full.')
          return state
        }
        return {
          ...state,
          items: state.items.map(i => i.id === action.item.id ? { ...i, quantity: newQuantity } : i)
        }
      }
      const newItemQuantity = action.quantity || 1
      if (newItemQuantity > MAX_CART_QUANTITY) {
        alert('Your cart is full.')
        return state
      }
      return { ...state, items: [...state.items, { ...action.item, quantity: newItemQuantity }] }
    }
    case 'REMOVE':
      return { ...state, items: state.items.filter(i => i.id !== action.id) }
    case 'UPDATE_QTY':
      if (action.quantity > MAX_CART_QUANTITY) {
        alert('Your cart is full.')
        return state
      }
      return { ...state, items: state.items.map(i => i.id === action.id ? { ...i, quantity: action.quantity } : i) }
    case 'SAVE_FOR_LATER':
      const itemToSave = state.items.find(i => i.id === action.id)
      if (itemToSave) {
        return {
          ...state,
          items: state.items.filter(i => i.id !== action.id),
          savedForLater: [...state.savedForLater, { ...itemToSave, quantity: 1 }]
        }
      }
      return state
    case 'MOVE_TO_CART':
      const itemToMove = state.savedForLater.find(i => i.id === action.id)
      if (itemToMove) {
        return {
          ...state,
          savedForLater: state.savedForLater.filter(i => i.id !== action.id),
          items: [...state.items, itemToMove]
        }
      }
      return state
    case 'REMOVE_FROM_SAVED':
      return { ...state, savedForLater: state.savedForLater.filter(i => i.id !== action.id) }
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const { token } = useAuth()
  const { products } = useProducts()
  const [state, dispatch] = useReducer(cartReducer, initialState)

  // helper to enrich items with product details
  const hydrate = (rawItems) => {
    const map = new Map(products.map(p => [p.id, p]))
    return rawItems.map(ri => {
      const p = map.get(ri.product_id || ri.id)
      return {
        id: ri.product_id || ri.id,
        quantity: ri.quantity ?? 1,
        name: p?.name,
        imageUrl: p?.imageUrl,
        price: p?.price,
        offerPrice: p?.offerPrice,
      }
    })
  }

  useEffect(() => {
    const load = async () => {
      if (!token) {
        dispatch({ type: 'SET_ITEMS', items: [] })
        return
      }
      try {
        const items = await getCart({ token })
        dispatch({ type: 'SET_ITEMS', items: hydrate(items) })
      } catch {}
    }
    load()
    // re-hydrate when products list changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, products])

  const addToCart = async (item, quantity = 1) => {
    dispatch({ type: 'ADD', item: { id: item.id, name: item.name, imageUrl: item.imageUrl, price: item.price, offerPrice: item.offerPrice }, quantity })
    if (token) {
      try { await addCartItem({ token, product_id: item.id, quantity }) } catch {}
    }
  }
  const removeFromCart = async (id) => {
    dispatch({ type: 'REMOVE', id })
    if (token) {
      try { await removeCartItem({ token, product_id: id }) } catch {}
    }
  }
  const updateQuantity = async (id, quantity) => {
    dispatch({ type: 'UPDATE_QTY', id, quantity })
    if (token) {
      try { await updateCartItem({ token, product_id: id, quantity }) } catch {}
    }
  }
  const saveForLater = (id) => dispatch({ type: 'SAVE_FOR_LATER', id })
  const moveToCart = (id) => dispatch({ type: 'MOVE_TO_CART', id })
  const removeFromSaved = (id) => dispatch({ type: 'REMOVE_FROM_SAVED', id })

  const total = useMemo(() => state.items.reduce((sum, i) => sum + Number(i.offerPrice ?? i.price ?? 0) * i.quantity, 0), [state.items])
  const itemCount = useMemo(() => state.items.reduce((sum, i) => sum + i.quantity, 0), [state.items])

  const value = useMemo(() => ({ 
    ...state, 
    addToCart, 
    removeFromCart, 
    updateQuantity, 
    saveForLater,
    moveToCart,
    removeFromSaved,
    total, 
    itemCount 
  }), [state, total, itemCount])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)



