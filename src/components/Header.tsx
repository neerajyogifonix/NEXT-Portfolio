"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header className="fixed top-0 w-full z-50 backdrop-blur-xs border-b border-gray-900/20 transition-all duration-300" style={{ position: 'fixed', top: 0, width: '100%', zIndex: 50, backdropFilter: 'blur(5px)', borderBottom: '1px solid rgba(17, 24, 39, 0.5)', backgroundColor: 'rgba(0, 0, 0, 0.2)' }}>
      <nav style={{margin : "0 auto", maxWidth: '80rem', padding: '0 1.5rem'}} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '5rem' }}>
          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:shadow-indigo-500/50 transition-all duration-300 group-hover:scale-110" style={{ width: '3rem', height: '3rem', borderRadius: '0.75rem', background: 'linear-gradient(to bottom right, #6366f1, #a855f7)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span className="text-white font-black text-lg" style={{ color: '#ffffff', fontWeight: '900', fontSize: '1.125rem' }}>3D</span>
            </div>
            <div className="flex flex-col" style={{ display: 'flex', flexDirection: 'column' }}>
              <span className="font-black text-xl text-white group-hover:text-indigo-400 transition-colors" style={{ fontWeight: '900', fontSize: '1.25rem', color: '#ffffff' }}>Portfolio</span>
              <span className="text-xs text-indigo-400 font-semibold tracking-wider" style={{ fontSize: '0.7rem', color: '#818cf8', fontWeight: '600', letterSpacing: '0.05em' }}>CREATIVE STUDIO</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                style={{padding: "0.625rem 1.25rem", color: '#d1d5db', fontWeight: '600', fontSize: '0.9375rem', textDecoration: 'none', position: 'relative', transition: 'all 0.3s'}}
                className="px-5 py-2.5 text-gray-300 hover:text-white font-semibold text-sm transition-all duration-300 relative group rounded-lg hover:bg-indigo-500/10"
              >
                {item.label}
                <span className="absolute inset-x-0 bottom-1 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-center duration-300 rounded-full"></span>
              </Link>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Link href="/contact" style={{padding: "0.75rem 1.75rem", background: 'linear-gradient(to right, #6366f1, #a855f7)', color: '#ffffff', fontWeight: '700', borderRadius: '0.75rem', fontSize: '0.9375rem', border: 'none', cursor: 'pointer', textDecoration: 'none'}} className="hidden md:block px-7 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-xl hover:shadow-2xl hover:shadow-indigo-500/50 transition-all duration-300 text-sm hover:scale-105 transform">
              Get Started
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-gray-300 hover:text-white transition-colors"
              style={{ padding: '0.5rem', color: '#d1d5db', background: 'transparent', border: 'none', cursor: 'pointer' }}
            >
              <svg
                className={`w-6 h-6 transform transition-transform duration-300 ${
                  isOpen ? "rotate-90" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isOpen && (
          <div className="md:hidden animate-in fade-in slide-in-from-top-2 duration-300" style={{ display: 'block' }}>
            <div className="px-2 pt-2 pb-4 space-y-1 border-t border-gray-900/50" style={{ padding: '0.5rem', paddingTop: '0.5rem', paddingBottom: '1rem', borderTop: '1px solid rgba(17, 24, 39, 0.5)' }}>
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  style={{padding: "0.75rem 1rem", color: '#d1d5db', display: 'block', borderRadius: '0.5rem', textDecoration: 'none', fontWeight: '500', fontSize: '0.875rem'}}
                  className="block px-4 py-3 text-gray-300 hover:text-white hover:bg-indigo-600/10 rounded-lg transition-all duration-300 font-medium text-sm"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <button style={{ width: '100%', marginTop: '1rem', padding: '0.625rem 1rem', background: 'linear-gradient(to right, #4f46e5, #4338ca)', color: '#ffffff', fontWeight: '600', borderRadius: '0.5rem', fontSize: '0.875rem', border: 'none', cursor: 'pointer' }} className="w-full mt-4 px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-indigo-500/50 transition-all duration-300 text-sm">
                Get Started
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}


