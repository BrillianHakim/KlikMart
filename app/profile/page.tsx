'use client'
import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import Button from '../../components/Button'

export default function ProfilePage() {
  const { user } = useAuth()
  const [address, setAddress] = useState('')

  if (!user) return <div className="text-center py-10 text-black">Silakan login terlebih dahulu.</div>

  // (Untuk demo: simpan alamat di localStorage pada key users detail — left as exercise)
  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded text-black">
      <h2 className="text-xl font-semibold mb-4">Profil</h2>
      <div><strong>Nama:</strong> {user.user_metadata?.name || '(Nama tidak tersedia)'}</div>
      <div><strong>Email:</strong> {user.email}</div>

      <div className="mt-4">
        <label className="block mb-1">Alamat</label>
        <textarea value={address} onChange={e=>setAddress(e.target.value)} className="w-full border rounded p-2"></textarea>
        <div className="mt-2">
          <Button>Save (demo)</Button>
        </div>
      </div>
    </div>
  )
}
