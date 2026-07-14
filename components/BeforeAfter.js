'use client'

import { useState, useRef, useCallback, useEffect } from 'react'

const casesData = [
  {
    id: 1,
    title: 'فلير',
    before: '/images/before-after/filler-before.png',
    after: '/images/before-after/filler-after.png',
  },
  {
    id: 2,
    title: 'ليزر',
    before: '/images/before-after/laser-before.png',
    after: '/images/before-after/laser-after.png',
  },
  {
    id: 3,
    title: 'بوتوكس',
    before: '/images/before-after/botox-before.png',
    after: '/images/before-after/botox-after.png',
  },
]

function SliderCard({ title, beforeImg, afterImg, isRTL }) {
  const [position, setPosition] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef(null)

  const getPosition = useCallback((clientX) => {
    if (!containerRef.current) return 50
    const rect = containerRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    return Math.max(0, Math.min(100, (x / rect.width) * 100))
  }, [])

  const handleStart = useCallback((clientX) => {
    setIsDragging(true)
    setPosition(getPosition(clientX))
  }, [getPosition])

  const handleMouseDown = (e) => {
    e.preventDefault()
    handleStart(e.clientX)
  }

  const handleTouchStart = (e) => {
    handleStart(e.touches[0].clientX)
  }

  useEffect(() => {
    if (!isDragging) return

    const onMouseMove = (e) => setPosition(getPosition(e.clientX))
    const onTouchMove = (e) => setPosition(getPosition(e.touches[0].clientX))
    const onEnd = () => setIsDragging(false)

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    window.addEventListener('mouseup', onEnd)
    window.addEventListener('touchend', onEnd)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('mouseup', onEnd)
      window.removeEventListener('touchend', onEnd)
    }
  }, [isDragging, getPosition])

  return (
    <div className="bg-[#1a1410] rounded-2xl overflow-hidden border border-[#2a2015] shadow-2xl at-animation-image-style-1">
      <div className="p-5 text-center border-b border-[#2a2015]">
        <h3 className="text-xl font-bold text-primary-light">{title}</h3>
      </div>
      <div
        ref={containerRef}
        className="relative aspect-[4/3] cursor-ew-resize select-none"
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
      >
        <img src={afterImg} alt="بعد" className="absolute inset-0 w-full h-full object-cover" draggable={false} />

        <img
          src={beforeImg}
          alt="قبل"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ clipPath: isRTL ? `inset(0 0 0 ${position}%)` : `inset(0 ${100 - position}% 0 0)` }}
          draggable={false}
        />

        <div className="absolute top-0 bottom-0 w-0.5 bg-primary-light z-10" style={{ left: `${position}%` }}>
          <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 bg-primary-light rounded-full shadow-lg flex items-center justify-center ${isDragging ? '' : 'slider-handle-pulse'}`}>
            <svg className="w-5 h-5 text-[#1a1410]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 4l-6 8 6 8" />
              <path d="M16 4l6 8-6 8" />
            </svg>
          </div>
        </div>

        {isRTL ? (
          <>
            <div className="absolute top-3 right-3 bg-primary-light/90 text-[#1a1410] px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm z-20">
              قبل
            </div>
            <div className="absolute top-3 left-3 bg-[#1a1410]/80 text-primary-light px-3 py-1 rounded-full text-xs font-bold border border-primary-light/50 backdrop-blur-sm z-20">
              بعد
            </div>
          </>
        ) : (
          <>
            <div className="absolute top-3 left-3 bg-primary-light/90 text-[#1a1410] px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm z-20">
              Before
            </div>
            <div className="absolute top-3 right-3 bg-[#1a1410]/80 text-primary-light px-3 py-1 rounded-full text-xs font-bold border border-primary-light/50 backdrop-blur-sm z-20">
              After
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default function BeforeAfter({ dict, locale }) {
  const isRTL = locale === 'ar'

  return (
    <section id="before-after" className="py-24 bg-[#1a1410]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className={`text-4xl font-bold text-primary-light mb-4 ${locale === 'en' ? 'font-heading-en' : ''}`}>
            حالات قبل وبعد
          </h2>
          <p className="text-[#a0937d] text-lg max-w-2xl mx-auto">
            نتائج حقيقية لمرضى حقيقيين — اسحب الشريط لترى الفرق المذهل
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-primary-light rounded-full mx-auto mt-6" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {casesData.map((c) => (
            <SliderCard
              key={c.id}
              title={c.title}
              beforeImg={c.before}
              afterImg={c.after}
              isRTL={isRTL}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
