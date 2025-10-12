// lib/products.ts
import { Product } from '../types'

export const products: Product[] = [
  // ===== Fashion =====
  {
    id: 'p1',
    name: 'Sneakers Streetwear',
    slug: 'sneakers-streetwear',
    description: 'Sneakers stylish untuk keseharian.',
    price: 450000,
    category: 'Fashion',
    image: '/Sepatu.jpg',
    stock: 12,
    createdAt: '2025-09-01'
  },
  {
    id: 'p7',
    name: 'Jaket Denim Pria',
    slug: 'jaket-denim-pria',
    description: 'Jaket denim keren cocok untuk gaya kasual.',
    price: 320000,
    category: 'Fashion',
    image: '/Jaket Denim.jpg',
    stock: 8,
    createdAt: '2025-09-15'
  },
  {
    id: 'p8',
    name: 'Kemeja Flanel',
    slug: 'kemeja-flanel',
    description: 'Kemeja flanel hangat dengan motif kotak klasik.',
    price: 280000,
    category: 'Fashion',
    image: '/Flanel.webp',
    stock: 10,
    createdAt: '2025-09-18'
  },
  {
    id: 'p9',
    name: 'Tote Bag Kulit',
    slug: 'tote-bag-kulit',
    description: 'Tas kulit elegan untuk aktivitas sehari-hari.',
    price: 500000,
    category: 'Fashion',
    image: '/Tote Bag.png',
    stock: 6,
    createdAt: '2025-09-20'
  },

  // ===== Elektronik Kecil =====
  {
    id: 'p2',
    name: 'Wireless Earbuds',
    slug: 'wireless-earbuds',
    description: 'Earbuds nirkabel dengan kualitas suara baik.',
    price: 750000,
    category: 'Elektronik Kecil',
    image: '/Wirelles.webp',
    stock: 30,
    createdAt: '2025-09-05'
  },
  {
    id: 'p3',
    name: 'Smartwatch Pro',
    slug: 'smartwatch-pro',
    description: 'Smartwatch dengan fitur kesehatan & notifikasi.',
    price: 1250000,
    category: 'Elektronik Kecil',
    image: '/Smartwatch.webp',
    stock: 15,
    createdAt: '2025-09-07'
  },
  {
    id: 'p10',
    name: 'Powerbank 10000mAh',
    slug: 'powerbank-10000mah',
    description: 'Powerbank berkapasitas besar, ringkas, dan cepat.',
    price: 230000,
    category: 'Elektronik Kecil',
    image: '/Powerbank.png',
    stock: 20,
    createdAt: '2025-09-12'
  },
  {
    id: 'p11',
    name: 'Mini Bluetooth Speaker',
    slug: 'mini-bluetooth-speaker',
    description: 'Speaker kecil dengan suara jernih dan bass mantap.',
    price: 350000,
    category: 'Elektronik Kecil',
    image: '/Speaker.jpg',
    stock: 18,
    createdAt: '2025-09-22'
  },

  // ===== Furniture Minimalis =====
  {
    id: 'p4',
    name: 'Meja Minimalis',
    slug: 'meja-minimalis',
    description: 'Meja kayu minimalis untuk ruangan modern.',
    price: 2000000,
    category: 'Furniture Minimalis',
    image: '/Meja.jpg',
    stock: 5,
    createdAt: '2025-08-20'
  },
  {
    id: 'p12',
    name: 'Kursi Rotan Modern',
    slug: 'kursi-rotan-modern',
    description: 'Kursi rotan dengan desain minimalis dan kuat.',
    price: 950000,
    category: 'Furniture Minimalis',
    image: '/Kursi Rotan.png',
    stock: 8,
    createdAt: '2025-09-03'
  },
  {
    id: 'p13',
    name: 'Rak Buku Kayu',
    slug: 'rak-buku-kayu',
    description: 'Rak buku bergaya Scandinavian untuk ruang tamu.',
    price: 750000,
    category: 'Furniture Minimalis',
    image: '/Rak BUku.jpg',
    stock: 4,
    createdAt: '2025-09-14'
  },
  {
    id: 'p14',
    name: 'Lampu Meja Estetik',
    slug: 'lampu-meja-estetik',
    description: 'Lampu meja dengan cahaya hangat dan desain elegan.',
    price: 180000,
    category: 'Furniture Minimalis',
    image: '/Lampu.jpg',
    stock: 12,
    createdAt: '2025-09-23'
  },

  // ===== Produk Digital =====
  {
    id: 'p5',
    name: 'E-book Belajar React',
    slug: 'ebook-react',
    description: 'E-book praktis belajar React dan Next.js.',
    price: 150000,
    category: 'Produk Digital',
    image: '/React.jpg',
    stock: 999,
    createdAt: '2025-06-10'
  },
  {
    id: 'p15',
    name: 'Template Desain CV',
    slug: 'template-desain-cv',
    description: 'Template CV modern untuk melamar pekerjaan.',
    price: 80000,
    category: 'Produk Digital',
    image: '/desaincv.png',
    stock: 999,
    createdAt: '2025-09-02'
  },
  {
    id: 'p16',
    name: 'Preset Lightroom Nature',
    slug: 'preset-lightroom-nature',
    description: 'Preset Lightroom untuk foto alam dan outdoor.',
    price: 60000,
    category: 'Produk Digital',
    image: '/preset.jpg',
    stock: 999,
    createdAt: '2025-09-08'
  },
  {
    id: 'p17',
    name: 'Kursus Online UI/UX',
    slug: 'kursus-online-uiux',
    description: 'Belajar dasar desain antarmuka dari nol.',
    price: 300000,
    category: 'Produk Digital',
    image: '/kursus.png',
    stock: 999,
    createdAt: '2025-09-19'
  },

  // ===== Makanan & Minuman =====
  {
    id: 'p6',
    name: 'Kopi Arabica Lokal',
    slug: 'kopi-arabica-lokal',
    description: 'Kopi giling lokal, rasa khas Nusantara.',
    price: 120000,
    category: 'Makanan & Minuman',
    image: '/kopi.jpg',
    stock: 40,
    createdAt: '2025-09-10'
  },
  {
    id: 'p18',
    name: 'Madu Murni 250ml',
    slug: 'madu-murni-250ml',
    description: 'Madu alami dari peternak lokal tanpa bahan tambahan.',
    price: 85000,
    category: 'Makanan & Minuman',
    image: '/madu.jpeg',
    stock: 25,
    createdAt: '2025-09-13'
  },
  {
    id: 'p19',
    name: 'Cokelat Premium Bar',
    slug: 'cokelat-premium-bar',
    description: 'Cokelat Belgia dengan rasa lembut dan manis seimbang.',
    price: 55000,
    category: 'Makanan & Minuman',
    image: '/cokelat.jpg',
    stock: 60,
    createdAt: '2025-09-21'
  },
  {
    id: 'p20',
    name: 'Keripik Pisang Cokelat',
    slug: 'keripik-pisang-cokelat',
    description: 'Cemilan renyah dari pisang dengan balutan cokelat.',
    price: 35000,
    category: 'Makanan & Minuman',
    image: '/keripik.jpg',
    stock: 50,
    createdAt: '2025-09-25'
  }
]

export function getProducts() {
  return products
}

export function getProductBySlug(slug: string) {
  return products.find(p => p.slug === slug)
}

export function getCategories() {
  return Array.from(new Set(products.map(p => p.category)))
}
