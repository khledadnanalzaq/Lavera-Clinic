import { Almarai, Playfair_Display, Inter } from 'next/font/google'
import dynamic from 'next/dynamic'
import './globals.css'

const MagicCursor = dynamic(() => import('@/components/MagicCursor'), { ssr: false })

const almarai = Almarai({
  subsets: ['arabic'],
  weight: ['300', '400', '700', '800'],
  variable: '--font-almarai',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '700', '900'],
  variable: '--font-playfair',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
})

export async function generateMetadata({ params }) {
  const { locale } = await params
  const isAr = locale === 'ar'

  return {
    title: isAr ? 'عيادات لافيرا - جلدية، تجميل، ليزر' : 'Lavera Clinics - Dermatology, Cosmetics, Laser',
    description: isAr
      ? 'أفضل عيادات الجلدية والتجميل والليزر في الرياض. نخبة من الاستشاريين والأطباء بأحدث التقنيات.'
      : 'Premier dermatology, cosmetics and laser clinics in Riyadh. Expert consultants with cutting-edge technology.',
    openGraph: {
      title: isAr ? 'عيادات لافيرا' : 'Lavera Clinics',
      description: isAr
        ? 'كل ما يخص جمالك تحت سقف واحد'
        : 'Everything for your beauty under one roof',
      locale: isAr ? 'ar_SA' : 'en_US',
      siteName: 'Lavera Clinics',
    },
  }
}

export async function generateStaticParams() {
  return [{ locale: 'ar' }, { locale: 'en' }]
}

export default async function RootLayout({ children, params }) {
  const { locale } = await params
  const isRtl = locale === 'ar'

  return (
    <html
      lang={locale}
      dir={isRtl ? 'rtl' : 'ltr'}
      className={`${almarai.variable} ${playfair.variable} ${inter.variable}`}
    >
      <body>
        <MagicCursor />
        {children}
      </body>
    </html>
  )
}
