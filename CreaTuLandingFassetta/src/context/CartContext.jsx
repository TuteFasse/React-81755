import React, { createContext, useState, useContext } from 'react'
const CartContext = createContext()
export function useCart() {
  return useContext(CartContext)
}
export function CartProvider({ children }) {
  const [cart, setCart] = useState([])
  const addItem = (item, quantity) => {
    setCart(prev => {
      const existing = prev.find(p => p.id === item.id)
      if (existing) {
        return prev.map(p =>
          p.id === item.id ? { ...p, quantity: p.quantity + quantity } : p
        )
      } else {
        return [...prev, { ...item, quantity }]
      }
    })
  }
  const removeItem = (id) => {
    setCart(prev => prev.filter(p => p.id !== id))
  }
  const clearCart = () => setCart([])
  const totalQuantity = cart.reduce((acc, item) => acc + item.quantity, 0)
  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.quantity, 0)
  return (
    <CartContext.Provider value={{ cart, addItem, removeItem, clearCart, totalQuantity, totalPrice }}>
      {children}
    </CartContext.Provider>
  )
}