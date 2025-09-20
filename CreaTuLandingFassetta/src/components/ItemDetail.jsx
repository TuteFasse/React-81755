import React, { useState } from 'react'
import ItemCount from './ItemCount'
import { useCart } from '../context/CartContext'
export default function ItemDetail({ product }) {
  const [added, setAdded] = useState(false)
  const { addItem } = useCart()
  const handleAdd = (quantity) => {
    addItem(product, quantity)
    setAdded(true)
  }
  return (
    <div className="card">
      <div className="card-body">
        <h3>{product.title}</h3>
        <p>{product.description}</p>
        <p><strong>Precio: </strong>${product.price}</p>
        {!added ? (
          <ItemCount stock={product.stock || 10} initial={1} onAdd={handleAdd} />
        ) : (
          <p className="text-success">Producto agregado al carrito</p>
        )}
      </div>
    </div>
  )
}