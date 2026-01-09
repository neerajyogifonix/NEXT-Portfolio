import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-900 bg-black" style={{ borderTop: '1px solid #111827', backgroundColor: '#000000' }}>
      {/* Main Footer */}
      <div className="max-w-6xl mx-auto px-6 py-12" style={{ maxWidth: '72rem', margin: '0 auto', padding: '3rem 1.5rem' }}>
        <div className="grid md:grid-cols-4 gap-8 mb-8" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
          {/* Brand Section */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center shadow-lg shadow-indigo-500/20" style={{ width: '2.75rem', height: '2.75rem', borderRadius: '0.75rem', background: 'linear-gradient(to bottom right, #6366f1, #4338ca)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span className="text-white font-bold text-sm" style={{ color: '#ffffff', fontWeight: 'bold', fontSize: '0.875rem' }}>3D</span>
              </div>
              <div className="flex flex-col" style={{ display: 'flex', flexDirection: 'column' }}>
                <span className="font-bold text-lg text-white" style={{ fontWeight: 'bold', fontSize: '1.125rem', color: '#ffffff' }}>Portfolio</span>
                <span className="text-xs text-indigo-400 font-medium" style={{ fontSize: '0.75rem', color: '#818cf8', fontWeight: '500' }}>Creative Studio</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4" style={{ color: '#9ca3af', fontSize: '0.875rem', lineHeight: '1.625', marginBottom: '1rem' }}>
              Experience interactive design with cutting-edge 3D technology and stunning visual effects.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {[
                { name: "Twitter", icon: "𝕏", href: "#" },
                { name: "GitHub", icon: "💻", href: "#" },
                { name: "LinkedIn", icon: "💼", href: "#" },
                { name: "Dribbble", icon: "🎨", href: "#" }
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="w-10 h-10 rounded-lg border border-gray-800 flex items-center justify-center hover:border-indigo-500/50 hover:bg-indigo-500/10 transition-all duration-300"
                  aria-label={social.name}
                >
                  <span className="text-sm">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="font-bold text-white mb-4">Product</h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-white transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="font-bold text-white mb-4">Resources</h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Support
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Community
                </a>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-bold text-white mb-4">Company</h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-900">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © 2026 3D Portfolio. All rights reserved.
            </p>
            <div className="flex gap-6 text-gray-500 text-sm">
              <a href="#" className="hover:text-white transition-colors">
                Privacy
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Terms
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}


