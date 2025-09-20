import React from 'react'
import { useCart } from '../context/CartContext'
export default function CartItem({ item }) {
  const { removeItem } = useCart()
  return (
    <div className="d-flex justify-content-between align-items-center border p-2 mb-2">
      <div>
        <h5>{item.title}</h5>
        <p>Cantidad: {item.quantity}</p>
        <p>Subtotal: ${item.price * item.quantity}</p>
      </div>
      <button className="btn btn-outline-danger" onClick={() => removeItem(item.id)}>Eliminar</button>
    </div>
  )
}
