import React, { useState } from 'react'
export default function ItemCount({ stock, initial, onAdd }) {
  const [count, setCount] = useState(initial)
  const increment = () => {
    if (count < stock) setCount(count + 1)
  }
  const decrement = () => {
    if (count > 1) setCount(count - 1)
  }
  return (
    <div>
      <div className="d-flex align-items-center mb-2">
        <button className="btn btn-secondary me-2" onClick={decrement}>-</button>
        <span>{count}</span>
        <button className="btn btn-secondary ms-2" onClick={increment}>+</button>
      </div>
      <button className="btn btn-primary" onClick={() => onAdd(count)}>Agregar al carrito</button>
    </div>
  )
}