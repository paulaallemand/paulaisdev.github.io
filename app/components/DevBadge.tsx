'use client'

import { useEffect, useState } from 'react'
import { isDevMode } from '@/lib/auth'

export function DevBadge() {
  const [showBadge, setShowBadge] = useState(false)

  useEffect(() => {
    if (isDevMode()) {
      setShowBadge(true)
    }
  }, [])

  if (!showBadge) return null

  return (
    <div
      style={{
        position: 'fixed',
        top: '1rem',
        right: '1rem',
        backgroundColor: '#4f46e5',
        color: '#fff',
        padding: '0.5rem 1rem',
        borderRadius: '4px',
        fontSize: '0.875rem',
        zIndex: 10000,
        boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
      }}
    >
      🧪 DEV MODE (sem login)
    </div>
  )
}
