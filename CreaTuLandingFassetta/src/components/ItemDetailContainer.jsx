import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../firebase/config'
import ItemDetail from './ItemDetail'
export default function ItemDetailContainer() {
  const { itemId } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  useEffect(() => {
    setLoading(true)
    const docRef = doc(db, 'products', itemId)
    getDoc(docRef)
      .then(docSnap => {
        if (docSnap.exists()) {
          setProduct({ id: docSnap.id, ...docSnap.data() })
          setError(null)
        } else {
          setError('Producto no encontrado')
        }
      })
      .catch(() => setError('Error al cargar el producto'))
      .finally(() => setLoading(false))
  }, [itemId])
  if (loading) return <p className="container mt-4">Cargando detalle...</p>
  if (error) return <p className="container mt-4 text-danger">{error}</p>
  return (
    <div className="container mt-4">
      <ItemDetail product={product} />
    </div>
  )
}