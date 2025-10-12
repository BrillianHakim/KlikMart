// app/layout.tsx
import './globals.css'
import { ReactNode } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { CartProvider } from '../context/CartContext'
import { AuthProvider } from '../context/AuthContext'

export const metadata = {
  title: 'KlikMart - Demo E-commerce',
  description: 'KlikMart demo store built with Next.js 14 and TailwindCSS',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <body>
        <AuthProvider>
          <CartProvider>
            <div className="min-h-screen flex flex-col bg-dark text-white">
              <Navbar />
              <main className="flex-1 container mx-auto px-4 py-8">{children}</main>
              <Footer />
            </div>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
