// components/Navbar.tsx
'use client'
import Link from 'next/link'
import React from 'react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { items } = useCart()
  const { user, logout } = useAuth()
  const count = items.reduce((s, i) => s + i.quantity, 0)

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50 bg-white shadow-sm">
      <div className="container px-4 py-3 flex items-center justify-between ">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-md flex items-center justify-center" style={{ background: 'var(--brand)' }}>
            <span className="font-extrabold text-black">K</span>
          </div>
          <div>
            <div className="text-lg font-semibold" style={{ color: 'var(--brand)' }}>Klik<span className="text-[color:var(--text)]">Mart</span></div>
            <div className="text-xs text-gray-500">Belanja mudah & cepat</div>
          </div>
        </Link>
        <div className="flex items-center gap-6">
  {/* Menu kiri */}
  <div className="hidden md:flex items-center gap-5 text-sm text-gray-800">
    <Link href="/products" className="hover:text-[#FCC61D] hover:font-semibold transition">Products</Link>
    <Link href="/orders" className="hover:text-[#FCC61D] hover:font-semibold transition">Orders</Link>
    {/* Cart */}
  <Link href="/cart" className="relative text-gray-800 hover:text-[#FCC61D] hover:font-semibold transition">
    <span className="text-sm">Cart</span>
    {count > 0 && (
      <span className="absolute -top-2 -right-3 inline-flex items-center justify-center px-2 py-1 text-xs font-semibold leading-none text-white bg-red-500 rounded-full">
        {count}
      </span>
    )}
  </Link>
  {/* Auth */}
  {user ? (
    <div className="flex items-center gap-3 text-gray-800">
      <Link href="/profile" className="text-sm hover:text-[#FCC61D] hover:font-semibold transition">{user.name}</Link>
      <button
        onClick={() => logout()}
        className="text-sm text-gray-600 hover:text-[#FCC61D] hover:font-semibold transition"
      >
        Logout
      </button>
    </div>
  ) : (
    <div className="flex items-center gap-3">
      <Link href="/auth/login" className="text-sm text-gray-800 hover:text-[#FCC61D] hover:font-semibold transition">
        Login
      </Link>
      <Link href="/auth/register">
        <button className="px-3 py-1 rounded-md bg-[#FCC61D] text-black font-medium hover:bg-[#e6b319] transition cursor-pointer">
          Register
        </button>
      </Link>
    </div>
  )}
  </div>

  

  
</div>

        
      </div>
    </nav>
  )
}
