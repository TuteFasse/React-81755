import React, { useState } from 'react'
import { useCart } from '../context/CartContext'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase/config'
import { useNavigate } from 'react-router-dom'
export default function CheckoutForm() {
  const { cart, totalPrice, clearCart } = useCart()
  const [buyer, setBuyer] = useState({ name: '', email: '', phone: '' })
  const [loading, setLoading] = useState(false)
  const [orderId, setOrderId] = useState(null)
  const navigate = useNavigate()
  const handleChange = (e) => {
    setBuyer({ ...buyer, [e.target.name]: e.target.value })
  }
  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    const order = {
      buyer,
      items: cart,
      total: totalPrice,
      date: serverTimestamp(),
    }
    try {
      const docRef = await addDoc(collection(db, 'orders'), order)
      setOrderId(docRef.id)
      clearCart()
    } catch (error) {
      alert('Error al generar la orden')
    } finally {
      setLoading(false)
    }
  }
  if (orderId) {
    return (
      <div className="container mt-4">
        <h2>Gracias por tu compra!</h2>
        <p>Tu número de orden es: <strong>{orderId}</strong></p>
        <button className="btn btn-primary" onClick={() => navigate('/')}>Volver al inicio</button>
      </div>
    )
  }
  return (
    <div className="container mt-4">
      <h2>Checkout</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Nombre</label>
          <input type="text" name="name" className="form-control" value={buyer.name} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input type="email" name="email" className="form-control" value={buyer.email} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Teléfono</label>
          <input type="tel" name="phone" className="form-control" value={buyer.phone} onChange={handleChange} required />
        </div>
        <button type="submit" className="btn btn-success" disabled={loading}>
          {loading ? 'Procesando...' : 'Confirmar compra'}
        </button>
      </form>
    </div>
  )
}