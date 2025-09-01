'use client'

import { useEffect } from 'react'
import { reportWebVitals } from '../lib/performance'

export function ClientWrapper({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Report web vitals
    if (typeof window !== 'undefined') {
      import('web-vitals').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
        getCLS(reportWebVitals)
        getFID(reportWebVitals)
        getFCP(reportWebVitals)
        getLCP(reportWebVitals)
        getTTFB(reportWebVitals)
      })
    }
  }, [])

  return <>{children}</>
}