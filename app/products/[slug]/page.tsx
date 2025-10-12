import { getProductBySlug } from '../../../lib/products'
import { notFound } from 'next/navigation'
import ProductDetailClient from '../../../components/ProductDetailClient'

type Props = { params: { slug: string } }

export default function ProductPage({ params }: Props) {
  const product = getProductBySlug(params.slug)
  if (!product) notFound()

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2">
        <img src={product.image} alt={product.name} className="w-full h-96 object-cover rounded" />
      </div>
      <div className='text-black'>
        <h1 className="text-2xl font-bold">{product.name}</h1>
        <p className="text-gray-600 mt-2">{product.category}</p>
        <div className="text-xl font-semibold mt-4">Rp {product.price.toLocaleString('id')}</div>
        <p className="mt-4 text-gray-700">{product.description}</p>
        <div className="mt-6">
          {/* client-side part: add to cart with qty */}
          <ProductDetailClient product={product} />
        </div>
      </div>
    </div>
  )
}
