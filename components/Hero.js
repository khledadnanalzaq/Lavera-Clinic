import ShineButton from './ShineButton'

export default function Hero({ dict, locale }) {
  return (
    <section
      id="home"
      className="relative min-h-screen hero-fixed-bg flex items-center"
      style={{ backgroundImage: "url('/images/images/hero-bg.jpg')" }}
      aria-label={locale === 'ar' ? 'القسم الرئيسي' : 'Hero section'}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50" aria-hidden="true" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-3xl">
          <div className="inline-block px-4 py-2 bg-primary/20 backdrop-blur-sm rounded-full border border-primary/30 mb-6">
            <span className="text-primary-light text-sm font-medium tracking-wide uppercase">
              {locale === 'ar' ? 'عيادات لافيرا التجميلية' : 'LAVERA COSMETIC CLINICS'}
            </span>
          </div>
          <h1 className={`text-5xl md:text-7xl font-bold text-white leading-tight mb-4 ${locale === 'en' ? 'font-heading-en' : ''}`}>
            {dict.hero.title}
          </h1>
          <p className="text-2xl md:text-3xl text-primary-light font-medium mb-4">
            {dict.hero.subtitle}
          </p>
          <p className="text-lg text-gray-200 mb-8 max-w-2xl leading-relaxed">
            {dict.hero.description}
          </p>
          <ShineButton href="#appointment">
            {dict.hero.cta}
          </ShineButton>
        </div>
      </div>
    </section>
  )
}
