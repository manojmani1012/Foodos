import React from 'react'
import tileImg from '../assets/foodos-mark.png'
import glyphImg from '../assets/foodos-glyph.png'

/**
 * variant='icon'   - the white Foodos tile with the mark, for green backgrounds
 * variant='inline' - the mark on its own, trimmed tight, plus the 'Foodos' wordmark
 *                    in green, for white pages (a white tile would vanish there)
 */
export default function FoodosLogo({ variant = 'inline', size = 40 }) {
  if (variant === 'icon') {
    return (
      <img
        src={tileImg}
        alt="Foodos"
        style={{ width: size, height: size, display: 'block', flexShrink: 0 }}
      />
    )
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: size * 0.25 }}>
      <img
        src={glyphImg}
        alt="Foodos"
        style={{ height: size * 1.15, width: 'auto', display: 'block', flexShrink: 0 }}
      />
      <span
        style={{
          fontSize: size * 0.7,
          fontWeight: 800,
          color: '#1a5c35',
          letterSpacing: '-0.4px',
          fontFamily: 'Inter, sans-serif',
          lineHeight: 1,
        }}
      >
        Foodos
      </span>
    </div>
  )
}
