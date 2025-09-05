'use client'

import { useEffect } from 'react'

interface KoalendarEmbedProps {
  className?: string
}

export const KoalendarEmbed: React.FC<KoalendarEmbedProps> = ({ className }) => {
  useEffect(() => {
    // Define the Koalendar function on window if it doesn't exist
    if (typeof window !== 'undefined' && !window.Koalendar) {
      window.Koalendar = window.Koalendar || function() {
        (window.Koalendar.props = window.Koalendar.props || []).push(arguments)
      }
    }

    // Load the Koalendar script
    const script = document.createElement('script')
    script.src = 'https://koalendar.com/assets/widget.js'
    script.async = true
    document.head.appendChild(script)

    script.onload = () => {
      if (window.Koalendar) {
        window.Koalendar('inline', {
          url: "https://koalendar.com/e/discovery-call-with-max",
          selector: "#inline-widget-discovery-call-with-max"
        })
      }
    }

    return () => {
      // Cleanup script on unmount
      if (script.parentNode) {
        script.parentNode.removeChild(script)
      }
    }
  }, [])

  return (
    <div 
      id="inline-widget-discovery-call-with-max" 
      className={className}
    />
  )
}

// Extend Window interface for TypeScript
declare global {
  interface Window {
    Koalendar: any
  }
}