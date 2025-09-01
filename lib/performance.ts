export function measurePerformance(name: string) {
  if (typeof window !== 'undefined' && 'performance' in window) {
    return {
      start: () => performance.mark(`${name}-start`),
      end: () => {
        performance.mark(`${name}-end`)
        performance.measure(name, `${name}-start`, `${name}-end`)
      }
    }
  }
  return {
    start: () => {},
    end: () => {}
  }
}

export function reportWebVitals(metric: { name: string; value: number; id: string }) {
  if (process.env.NODE_ENV === 'production') {
    console.log(metric)
    // Here you could send to analytics service
  }
}