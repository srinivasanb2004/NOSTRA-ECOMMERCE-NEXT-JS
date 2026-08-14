import Link from 'next/link'
import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import AddressBook from '@/components/address-book'
import AccountActions from '@/components/account-actions'
import { Heart, Package, ShoppingBag, UserRound } from 'lucide-react'

export default async function AccountPage() {
  const session = await auth(); if(!session?.user?.id) redirect('/login?callbackUrl=/account')
  const [user,addresses,orders,wishlistCount]=await Promise.all([
    prisma.user.findUnique({where:{id:session.user.id}}),
    prisma.address.findMany({where:{userId:session.user.id},orderBy:[{isDefault:'desc'},{createdAt:'desc'}]}),
    prisma.order.findMany({where:{userId:session.user.id},include:{items:true},orderBy:{createdAt:'desc'},take:3}),
    prisma.wishlistItem.count({where:{userId:session.user.id}}),
  ])
  return <main className="bg-zinc-50"><div className="container-app py-8 sm:py-12"><div className="flex flex-col gap-5 rounded-[2rem] bg-black p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8"><div className="flex items-center gap-4"><span className="grid h-14 w-14 place-items-center rounded-full bg-white/10"><UserRound className="h-7 w-7"/></span><div><p className="text-xs font-black uppercase tracking-[0.2em] text-white/50">NOSTRA account</p><h1 className="mt-1 text-3xl font-black">{user?.name||'NOSTRA Customer'}</h1><p className="mt-1 text-sm text-white/60">{user?.email}</p></div></div><AccountActions/></div>
  <div className="mt-6 grid gap-4 sm:grid-cols-3"><Link href="/orders" className="rounded-2xl border border-zinc-200 bg-white p-5"><Package className="h-5 w-5"/><p className="mt-3 text-2xl font-black">{orders.length}</p><p className="text-sm text-zinc-500">Recent orders</p></Link><Link href="/wishlist" className="rounded-2xl border border-zinc-200 bg-white p-5"><Heart className="h-5 w-5"/><p className="mt-3 text-2xl font-black">{wishlistCount}</p><p className="text-sm text-zinc-500">Saved products</p></Link><Link href="/cart" className="rounded-2xl border border-zinc-200 bg-white p-5"><ShoppingBag className="h-5 w-5"/><p className="mt-3 text-2xl font-black">Cart</p><p className="text-sm text-zinc-500">Continue checkout</p></Link></div>
  <div className="mt-6"><AddressBook initial={addresses}/></div>
  <section className="mt-6 rounded-3xl border border-zinc-200 bg-white p-5 sm:p-6"><div className="flex items-center justify-between"><div><p className="text-xs font-black uppercase tracking-[0.2em] text-[#ed1c24]">Purchases</p><h2 className="mt-1 text-2xl font-black">Recent orders</h2></div><Link href="/orders" className="text-sm font-black underline">View all</Link></div><div className="mt-5 space-y-3">{orders.length?orders.map(o=><Link key={o.id} href={`/orders/${o.id}`} className="flex flex-col gap-3 rounded-2xl border border-zinc-200 p-4 transition hover:border-black sm:flex-row sm:items-center sm:justify-between"><div><p className="font-black">{o.orderNumber}</p><p className="mt-1 text-sm text-zinc-500">{o.items.length} item{o.items.length===1?'':'s'} · {new Date(o.createdAt).toLocaleDateString('en-IN')}</p></div><div className="flex items-center gap-3"><span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-black uppercase">{o.status.replace(/_/g,' ')}</span><span className="font-black">₹{o.total}</span></div></Link>):<p className="rounded-2xl bg-zinc-50 p-6 text-sm text-zinc-500">No orders yet.</p>}</div></section>
  </div></main>
}
