// components/ProductCard.tsx
'use client'
import React from 'react'
import Link from 'next/link'
import Button from './Button'
import { Product } from '../types'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart()

  const handleAdd = () => {
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1
    })
  }

  return (
    <div className="bg-white text-[color:var(--text)] rounded-lg shadow-card p-4 flex flex-col transform transition hover:-translate-y-1 hover:shadow-lg">
      <Link href={`/products/${product.slug}`} className="block overflow-hidden rounded-md">
        <img src={product.image} alt={product.name} className="h-44 w-full object-cover rounded-md" />
      </Link>

      <div className="mt-3 flex-1">
        <h3 className="text-sm font-medium line-clamp-2">{product.name}</h3>
        <p className="text-xs text-gray-500 mt-1">{product.category}</p>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div>
          <div className="text-sm text-gray-600">Rp {product.price.toLocaleString('id')}</div>
        </div>
        <Button onClick={handleAdd} variant="primary">Add</Button>
      </div>
    </div>
  )
}
