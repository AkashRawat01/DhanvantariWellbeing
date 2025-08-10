'use client'
import Link from 'next/link'
import { useState } from 'react'
import { useUser } from '@/hooks/useUser'

const navItem = 'px-3 py-2 hover:text-blue-600';

export default function Navbar(){
  const [open, setOpen] = useState(false)
  const { user, loading, logout } = useUser()

  return (
    <header className="sticky top-0 z-[70] border-b bg-white/70 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-2xl font-semibold text-blue-700">Dhanvantari</Link>

        <ul className="hidden items-center gap-2 md:flex">
          <li><Link className={navItem} href="/about">About Us</Link></li>

          {/* Services Dropdown */}
          <li className="relative">
            <button
              className={navItem}
              onClick={() => setOpen(v => !v)}
              aria-expanded={open}
              aria-haspopup="menu"
            >
              Services ▾
            </button>

            {open && (
              <div
                className="absolute left-0 mt-2 w-72 rounded-xl border bg-white p-2 shadow-xl
                          z-[60] pointer-events-auto text-gray-800"
                onMouseLeave={() => setOpen(false)}
                role="menu"
              >
                <Link className="block rounded-lg px-3 py-2 hover:bg-gray-50 text-gray-900"
                      href="/services/travel-logistics" role="menuitem">Travel & Logistics</Link>
                <Link className="block rounded-lg px-3 py-2 hover:bg-gray-50 text-gray-900"
                      href="/services/insurance-legal" role="menuitem">Insurance & Legal</Link>
                <Link className="block rounded-lg px-3 py-2 hover:bg-gray-50 text-gray-900"
                      href="/services/language-services" role="menuitem">Language Services</Link>
                <Link className="block rounded-lg px-3 py-2 hover:bg-gray-50 text-gray-900"
                      href="/services/medical-representative" role="menuitem">Medical Representative</Link>
                <Link className="block rounded-lg px-3 py-2 hover:bg-gray-50 text-gray-900"
                      href="/services/medical-services" role="menuitem">Medical Services</Link>
              </div>
            )}
          </li>

          <li><Link className={navItem} href="/treatment">Treatment</Link></li>
          <li><Link className={navItem} href="/research">Research</Link></li>
          <li><Link className={navItem} href="/support">Support</Link></li>

          {/* Right side: auth */}
          {!loading && !user && (
            <>
              <li><Link className={navItem} href="/login">Login</Link></li>
              <li><Link className="ml-1 rounded-xl bg-blue-600 px-4 py-2 text-white hover:bg-blue-700" href="/signup">Sign Up</Link></li>
            </>
          )}

          {!loading && user && (
            <li className="relative">
              <button className="flex items-center gap-2 rounded-full border px-3 py-1 hover:bg-gray-50">
                <div className="grid h-8 w-8 place-items-center rounded-full bg-blue-600 text-white">
                  {user.email[0]?.toUpperCase()}
                </div>
                <span className="max-w-[12rem] truncate">{user.email}</span>
              </button>
              <div className="absolute right-0 mt-2 w-48 rounded-xl border bg-white p-2 shadow-lg">
                <Link className="block rounded-lg px-3 py-2 hover:bg-gray-50" href="/me">Profile</Link>
                <button onClick={logout} className="block w-full rounded-lg px-3 py-2 text-left hover:bg-gray-50">Logout</button>
              </div>
            </li>
          )}
        </ul>

        {/* Mobile menu button */}
        <button className="md:hidden" onClick={()=>setOpen(v=>!v)} aria-label="Toggle menu">☰</button>
      </nav>
    </header>
  )
}

