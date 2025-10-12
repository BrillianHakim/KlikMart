'use client'
import React, { useState } from 'react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { v4 as uuidv4 } from 'uuid'
import Button from './Button'

export default function CheckoutClient() {
  const { items, subtotal, clearCart } = useCart()
  const { user } = useAuth()
  const [address, setAddress] = useState('')
  const [payment, setPayment] = useState('cod')
  const [message, setMessage] = useState('')

  const handleSubmit = () => {
    if (!user) return alert('Silakan login terlebih dahulu')
    if (!address) return alert('Isi alamat pengiriman')
    const ordersRaw = localStorage.getItem('ecomer_orders') || '[]'
    const orders = JSON.parse(ordersRaw)
    const newOrder = {
      id: uuidv4(),
      userId: user.id,
      items,
      shippingAddress: address,
      paymentMethod: payment,
      total: subtotal,
      status: 'pending',
      createdAt: new Date().toISOString()
    }
    orders.push(newOrder)
    localStorage.setItem('ecomer_orders', JSON.stringify(orders))
    clearCart()
    setMessage('Pesanan berhasil dibuat! (mock)')
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded text-black">
      <h2 className="text-xl font-semibold mb-4">Checkout</h2>
      <div className="mb-4">
        <label className="block mb-1">Alamat Pengiriman</label>
        <textarea value={address} onChange={e=>setAddress(e.target.value)} className="w-full border rounded p-2" rows={3} />
      </div>
      <div className="mb-4">
        <label className="block mb-1">Metode Pembayaran</label>
        <select value={payment} onChange={e=>setPayment(e.target.value)} className="w-full border rounded p-2">
          <option value="cod">Cash on Delivery</option>
          <option value="transfer">Transfer Bank (dummy)</option>
        </select>
      </div>

      <div className="mb-4">
        <h3 className="font-medium">Ringkasan Pesanan</h3>
        <div>Jumlah item: {items.length}</div>
        <div>Subtotal: Rp {subtotal.toLocaleString('id')}</div>
      </div>

      <div className="flex gap-3">
        <Button onClick={handleSubmit}>Place Order (dummy)</Button>
      </div>

      {message && <div className="mt-4 text-green-600">{message}</div>}
    </div>
  )
}
