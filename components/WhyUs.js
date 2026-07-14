const whyIcons = [
  <svg key="1" className="main-icon" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" aria-hidden="true">
    <path d="M12 2L2 7l10 5 10-5-10-5z" />
    <path d="M2 17l10 5 10-5" />
    <path d="M2 12l10 5 10-5" />
  </svg>,
  <svg key="2" className="main-icon" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" aria-hidden="true">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>,
  <svg key="3" className="main-icon" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" aria-hidden="true">
    <circle cx="12" cy="8" r="4" />
    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
  </svg>,
  <svg key="4" className="main-icon" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" aria-hidden="true">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="M12 9v6M9 12h6" />
  </svg>,
]

export default function WhyUs({ dict, locale }) {
  const items = dict.whyUs.items

  return (
    <section className="py-24 bg-cream" aria-labelledby="whyus-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 id="whyus-title" className={`text-4xl font-bold text-text mb-4 ${locale === 'en' ? 'font-heading-en' : ''}`}>
            {dict.whyUs.title}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-primary-light rounded-full mx-auto" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, i) => (
            <div key={i} className="service-card text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer">
              <div className="icon-wrapper">
                {whyIcons[i]}
              </div>
              <h3 className={`text-lg font-bold text-text mb-3 ${locale === 'en' ? 'font-heading-en' : ''}`}>
                {item.title}
              </h3>
              <p className="text-text-light text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
