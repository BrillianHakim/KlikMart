'use client'
import React, { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { Order } from '../../types'

export default function OrdersPage() {
  const { user } = useAuth()
  const [orders, setOrders] = useState<Order[] | null>(null)

  useEffect(() => {
    if (!user) return
    const raw = localStorage.getItem('ecomer_orders') || '[]'
    const all = JSON.parse(raw) as Order[]
    setOrders(all.filter(o => o.userId === user.id))
  }, [user])

  if (!user) return <div className="text-center py-10 text-black">Silakan login untuk melihat riwayat pesanan.</div>

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4 text-black">Riwayat Pesanan</h1>
      {orders?.length === 0 && <div>Belum ada pesanan.</div>}
      <div className="space-y-4 text-black">
        {orders?.map(o => (
          <div key={o.id} className="bg-white p-4 rounded shadow">
            <div className="flex justify-between">
              <div><strong>ID:</strong> {o.id}</div>
              <div className="text-sm text-gray-500">{new Date(o.createdAt).toLocaleString()}</div>
            </div>
            <div className="mt-2">
              <strong>Status:</strong> {o.status}
            </div>
            <div className="mt-2">
              <strong>Total:</strong> Rp {o.total.toLocaleString('id')}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
