'use client'
import React from 'react'
import { useCart } from '../context/CartContext'
import Link from 'next/link'
import Button from './Button'

export default function CartPageClient() {
  const { items, updateQty, removeFromCart, subtotal, clearCart } = useCart()

  if (items.length === 0) {
    return (
      <div className="text-center py-20 text-black">
        <h2 className="text-xl font-semibold mb-4 ">Keranjang kosong</h2>
        <Link href="/products" className="text-blue-600 ">Lanjut belanja</Link>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4 text-black">Keranjang Belanja</h1>
      <div className="space-y-4 text-black">
        {items.map(it => (
          <div key={it.productId} className="flex items-center gap-4 bg-white p-4 rounded">
            <img src={it.image} alt={it.name} className="h-20 w-20 object-cover rounded"/>
            <div className="flex-1">
              <div className="font-medium">{it.name}</div>
              <div className="text-sm text-gray-500">Rp {it.price.toLocaleString('id')}</div>
            </div>
            <div className="flex items-center gap-2">
              <input type="number" min={1} value={it.quantity} onChange={e => updateQty(it.productId, Number(e.target.value))} className="w-20 border rounded px-2 py-1"/>
              <div className="font-semibold">Rp {(it.price * it.quantity).toLocaleString('id')}</div>
              <button className="text-sm text-red-600" onClick={() => removeFromCart(it.productId)}>Remove</button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-end items-center gap-4 text-black">
        <div className="text-lg font-semibold">Subtotal: Rp {subtotal.toLocaleString('id')}</div>
        <Button onClick={clearCart} variant="ghost">Clear</Button>
        <Link href="/checkout"><Button>Checkout</Button></Link>
      </div>
    </div>
  )
}
