'use client'

import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function parseNumber(str) {
  const match = str.match(/^(\d+)(.*)$/)
  return match ? { num: parseInt(match[1], 10), suffix: match[2] } : { num: 0, suffix: str }
}

function CounterStat({ stat, locale }) {
  const ref = useRef(null)
  const numRef = useRef(null)
  const { num: target, suffix } = parseNumber(stat.number)

  useEffect(() => {
    const el = numRef.current
    if (!el) return

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: ref.current,
        start: 'top 80%',
        once: true,
        onEnter: () => {
          const obj = { val: 0 }
          gsap.to(obj, {
            val: target,
            duration: 2,
            ease: 'power2.out',
            onUpdate: () => {
              el.textContent = Math.floor(obj.val) + suffix
            },
          })
        },
      })
    }, ref)

    return () => ctx.revert()
  }, [target, suffix])

  return (
    <div ref={ref} className="text-center p-4 bg-white rounded-xl shadow-sm">
      <div ref={numRef} className="text-2xl font-bold text-primary">0{suffix}</div>
      <div className="text-xs text-text-light mt-1">{stat.label}</div>
    </div>
  )
}

export default function About({ dict, locale }) {
  return (
    <section className="py-24 bg-cream" aria-labelledby="about-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className={`${locale === 'ar' ? 'md:order-2' : ''}`}>
            <div className="relative at-animation-image-style-1">
              <img
                src="/images/images/magnific_lavera-beauty-aesthetic-c_BmMQMiwoQR.png"
                alt="Lavera Clinic Reception"
                className="w-full h-96 object-cover rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -end-6 w-32 h-32 bg-primary/10 rounded-2xl -z-10" aria-hidden="true" />
            </div>
          </div>
          <div>
            <h2 id="about-title" className={`text-4xl font-bold text-text mb-6 ${locale === 'en' ? 'font-heading-en' : ''}`}>
              {dict.about.title}
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-primary-light rounded-full mb-6" />
            <p className="text-text-light leading-relaxed text-lg">
              {dict.about.description}
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { number: '10+', label: locale === 'ar' ? 'سنوات خبرة' : 'Years Experience' },
                { number: '15K+', label: locale === 'ar' ? 'عميل سعيد' : 'Happy Clients' },
                { number: '50+', label: locale === 'ar' ? 'خدمة علاجية' : 'Treatments' },
              ].map((stat, i) => (
                <CounterStat key={i} stat={stat} locale={locale} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
