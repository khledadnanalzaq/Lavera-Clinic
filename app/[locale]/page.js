import { getDictionary } from '@/lib/dictionary'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Services from '@/components/Services'
import WhyUs from '@/components/WhyUs'
import Branches from '@/components/Branches'
import Testimonials from '@/components/Testimonials'
import BeforeAfter from '@/components/BeforeAfter'
import AppointmentCTA from '@/components/AppointmentCTA'
import Footer from '@/components/Footer'

export default async function Home({ params }) {
  const { locale } = await params
  const dict = await getDictionary(locale)

  return (
    <>
      <Header dict={dict} locale={locale} />
      <main>
        <Hero dict={dict} locale={locale} />
        <About dict={dict} locale={locale} />
        <Services dict={dict} locale={locale} />
        <BeforeAfter dict={dict} locale={locale} />
        <WhyUs dict={dict} locale={locale} />
        <Testimonials dict={dict} locale={locale} />
        <Branches dict={dict} locale={locale} />
        <AppointmentCTA dict={dict} locale={locale} />
      </main>
      <Footer dict={dict} locale={locale} />
    </>
  )
}
