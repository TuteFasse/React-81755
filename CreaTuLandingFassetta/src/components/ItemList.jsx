import React from 'react'
import { Link } from 'react-router-dom'
export default function ItemList({ products }) {
  return (
    <div className="row">
      {products.map(product => (
        <div key={product.id} className="col-md-4 mb-3">
          <div className="card h-100">
            <div className="card-body">
              <h5 className="card-title">{product.title}</h5>
              <p className="card-text">{product.description}</p>
              <p className="card-text"><strong>${product.price}</strong></p>
              <Link to={`/item/${product.id}`} className="btn btn-primary">Ver detalle</Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
