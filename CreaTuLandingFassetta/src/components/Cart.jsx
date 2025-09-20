import React from 'react'
import { useCart } from '../context/CartContext'
import CartItem from './CartItem'
import { Link, useNavigate } from 'react-router-dom'
export default function Cart() {
  const { cart, totalPrice, clearCart } = useCart()
  const navigate = useNavigate()
  if (cart.length === 0) {
    return (
      <div className="container mt-4">
        <h2>Tu carrito está vacío</h2>
        <Link to="/">Volver al catálogo</Link>
      </div>
    )
  }
  const handleCheckout = () => {
    navigate('/checkout')
  }
  return (
    <div className="container mt-4">
      <h2>Carrito de compras</h2>
      {cart.map(item => (
        <CartItem key={item.id} item={item} />
      ))}
      <h3>Total: ${totalPrice}</h3>
      <button className="btn btn-danger me-2" onClick={clearCart}>Vaciar carrito</button>
      <button className="btn btn-success" onClick={handleCheckout}>Finalizar compra</button>
    </div>
  )
}
