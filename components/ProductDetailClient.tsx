'use client'
import React, { useState } from 'react'
import { Product } from '../types'
import Button from './Button'
import { useCart } from '../context/CartContext'

export default function ProductDetailClient({ product }: { product: Product }) {
  const [qty, setQty] = useState(1)
  const { addToCart } = useCart()

  const handleAdd = () => {
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: qty,
    })
    alert('Produk ditambahkan ke keranjang')
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <label>Qty:</label>
        <input type="number" min={1} value={qty} onChange={e=>setQty(Number(e.target.value))} className="w-20 border rounded px-2 py-1"/>
      </div>
      <Button onClick={handleAdd}>Add to Cart</Button>
    </div>
  )
}
