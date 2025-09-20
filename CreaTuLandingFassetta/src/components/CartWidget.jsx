import React from 'react'
import { useCart } from '../context/CartContext'
import { FaShoppingCart } from 'react-icons/fa'
import { Link } from 'react-router-dom'
export default function CartWidget() {
  const { totalQuantity } = useCart()
  return (
    <Link to="/cart" className="btn btn-outline-light position-relative">
      <FaShoppingCart />
      {totalQuantity > 0 && (
        <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
          {totalQuantity}
        </span>
      )}
    </Link>
  )
}
