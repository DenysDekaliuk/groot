'use client'

import { Button } from "../src/components/ui/button"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h2 className="text-2xl font-bold mb-4">Er is iets misgegaan!</h2>
      <Button onClick={() => reset()}>Probeer opnieuw</Button>
    </div>
  )
}