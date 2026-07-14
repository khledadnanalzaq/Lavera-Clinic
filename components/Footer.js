export default function Footer({ dict, locale }) {
  const quickLinks = [
    { key: 'home', href: '#home' },
    { key: 'services', href: '#services' },
    { key: 'doctors', href: '#doctors' },
    { key: 'branches', href: '#branches' },
  ]

  const socialLinks = [
    {
      name: 'Instagram',
      href: '#',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      name: 'Snapchat',
      href: '#',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm4.5 14.5c-.3.3-.7.5-1.1.7-.2.1-.3.3-.3.5 0 .3.1.5.1.8 0 .4-.2.7-.5.9-.3.2-.7.3-1.1.3-.4 0-.8-.1-1.1-.3-.3-.2-.5-.5-.5-.9 0-.3.1-.5.1-.8 0-.2-.1-.4-.3-.5-.4-.2-.8-.4-1.1-.7-.3-.3-.5-.7-.5-1.1 0-.4.2-.8.5-1.1.3-.3.7-.5 1.1-.5.4 0 .8.2 1.1.5.3.3.5.7.5 1.1 0 .4-.2.8-.5 1.1z" />
        </svg>
      ),
    },
    {
      name: 'TikTok',
      href: '#',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.5 9.5c-.3.3-.7.5-1.1.7-.2.1-.3.3-.3.5 0 .3.1.5.1.8 0 .4-.2.7-.5.9-.3.2-.7.3-1.1.3-.4 0-.8-.1-1.1-.3-.3-.2-.5-.5-.5-.9 0-.3.1-.5.1-.8 0-.2-.1-.4-.3-.5-.4-.2-.8-.4-1.1-.7-.3-.3-.5-.7-.5-1.1 0-.4.2-.8.5-1.1.3-.3.7-.5 1.1-.5.4 0 .8.2 1.1.5.3.3.5.7.5 1.1 0 .4-.2.8-.5 1.1z" />
        </svg>
      ),
    },
  ]

  return (
    <footer id="contact" className="bg-text text-white py-16" aria-labelledby="footer-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <a href={`/${locale}`} className="flex items-center gap-3 mb-4" aria-label={locale === 'ar' ? 'الرئيسية' : 'Home'}>
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary-light flex items-center justify-center text-white font-bold text-lg">
                L
              </div>
              <span className="text-2xl font-bold font-heading-ar" id="footer-title">
                {locale === 'ar' ? 'لافيرا' : 'LAVERA'}
              </span>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed">
              {dict.footer.description}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-primary-light uppercase tracking-wider mb-6">
              {dict.footer.quickLinks}
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-primary-light transition-colors duration-300 text-sm"
                  >
                    {dict.header[link.key]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-primary-light uppercase tracking-wider mb-6">
              {dict.footer.contactInfo}
            </h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <svg className="w-4 h-4 text-primary shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                </svg>
                <span dir="ltr">{dict.footer.phone}</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <svg className="w-4 h-4 text-primary shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                {dict.footer.email}
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-primary-light uppercase tracking-wider mb-6">
              {dict.footer.followUs}
            </h4>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                  <a
                  key={social.name}
                  href={social.href}
                  className="social-icon w-10 h-10 rounded-full bg-white/10 hover:bg-primary transition-colors duration-300 flex items-center justify-center text-gray-300 hover:text-white"
                  aria-label={social.name}
                  data-icon-hover="true"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 text-center">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} {dict.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  )
}
