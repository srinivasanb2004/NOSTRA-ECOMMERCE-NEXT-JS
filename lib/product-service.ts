import { prisma } from '@/lib/prisma'

export async function getProductsByCategory(category: string) {
  return prisma.product.findMany({
    where: { category },
    take: 100,
    orderBy: { createdAt: 'desc' },
  })
}

export async function getProductsBySubcategory(subcategory: string) {
  return prisma.product.findMany({
    where: { subcategory },
    take: 100,
    orderBy: { createdAt: 'desc' },
  })
}

export async function getSaleProducts() {
  return prisma.product.findMany({
    where: { discount: { gte: 20 } },
    take: 100,
    orderBy: [{ discount: 'desc' }, { createdAt: 'desc' }],
  })
}
