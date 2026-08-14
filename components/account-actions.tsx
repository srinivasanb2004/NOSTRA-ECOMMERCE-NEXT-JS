'use client'
import { signOut } from 'next-auth/react'
import { LogOut } from 'lucide-react'
export default function AccountActions() { return <button onClick={() => signOut({ callbackUrl: '/' })} className="inline-flex items-center gap-2 rounded-full border border-zinc-300 px-4 py-2.5 text-xs font-black uppercase tracking-wide hover:border-black"><LogOut className="h-4 w-4" /> Sign out</button> }
