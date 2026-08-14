import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const addresses = await prisma.address.findMany({ where: { userId: session.user.id }, orderBy: [{ isDefault: 'desc' }, { createdAt: 'desc' }] })
  return NextResponse.json(addresses)
}

export async function POST(request: Request) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const body = await request.json()
  const required = ['name', 'phone', 'line1', 'city', 'state', 'pincode']
  if (required.some((key) => !String(body[key] || '').trim())) return NextResponse.json({ error: 'Please complete all required address fields.' }, { status: 400 })
  if (!/^\d{6}$/.test(String(body.pincode))) return NextResponse.json({ error: 'Enter a valid 6-digit pincode.' }, { status: 400 })
  if (body.isDefault) await prisma.address.updateMany({ where: { userId: session.user.id }, data: { isDefault: false } })
  const address = await prisma.address.create({ data: { userId: session.user.id, name: body.name, phone: body.phone, line1: body.line1, line2: body.line2 || null, city: body.city, state: body.state, pincode: body.pincode, country: body.country || 'India', isDefault: Boolean(body.isDefault) } })
  return NextResponse.json(address, { status: 201 })
}

export async function DELETE(request: Request) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const { searchParams } = new URL(request.url)
  const id = searchParams.get('id')
  if (!id) return NextResponse.json({ error: 'Missing address id' }, { status: 400 })
  await prisma.address.deleteMany({ where: { id, userId: session.user.id } })
  return NextResponse.json({ ok: true })
}
