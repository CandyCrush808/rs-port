'use client'

import { ScratchReveal } from '@/components/scratch-reveal'

export default function Page() {
  return (
    <main className="background-stage" aria-label="Scratch the watercolour illustration to reveal the sleepy chibi illustration">
      <ScratchReveal onComplete={() => undefined} />
    </main>
  )
}
