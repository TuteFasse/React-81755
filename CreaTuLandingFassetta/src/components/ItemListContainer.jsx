import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { collection, getDocs, query, where } from 'firebase/firestore'
import { db } from '../firebase/config'
import ItemList from './ItemList'
export default function ItemListContainer({ greeting }) {
  const { categoryId } = useParams()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    setLoading(true)
    const productsRef = collection(db, 'products')
    const q = categoryId ? query(productsRef, where('category', '==', categoryId)) : productsRef
    getDocs(q)
      .then(snapshot => {
        const prods = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
        setProducts(prods)
      })
      .finally(() => setLoading(false))
  }, [categoryId])
  if (loading) return <p className="container mt-4">Cargando productos...</p>
  return (
    <div className="container mt-4">
      <h2>{greeting}</h2>
      <ItemList products={products} />
    </div>
  )
}
