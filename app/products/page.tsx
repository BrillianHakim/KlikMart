import { getProducts, getCategories } from '../../lib/products'
import ProductGrid from '../../components/ProductGrid'
import Link from 'next/link'

type Props = { searchParams?: { category?: string; sort?: string; min?: string; max?: string } }

export default function ProductsPage({ searchParams }: Props) {
  const all = getProducts()
  const categories = getCategories()

  let items = all.slice()
  if (searchParams?.category) items = items.filter(p => p.category === searchParams.category)
  if (searchParams?.min) items = items.filter(p => p.price >= Number(searchParams.min))
  if (searchParams?.max) items = items.filter(p => p.price <= Number(searchParams.max))
  if (searchParams?.sort === 'price_asc') items.sort((a,b)=>a.price-b.price)
  if (searchParams?.sort === 'price_desc') items.sort((a,b)=>b.price-a.price)

  return (
    <div className='text-black'>
      <div className="flex items-center justify-between mb-6">
  <h1 className="text-2xl font-bold">Catalog</h1>
  <div className="flex gap-2">
    <Link
      href="/products?sort=price_asc"
      className="px-3 py-1 border rounded bg-white hover:bg-yellow-300 hover:shadow-md transition cursor-pointer"
    >
      Harga ↑
    </Link>
    <Link
      href="/products?sort=price_desc"
      className="px-3 py-1 border rounded bg-white hover:bg-yellow-300 hover:shadow-md transition cursor-pointer"
    >
      Harga ↓
    </Link>
  </div>
</div>


      <div className="mb-4">
  <h3 className="font-semibold mb-2">Filter by category</h3>
  <div className="flex flex-wrap gap-2">
    <Link
      href="/products"
      className="px-3 py-1 bg-white rounded border hover:bg-yellow-300 hover:shadow-md transition"
    >
      All
    </Link>
    {categories.map(c => (
      <Link
        key={c}
        href={`/products?category=${encodeURIComponent(c)}`}
        className="px-3 py-1 bg-white rounded border hover:bg-yellow-300 hover:shadow-md transition"
      >
        {c}
      </Link>
    ))}
  </div>
</div>


      <ProductGrid products={items} />
    </div>
  )
}
