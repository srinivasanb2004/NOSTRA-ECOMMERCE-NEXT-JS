export type Product = {
  id: string
  name: string
   description: string
  category: 'Men' | 'Women' | 'Collections'
  subcategory: string
  price: number
  image: string
  featured?: boolean
  color: string
  size: string[]
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Oversized Cotton T-Shirt',
     description: 'Premium heavyweight cotton t-shirt with a relaxed oversized fit.',
    category: 'Men',
    subcategory: 'T-Shirts',
    price: 1299,
    image:
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1200&auto=format&fit=crop',
    featured: true,
    color: 'Black',
    size: ['M', 'L', 'XL'],
  },
  {
    id: '2',
    name: 'Slim Fit Linen Shirt',
     description: 'Premium heavyweight cotton t-shirt with a relaxed oversized fit.',
    category: 'Men',
    subcategory: 'Shirts',
    price: 2199,
    image:
      'https://images.unsplash.com/photo-1603252109303-2751441dd157?q=80&w=1200&auto=format&fit=crop',
    color: 'White',
    size: ['S', 'M', 'L'],
  },
  {
    id: '3',
    name: 'Tailored Blazer',
     description: 'Premium heavyweight cotton t-shirt with a relaxed oversized fit.',
    category: 'Men',
    subcategory: 'Blazers',
    price: 4999,
    image:
      'https://images.unsplash.com/photo-1593032465171-8f0c8d4f5f7b?q=80&w=1200&auto=format&fit=crop',
    featured: true,
    color: 'Navy',
    size: ['M', 'L', 'XL'],
  },
  {
    id: '4',
    name: 'Relaxed Denim Jacket',
     description: 'Premium heavyweight cotton t-shirt with a relaxed oversized fit.',
    category: 'Men',
    subcategory: 'Jackets',
    price: 3599,
    image:
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1200&auto=format&fit=crop',
    color: 'Blue',
    size: ['M', 'L'],
  },
  {
    id: '5',
    name: 'Premium Hoodie',
     description: 'Premium heavyweight cotton t-shirt with a relaxed oversized fit.',
    category: 'Men',
    subcategory: 'Hoodies',
    price: 2799,
    image:
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop',
    color: 'Grey',
    size: ['M', 'L', 'XL'],
  },
  {
    id: '6',
    name: 'Wide Leg Trousers',
     description: 'Premium heavyweight cotton t-shirt with a relaxed oversized fit.',
    category: 'Men',
    subcategory: 'Trousers',
    price: 2499,
    image:
      'https://images.unsplash.com/photo-1506629905607-5b0c6c9f6f0a?q=80&w=1200&auto=format&fit=crop',
    color: 'Beige',
    size: ['S', 'M', 'L'],
  },

  {
    id: '7',
    name: 'Satin Slip Dress',
     description: 'Premium heavyweight cotton t-shirt with a relaxed oversized fit.',
    category: 'Women',
    subcategory: 'Dresses',
    price: 3299,
    image:
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1200&auto=format&fit=crop',
    featured: true,
    color: 'Champagne',
    size: ['S', 'M', 'L'],
  },
  {
    id: '8',
    name: 'Ribbed Knit Top',
     description: 'Premium heavyweight cotton t-shirt with a relaxed oversized fit.',
    category: 'Women',
    subcategory: 'Tops',
    price: 1499,
    image:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200&auto=format&fit=crop',
    color: 'Cream',
    size: ['S', 'M'],
  },
  {
    id: '9',
    name: 'Pleated Midi Skirt',
     description: 'Premium heavyweight cotton t-shirt with a relaxed oversized fit.',
    category: 'Women',
    subcategory: 'Skirts',
    price: 2399,
    image:
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200&auto=format&fit=crop',
    color: 'Brown',
    size: ['S', 'M', 'L'],
  },
  {
    id: '10',
    name: 'Structured Blazer',
     description: 'Premium heavyweight cotton t-shirt with a relaxed oversized fit.',
    category: 'Women',
    subcategory: 'Blazers',
    price: 4599,
    image:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop',
    featured: true,
    color: 'Black',
    size: ['M', 'L'],
  },
  {
    id: '11',
    name: 'Straight Fit Jeans',
     description: 'Premium heavyweight cotton t-shirt with a relaxed oversized fit.',
    category: 'Women',
    subcategory: 'Jeans',
    price: 2599,
    image:
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1200&auto=format&fit=crop',
    color: 'Blue',
    size: ['S', 'M', 'L'],
  },
  {
    id: '12',
    name: 'Cashmere Blend Sweater',
     description: 'Premium heavyweight cotton t-shirt with a relaxed oversized fit.',
    category: 'Women',
    subcategory: 'Sweaters',
    price: 3899,
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop',
    color: 'Camel',
    size: ['S', 'M', 'L'],
  },

  {
    id: '13',
    name: 'Monochrome Capsule Set',
     description: 'Premium heavyweight cotton t-shirt with a relaxed oversized fit.',
    category: 'Collections',
    subcategory: 'Capsule',
    price: 6999,
    image:
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1200&auto=format&fit=crop',
    featured: true,
    color: 'Black',
    size: ['M', 'L'],
  },
  {
    id: '14',
    name: 'Weekend Essentials Pack',
     description: 'Premium heavyweight cotton t-shirt with a relaxed oversized fit.',
    category: 'Collections',
    subcategory: 'Essentials',
    price: 5499,
    image:
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop',
    color: 'Grey',
    size: ['M', 'L', 'XL'],
  },
  {
    id: '15',
    name: 'Travel Edit Collection',
     description: 'Premium heavyweight cotton t-shirt with a relaxed oversized fit.',
    category: 'Collections',
    subcategory: 'Travel',
    price: 7499,
    image:
      'https://images.unsplash.com/photo-1506629905607-5b0c6c9f6f0a?q=80&w=1200&auto=format&fit=crop',
    color: 'Beige',
    size: ['S', 'M', 'L'],
  },
]