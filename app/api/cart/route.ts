import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json([], { status: 200 })
  const rows = await prisma.cartItem.findMany({ where: { userId: session.user.id }, include: { product: true }, orderBy: { updatedAt: 'desc' } })
  return NextResponse.json(rows.map((row) => ({ id: row.productId, name: row.product.name, price: row.product.price, image: row.product.image, quantity: row.quantity, size: row.size || undefined, color: row.color || undefined })))
}

export async function PUT(request: Request) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { items = [] } = await request.json()
  const safeItems = Array.isArray(items) ? items.filter((item) => Number.isInteger(Number(item.id)) && Number(item.quantity) > 0) : []
  await prisma.$transaction([
    prisma.cartItem.deleteMany({ where: { userId: session.user.id } }),
    ...(safeItems.length ? [prisma.cartItem.createMany({ data: safeItems.map((item) => ({ userId: session.user.id, productId: Number(item.id), quantity: Math.max(1, Math.min(20, Number(item.quantity))), size: item.size || null, color: item.color || null })), skipDuplicates: true })] : []),
  ])
  return NextResponse.json({ ok: true })
}
