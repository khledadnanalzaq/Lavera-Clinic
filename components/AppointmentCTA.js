'use client'

import { useState } from 'react'

export default function AppointmentCTA({ dict, locale }) {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const services = dict.appointment.serviceOptions
  const branches = dict.appointment.branchOptions

  return (
    <section id="appointment" className="py-24 bg-white" aria-labelledby="appointment-title">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 id="appointment-title" className={`text-4xl font-bold text-text mb-4 ${locale === 'en' ? 'font-heading-en' : ''}`}>
            {dict.appointment.title}
          </h2>
          <p className="text-text-light">{dict.appointment.description}</p>
        </div>

        {submitted ? (
          <div className="text-center p-12 bg-gradient-to-br from-primary/10 to-primary/5 rounded-3xl" role="alert">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary to-primary-light flex items-center justify-center" aria-hidden="true">
              <svg className="w-10 h-10 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h3 className={`text-2xl font-bold text-text mb-2 ${locale === 'en' ? 'font-heading-en' : ''}`}>
              {locale === 'ar' ? 'تم استلام طلبك!' : 'Request Received!'}
            </h3>
            <p className="text-text-light">
              {locale === 'ar'
                ? 'سيتواصل معك فريقنا قريباً لتأكيد موعدك'
                : 'Our team will contact you soon to confirm your appointment'}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-6" noValidate>
            <div className="sm:col-span-2 sm:grid sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="appointment-name" className="block text-sm font-medium text-text mb-2">
                  {dict.appointment.nameLabel}
                </label>
                <input
                  id="appointment-name"
                  type="text"
                  required
                  placeholder={dict.appointment.namePlaceholder}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300 bg-cream/50"
                  aria-required="true"
                />
              </div>
              <div>
                <label htmlFor="appointment-phone" className="block text-sm font-medium text-text mb-2">
                  {dict.appointment.phoneLabel}
                </label>
                <input
                  id="appointment-phone"
                  type="tel"
                  required
                  placeholder={dict.appointment.phonePlaceholder}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300 bg-cream/50"
                  aria-required="true"
                />
              </div>
            </div>
            <div>
              <label htmlFor="appointment-service" className="block text-sm font-medium text-text mb-2">
                {dict.appointment.serviceLabel}
              </label>
              <select
                id="appointment-service"
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300 bg-cream/50 text-text-light"
                aria-required="true"
              >
                <option value="">{dict.appointment.servicePlaceholder}</option>
                <option value="dermatology">{services.dermatology}</option>
                <option value="cosmetics">{services.cosmetics}</option>
                <option value="laser">{services.laser}</option>
                <option value="consultation">{services.consultation}</option>
              </select>
            </div>
            <div>
              <label htmlFor="appointment-branch" className="block text-sm font-medium text-text mb-2">
                {dict.appointment.branchLabel}
              </label>
              <select
                id="appointment-branch"
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300 bg-cream/50 text-text-light"
                aria-required="true"
              >
                <option value="">{dict.appointment.branchPlaceholder}</option>
                <option value="malqa">{branches.malqa}</option>
                <option value="yarmouk">{branches.yarmouk}</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <button
                type="submit"
                className="shine-button w-full px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-primary-light text-white font-bold text-lg transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 hover:scale-[1.02] cursor-pointer"
              >
                {dict.appointment.submit}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}
