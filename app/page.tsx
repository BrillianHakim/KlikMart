// app/page.tsx (hanya bagian atas / banner — ganti seluruh file jika perlu)
import Link from 'next/link'
import { getProducts, getCategories } from '../lib/products'
import ProductGrid from '../components/ProductGrid'


export default function Home() {
  const products = getProducts()
  const categories = getCategories()
  const latest = products.slice().sort((a,b)=> +new Date(b.createdAt) - +new Date(a.createdAt)).slice(0,4)

  return (
    <div>
      {/* Banner */}
      <section className="rounded-md p-8 mb-8 bg-gradient-to-r from-brand to-brand-dark">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-xl">
            <h1 className="text-3xl font-bold" style={{ color: 'var(--text)', opacity: 1 }}>
              Promo Spesial KlikMart — Diskon sampai 30%
            </h1>
            <p className="mt-3" style={{ color: 'rgba(15,23,42,0.85)' }}>
              Gratis ongkir untuk pembelian di atas Rp 1.000.000. Nikmati promo harian kami!
            </p>

          </div>

          <div className="w-64 h-40 flex items-center justify-center">
            <img src="/Diskon.png" alt="Promo" className="w-full h-full object-contain" />
          </div>
        </div>
      </section>


      
 {/* Kategori */}
<section className="mb-8 text-black">
  <h2 className="text-xl font-semibold mb-4">Kategori</h2>
  <div className="flex gap-3 flex-wrap">
    {categories.map(c => (
      <Link
        key={c}
        href={`/products?category=${encodeURIComponent(c)}`}
        className="px-3 py-2 bg-white text-black rounded border shadow-sm hover:bg-yellow-300 hover:shadow-md transition cursor-pointer"
      >
        {c}
      </Link>
    ))}
  </div>
</section>



      {/* Produk terbaru/populer */}
      <section>
        <h2 className="text-xl font-semibold mb-4 text-black">Produk Terbaru</h2>
        <ProductGrid products={latest} />
      </section>
    </div>
  )
}
