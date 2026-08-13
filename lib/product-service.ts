import { prisma } from '@/lib/prisma'

export async function getProductsByCategory(category: string) {
  return prisma.product.findMany({
    where: { category },
    take: 100, // show first 100 products
    orderBy: { createdAt: 'desc' },
  })
}