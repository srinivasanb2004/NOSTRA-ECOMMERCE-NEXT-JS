import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json([])
  const rows = await prisma.wishlistItem.findMany({ where: { userId: session.user.id }, include: { product: true }, orderBy: { createdAt: 'desc' } })
  return NextResponse.json(rows.map(({ product }) => ({ id: product.id, name: product.name, price: product.price, image: product.image })))
}

export async function PUT(request: Request) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { items = [] } = await request.json()
  const ids = Array.isArray(items) ? [...new Set(items.map((i: any) => Number(i.id)).filter(Number.isInteger))] : []
  await prisma.$transaction([
    prisma.wishlistItem.deleteMany({ where: { userId: session.user.id } }),
    ...(ids.length ? [prisma.wishlistItem.createMany({ data: ids.map((productId) => ({ userId: session.user.id, productId })), skipDuplicates: true })] : []),
  ])
  return NextResponse.json({ ok: true })
}
