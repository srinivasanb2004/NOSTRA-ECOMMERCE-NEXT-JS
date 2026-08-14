import { PrismaClient } from '@prisma/client'
import { faker } from '@faker-js/faker'
import { menImages, collectionImages, sneakerImages, capImages, jacketImages, accessoryImages } from '../lib/fashion-images'

const prisma = new PrismaClient()
const menSub = ['T-Shirts', 'Shirts', 'Polos', 'Jeans', 'Baggy Pants', 'Hoodies', 'Trousers']
const collectionSub = ['Polos', 'Jeans', 'Baggy Pants', 'Streetwear', 'T-Shirts', 'Shirts', 'Trousers']
const sneakerSub = ['Low Tops', 'Retro Runners', 'Chunky Soles', 'White Sneakers', 'High Tops']
const colors = ['Black', 'White', 'Blue', 'Brown', 'Beige', 'Grey', 'Red']
const apparelSizes = ['S', 'M', 'L', 'XL']
const shoeSizes = ['6', '7', '8', '9', '10', '11']

function imagePoolFor(category: string, subcategory: string) {
  if (subcategory === 'Caps') return capImages
  if (subcategory === 'Jackets') return jacketImages
  if (subcategory === 'Accessories') return accessoryImages
  if (category === 'Sneakers') return sneakerImages
  if (category === 'Collections') return collectionImages
  return menImages
}

function productName(category: string, subcategory: string, index: number) {
  if (subcategory === 'Caps') return `${['Classic', 'Varsity', 'Canvas', 'Street', 'Logo'][index % 5]} ${['Baseball Cap', 'Dad Cap', 'Snapback'][index % 3]}`
  if (subcategory === 'Jackets') return `${['Washed', 'Utility', 'Urban', 'Classic', 'Oversized'][index % 5]} ${['Denim Jacket', 'Bomber Jacket', 'Workwear Jacket'][index % 3]}`
  if (subcategory === 'Accessories') return `${['Everyday', 'Street', 'Premium', 'Utility', 'Minimal'][index % 5]} ${['Crossbody Bag', 'Backpack', 'Watch', 'Sunglasses'][index % 4]}`
  if (category === 'Sneakers') return `${faker.color.human()} ${subcategory} Sneakers`
  return faker.commerce.productName()
}

function makeProduct(category: string, subcategory: string, index: number) {
  const sneaker = category === 'Sneakers'
  const name = productName(category, subcategory, index)
  const imagePool = imagePoolFor(category, subcategory)
  const mainIndex = (index - 1) % imagePool.length
  const mainImage = imagePool[mainIndex]
  const gallery = Array.from({ length: Math.min(4, imagePool.length) }, (_, offset) => imagePool[(mainIndex + offset) % imagePool.length])
  const price = faker.number.int({ min: sneaker ? 1799 : 699, max: sneaker ? 6499 : 5999 })
  const mrp = price + faker.number.int({ min: 500, max: 2200 })

  return {
    id: index,
    name,
    slug: `${faker.helpers.slugify(name)}-${category.toLowerCase()}-${index}-${Date.now()}`,
    description: sneaker
      ? 'Street-ready sneakers with a comfort-focused fit and versatile everyday styling.'
      : `${subcategory} designed for easy everyday styling, comfort and repeat wear.`,
    category,
    subcategory,
    gender: 'Men',
    price,
    mrp,
    discount: Math.round(((mrp - price) / mrp) * 100),
    rating: faker.number.float({ min: 3.8, max: 5, fractionDigits: 1 }),
    reviewCount: faker.number.int({ min: 10, max: 500 }),
    colors: faker.helpers.arrayElements(colors, { min: 1, max: 3 }),
    sizes: faker.helpers.arrayElements(sneaker ? shoeSizes : apparelSizes, { min: 2, max: 4 }),
    image: mainImage,
    gallery,
    stock: faker.number.int({ min: 0, max: 50 }),
    featured: index % 7 === 0,
  }
}

async function main() {
  console.log('Resetting demo commerce data...')
  await prisma.review.deleteMany()
  await prisma.wishlistItem.deleteMany()
  await prisma.cartItem.deleteMany()
  await prisma.orderItem.deleteMany()
  await prisma.order.deleteMany()
  await prisma.product.deleteMany()
  // Keep demo product IDs stable (1-500) across reseeds so persisted carts do not point at vanished IDs.
  await prisma.$executeRawUnsafe(`SELECT setval(pg_get_serial_sequence('"Product"', 'id'), 1, false)`)
  const data: any[] = []

  // Core menswear: 140 products
  for (let i = 1; i <= 140; i++) data.push(makeProduct('Men', menSub[(i - 1) % menSub.length], i))

  // Homepage category additions: exactly 20 products each
  for (let i = 141; i <= 160; i++) data.push(makeProduct('Men', 'Caps', i))
  for (let i = 161; i <= 180; i++) data.push(makeProduct('Men', 'Jackets', i))
  for (let i = 181; i <= 200; i++) data.push(makeProduct('Men', 'Accessories', i))

  for (let i = 201; i <= 350; i++) data.push(makeProduct('Collections', collectionSub[(i - 201) % collectionSub.length], i))
  for (let i = 351; i <= 500; i++) data.push(makeProduct('Sneakers', sneakerSub[(i - 351) % sneakerSub.length], i))

  console.log(`Creating ${data.length} products...`)
  await prisma.product.createMany({ data, skipDuplicates: true })
  await prisma.$executeRawUnsafe(`SELECT setval(pg_get_serial_sequence('"Product"', 'id'), COALESCE((SELECT MAX(id) FROM "Product"), 1), true)`)
  console.log(`✅ Database now has ${await prisma.product.count()} products with stable IDs 1-500 and expanded image variety`)
}

main().catch((e) => { console.error(e); process.exit(1) }).finally(async () => prisma.$disconnect())
