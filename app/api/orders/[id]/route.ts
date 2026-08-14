import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { id } = await params
  const body = await request.json()
  const order = await prisma.order.findFirst({ where: { id, userId: session.user.id } })
  if (!order) return NextResponse.json({ error: 'Order not found' }, { status: 404 })
  const next = body.action === 'cancel' && ['CONFIRMED', 'PACKED'].includes(order.status) ? 'CANCELLED' : body.action === 'return' && order.status === 'DELIVERED' ? 'RETURN_REQUESTED' : body.action === 'exchange' && order.status === 'DELIVERED' ? 'EXCHANGE_REQUESTED' : null
  if (!next) return NextResponse.json({ error: 'This action is not available for the current order status.' }, { status: 400 })
  const updated = await prisma.order.update({ where: { id }, data: { status: next as any } })
  return NextResponse.json(updated)
}
