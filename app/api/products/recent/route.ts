import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const ids = (searchParams.get('ids') || '').split(',').map(Number).filter(Number.isInteger).slice(0, 8)
  if (!ids.length) return NextResponse.json([])
  const products = await prisma.product.findMany({ where: { id: { in: ids } } })
  const order = new Map(ids.map((id, index) => [id, index]))
  products.sort((a, b) => (order.get(a.id) ?? 99) - (order.get(b.id) ?? 99))
  return NextResponse.json(products)
}
