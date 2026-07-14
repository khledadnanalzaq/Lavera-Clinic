import Link from 'next/link'
import SpotlightCard from './SpotlightCard'

const icons = {
  dermatology: (
    <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
      <circle cx="12" cy="12" r="4" />
      <path d="M12 8v8M8 12h8" />
    </svg>
  ),
  cosmetics: (
    <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M12 2L2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
    </svg>
  ),
  laser: (
    <img src="/images/images/laser-service.png" alt="laser" className="w-20 h-20" />
  ),
}

const iconKeys = ['dermatology', 'cosmetics', 'laser']

const buttonLabels = ['عناية بالبشرة', 'فيلر', 'ترطيب عميق']

export default function Services({ dict, locale }) {
  const items = dict.services.items

  return (
    <section id="services" className="py-24 bg-white" aria-labelledby="services-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 id="services-title" className={`text-4xl font-bold text-text mb-4 ${locale === 'en' ? 'font-heading-en' : ''}`}>
            {dict.services.title}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-primary-light rounded-full mx-auto" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {items.map((service, i) => (
            <div key={i} className="flex flex-col items-center">
              <SpotlightCard className="text-center group p-0 md:h-96 w-full at-animation-image-style-1">
                <>
                  <img src={i === 0 ? "/images/images/dermatology-service.png" : i === 1 ? "/images/images/ChatGPT Image Jul 12, 2026, 12_40_09 PM.png" : "/images/images/laser-service.png"} alt={service.title} className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
                </>
              </SpotlightCard>
              <Link
                href={`/${locale}#contact`}
                className="mt-8 inline-flex items-center justify-center px-10 py-3 bg-[#1a1a1a] text-primary-light border border-primary-light rounded-lg font-bold text-lg transition-all duration-300 hover:bg-primary-light hover:text-[#1a1a1a] hover:shadow-lg"
              >
                {buttonLabels[i]}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
