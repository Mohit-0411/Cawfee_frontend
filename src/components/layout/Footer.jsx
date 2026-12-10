import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="mt-12 border-t border-stone-200 bg-stone-50 text-stone-700">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 py-12 sm:grid-cols-3">
        <div>
          <Link to="/" className="text-3xl font-extrabold tracking-tight text-emerald-900">
            CawFee
          </Link>
          <p className="mt-2 text-sm text-stone-500">
            Freshly roasted beans and everyday snacks...
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-stone-900">
            Company
          </h2>
          <ul className="space-y-2 text-sm font-medium">
            <li><Link to="/shop" className="transition hover:text-emerald-800">Shop</Link></li>
            <li><Link to="/about" className="transition hover:text-emerald-800">About</Link></li>
            <li><Link to="/faq" className="transition hover:text-emerald-800">FAQ</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-stone-900">
            Social
          </h2>
          <ul className="space-y-2 text-sm font-medium">
            <li><a href="https://instagram.com" target="_blank" rel="noreferrer" className="transition hover:text-emerald-800">Instagram</a></li>
            <li><a href="https://facebook.com" target="_blank" rel="noreferrer" className="transition hover:text-emerald-800">Facebook</a></li>
            <li><a href="https://twitter.com" target="_blank" rel="noreferrer" className="transition hover:text-emerald-800">Twitter</a></li>
            <li><a href="https://pinterest.com" target="_blank" rel="noreferrer" className="transition hover:text-emerald-800">Pinterest</a></li>
          </ul>
        </div>
      </div>

     
    </footer>
  )
}

export default Footer