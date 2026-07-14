'use client'

import { useEffect, useRef } from 'react'

export default function MagicCursor() {
  const dotRef = useRef(null)

  useEffect(() => {
    const dot = dotRef.current
    if (!dot) return

    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    if (isTouch) return

    let target = { x: -100, y: -100 }
    let current = { x: -100, y: -100 }
    let rafId = null
    let isHovering = false
    let currentHovered = null

    const selectors = "a, button, [role='button'], input, textarea, select, label"

    const move = (e) => {
      target.x = e.clientX
      target.y = e.clientY
    }

    const lerp = () => {
      current.x += (target.x - current.x) * 0.12
      current.y += (target.y - current.y) * 0.12
      dot.style.transform = `translate(${current.x}px, ${current.y}px)`
      rafId = requestAnimationFrame(lerp)
    }
    rafId = requestAnimationFrame(lerp)

    const onOver = (e) => {
      const el = e.target.closest(selectors)
      if (el && el !== currentHovered) {
        currentHovered = el
        isHovering = true
        dot.style.width = '40px'
        dot.style.height = '40px'
      }
    }

    const onOut = (e) => {
      if (!currentHovered) return
      if (e.relatedTarget && currentHovered.contains(e.relatedTarget)) return
      const nextEl = e.relatedTarget?.closest(selectors)
      if (nextEl) {
        currentHovered = nextEl
        return
      }
      currentHovered = null
      isHovering = false
      dot.style.width = '20px'
      dot.style.height = '20px'
    }

    document.addEventListener('mousemove', move, { passive: true })
    document.addEventListener('mouseover', onOver, true)
    document.addEventListener('mouseout', onOut, true)

    return () => {
      cancelAnimationFrame(rafId)
      document.removeEventListener('mousemove', move)
      document.removeEventListener('mouseover', onOver, true)
      document.removeEventListener('mouseout', onOut, true)
    }
  }, [])

  return (
    <div
      ref={dotRef}
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        width: '20px',
        height: '20px',
        borderRadius: '50%',
        background: '#C19D46',
        pointerEvents: 'none',
        zIndex: 99999,
        transform: 'translate(-100px, -100px)',
        transition: 'width 0.25s ease, height 0.25s ease',
        backdropFilter: 'blur(4px) saturate(1.4)',
        WebkitBackdropFilter: 'blur(4px) saturate(1.4)',
      }}
    />
  )
}
