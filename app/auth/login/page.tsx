'use client'
import React, { useState } from 'react'
import { useAuth } from '../../../context/AuthContext'
import { useRouter } from 'next/navigation'
import Button from '../../../components/Button'

export default function LoginPage() {
  const { login } = useAuth()
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handle = async (e: React.FormEvent) => {
    e.preventDefault()
    const user = await login(email, password)
    if (!user) {
      alert('Email/password salah')
      return
    }
    router.push('/profile')
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded text-black">
      <h2 className="text-xl font-semibold mb-4">Login</h2>
      <form onSubmit={handle} className="space-y-3">
        <input
          required
          type="email"
          value={email}
          onChange={e=>setEmail(e.target.value)}
          placeholder="Email"
          className="w-full border rounded px-3 py-2 text-black"
        />
        <input
          required
          type="password"
          value={password}
          onChange={e=>setPassword(e.target.value)}
          placeholder="Password"
          className="w-full border rounded px-3 py-2 text-black"
        />
        <Button type="submit">Login</Button>
      </form>
    </div>
  )
}
