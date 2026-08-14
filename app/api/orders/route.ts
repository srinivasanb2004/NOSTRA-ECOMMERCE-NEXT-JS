import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

function orderNumber() {
  const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, '')
  return `NOS-${stamp}-${Math.floor(10000 + Math.random() * 90000)}`
}

export async function GET() {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const orders = await prisma.order.findMany({ where: { userId: session.user.id }, include: { items: true }, orderBy: { createdAt: 'desc' } })
  return NextResponse.json(orders)
}

export async function POST(request: Request) {
  try {
  const session = await auth()
  const body = await request.json()
  const items = Array.isArray(body.items) ? body.items : []
  if (!items.length) return NextResponse.json({ error: 'Your cart is empty.' }, { status: 400 })
  const required = ['email', 'phone', 'customerName', 'addressLine1', 'city', 'state', 'pincode', 'paymentMethod']
  if (required.some((key) => !String(body[key] || '').trim())) return NextResponse.json({ error: 'Please complete checkout details.' }, { status: 400 })
  if (!/^\d{6}$/.test(String(body.pincode))) return NextResponse.json({ error: 'Enter a valid 6-digit pincode.' }, { status: 400 })
  if (!/^[6-9]\d{9}$/.test(String(body.phone).replace(/\D/g, '').slice(-10))) return NextResponse.json({ error: 'Enter a valid 10-digit mobile number.' }, { status: 400 })

  const productIds = items.map((item: any) => Number(item.id)).filter(Number.isInteger)
  const products = await prisma.product.findMany({ where: { id: { in: productIds } } })
  const byId = new Map<number, any>(products.map((p: any) => [p.id, p]))
  const normalized = items.map((item: any) => {
    const product = byId.get(Number(item.id))
    if (!product) return null
    const quantity = Math.max(1, Math.min(Number(item.quantity) || 1, product.stock || 1))
    return { product, quantity, size: item.size || null, color: item.color || null }
  }).filter(Boolean) as { product: any; quantity: number; size: string | null; color: string | null }[]
  if (!normalized.length) {
    return NextResponse.json({
      error: 'Your cart contains products from an older catalog version. Please clear the cart, add the products again, and retry checkout.',
      code: 'STALE_CART_PRODUCTS',
      cartProductIds: productIds,
    }, { status: 409 })
  }

  if (normalized.length !== items.length) {
    return NextResponse.json({
      error: 'Some products in your cart are from an older catalog version. Please clear the cart and add the products again before checkout.',
      code: 'STALE_CART_PRODUCTS',
    }, { status: 409 })
  }

  const subtotal = normalized.reduce((sum, row) => sum + row.product.price * row.quantity, 0)
  const couponCode = String(body.couponCode || '').toUpperCase()
  const discount = couponCode === 'NOSTRA20' ? Math.round(subtotal * 0.2) : 0
  const shipping = subtotal - discount >= 1999 ? 0 : 99
  const tax = Math.round((subtotal - discount) * 0.05)
  const total = Math.max(0, subtotal - discount + shipping + tax)
  const method = ['UPI', 'CARD', 'COD'].includes(body.paymentMethod) ? body.paymentMethod : 'COD'
  const paymentStatus = method === 'COD' ? 'COD_PENDING' : 'PAID'

  const order = await prisma.order.create({
    data: {
      orderNumber: orderNumber(), userId: session?.user?.id || null, email: body.email, phone: body.phone,
      customerName: body.customerName, addressLine1: body.addressLine1, addressLine2: body.addressLine2 || null,
      city: body.city, state: body.state, pincode: body.pincode, country: body.country || 'India', subtotal, shipping, tax, discount, total,
      couponCode: discount ? couponCode : null, paymentMethod: method, paymentStatus,
      items: { create: normalized.map(({ product, quantity, size, color }) => ({ productId: product.id, name: product.name, image: product.image, price: product.price, quantity, size, color })) },
    },
    include: { items: true },
  })

  if (session?.user?.id) await prisma.cartItem.deleteMany({ where: { userId: session.user.id } })
  return NextResponse.json(order, { status: 201 })
  } catch (error) {
    console.error('ORDER_CREATE_FAILED', error)
    const message = error instanceof Error ? error.message : 'Unknown order error'
    const migrationHint = /does not exist|Unknown table|Unknown column|relation .* does not exist/i.test(message)
      ? ' Order tables are missing. Run npx prisma migrate dev and restart the dev server.'
      : ''
    return NextResponse.json({ error: `Could not create order.${migrationHint}` }, { status: 500 })
  }
}
