import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function POST(request: Request) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Please sign in to review products.' }, { status: 401 })
  const body = await request.json()
  const productId = Number(body.productId)
  const rating = Math.max(1, Math.min(5, Number(body.rating)))
  const comment = String(body.comment || '').trim()
  if (!Number.isInteger(productId) || !comment || comment.length < 5) return NextResponse.json({ error: 'Please add a rating and review.' }, { status: 400 })
  await prisma.review.upsert({ where: { userId_productId: { userId: session.user.id, productId } }, update: { rating, title: body.title || null, comment }, create: { userId: session.user.id, productId, rating, title: body.title || null, comment } })
  const aggregate = await prisma.review.aggregate({ where: { productId }, _avg: { rating: true }, _count: { rating: true } })
  await prisma.product.update({ where: { id: productId }, data: { rating: aggregate._avg.rating || 4.5, reviewCount: aggregate._count.rating } })
  return NextResponse.json({ ok: true })
}
