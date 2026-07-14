export default function Branches({ dict, locale }) {
  const items = dict.branches.items

  return (
    <section id="branches" aria-labelledby="branches-title">
      <div className="text-center py-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="branches-title" className={`text-4xl font-bold text-text mb-4 ${locale === 'en' ? 'font-heading-en' : ''}`}>
            {dict.branches.title}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-primary-light rounded-full mx-auto" />
        </div>
      </div>

      {items.map((branch, i) => (
        <div
          key={i}
          className="branch-parallax relative py-24 flex items-center"
          style={{ backgroundImage: "url('/images/branches/yermouk.png')" }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50" aria-hidden="true" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-2xl">
              <h3 className={`text-3xl font-bold text-white mb-4 ${locale === 'en' ? 'font-heading-en' : ''}`}>
                {branch.name}
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-primary-light mt-0.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span className="text-gray-200">{branch.address}</span>
                </div>
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-primary-light mt-0.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                  </svg>
                  <span className="text-gray-200" dir="ltr">{branch.phone}</span>
                </div>
              </div>
              <a
                href={branch.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-primary-light hover:text-white transition-colors duration-300 font-medium text-sm"
                aria-label={`${locale === 'ar' ? 'عرض' : 'View'} ${branch.name} ${locale === 'ar' ? 'على الخريطة' : 'on map'}`}
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
                {locale === 'ar' ? 'عرض على الخريطة' : 'View on Map'}
              </a>
            </div>
          </div>
        </div>
      ))}
    </section>
  )
}
