'use client'

import { useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import ShineButton from './ShineButton'

export default function Header({ dict, locale }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  const toggleLocale = () => {
    const newLocale = locale === 'ar' ? 'en' : 'ar'
    const newPath = pathname.replace(`/${locale}`, `/${newLocale}`)
    router.push(newPath)
  }

  const navItems = [
    { key: 'home', href: `/${locale}#home` },
    { key: 'services', href: `/${locale}#services` },
    { key: 'doctors', href: `/${locale}#doctors` },
    { key: 'branches', href: `/${locale}#branches` },
    { key: 'contact', href: `/${locale}#contact` },
  ]

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href={`/${locale}`} className="flex items-center gap-3" aria-label={locale === 'ar' ? 'الرئيسية' : 'Home'}>
            <img src="/images/logo/logo.png" alt="لافيرا" className="w-12 h-12 rounded-full object-cover" />
            <span className="text-2xl font-bold text-text font-heading-ar">
              {locale === 'ar' ? 'لافيرا' : 'LAVERA'}
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-8" aria-label={locale === 'ar' ? 'القائمة الرئيسية' : 'Main navigation'}>
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className="text-text-light hover:text-primary transition-colors duration-300 text-sm font-medium"
              >
                {dict.header[item.key]}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button
              onClick={toggleLocale}
              className="px-3 py-1.5 rounded-md border border-primary/30 text-primary hover:bg-primary/5 transition-colors duration-300 text-sm font-medium"
              aria-label={locale === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
            >
              {locale === 'ar' ? 'EN' : 'AR'}
            </button>

            <div className="hidden sm:block">
              <ShineButton href="#appointment">
                {dict.header.bookAppointment}
              </ShineButton>
            </div>

            <button
              className="lg:hidden p-2 text-text"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? (locale === 'ar' ? 'إغلاق القائمة' : 'Close menu') : (locale === 'ar' ? 'فتح القائمة' : 'Open menu')}
              aria-expanded={isMenuOpen}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden pb-6 border-t border-gray-100">
            <nav className="flex flex-col gap-4 pt-4" aria-label={locale === 'ar' ? 'القائمة الرئيسية' : 'Main navigation'}>
              {navItems.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-text-light hover:text-primary transition-colors duration-300 text-sm font-medium"
                >
                  {dict.header[item.key]}
                </a>
              ))}
              <div className="sm:hidden pt-2">
                <ShineButton href="#appointment">
                  {dict.header.bookAppointment}
                </ShineButton>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
