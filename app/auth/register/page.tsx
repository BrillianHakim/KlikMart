"use client"
import { useState } from "react"
import { supabase } from "@/lib/supabaseClient"

export default function RegisterPage() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleRegister = async () => {
    setError("")

    // Validasi password cocok
    if (password !== confirmPassword) {
      setError("Password dan konfirmasi password tidak sama")
      return
    }

    setLoading(true)
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { name } },
    })

    if (error) {
      setError(error.message)
    } else {
      // ✅ Popup info cek email
      alert("Registrasi berhasil! Silakan cek email kamu untuk verifikasi sebelum login.")
    }

    setLoading(false)
  }

  return (
    <div className="p-6 max-w-md mx-auto text-black bg-white rounded">
      <h1 className="text-xl font-bold mb-4">Register</h1>
      {error && <p className="text-red-500">{error}</p>}

      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border p-2 w-full mb-2"
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="border p-2 w-full mb-2"
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="border p-2 w-full mb-2"
      />
      <input
        type="password"
        placeholder="Confirm Password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        className="border p-2 w-full mb-2"
      />
      <button
        onClick={handleRegister}
        disabled={loading}
        className="bg-yellow-400 px-4 py-2 rounded w-full"
      >
        {loading ? "Loading..." : "Register"}
      </button>
    </div>
  )
}
