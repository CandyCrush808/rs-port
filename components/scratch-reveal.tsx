'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { PointerEvent } from 'react'

const topImageUrl =
  'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1-A0FtKEqVMFMTrd5IMJdWJbVdqSWtG8.png'
const revealedImageUrl =
  'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2-5xkOECPvjwk3dcD1hgUi0TqJmaGMqw.jpg'

export function ScratchReveal({ onComplete }: { onComplete: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const borderCanvasRef = useRef<HTMLCanvasElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)
  const drawingRef = useRef(false)
  const lastPointRef = useRef<{ x: number; y: number } | null>(null)
  const completeRef = useRef(false)
  const [ready, setReady] = useState(false)
  const [started, setStarted] = useState(false)
  const [complete, setComplete] = useState(false)

  const sizeCanvas = useCallback(() => {
    const canvas = canvasRef.current
    const image = imageRef.current
    if (!canvas || !image?.complete || !image.naturalWidth) return

    const borderCanvas = borderCanvasRef.current
    const bounds = canvas.getBoundingClientRect()
    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = Math.round(bounds.width * ratio)
    canvas.height = Math.round(bounds.height * ratio)
    if (borderCanvas) {
      borderCanvas.width = canvas.width
      borderCanvas.height = canvas.height
      borderCanvas.getContext('2d')?.setTransform(ratio, 0, 0, ratio, 0, 0)
    }
    const context = canvas.getContext('2d', { willReadFrequently: true })
    if (!context) return

    context.setTransform(ratio, 0, 0, ratio, 0, 0)
    context.globalCompositeOperation = 'source-over'
    context.clearRect(0, 0, bounds.width, bounds.height)
    const scale = Math.max(bounds.width / image.naturalWidth, bounds.height / image.naturalHeight)
    const width = image.naturalWidth * scale
    const height = image.naturalHeight * scale
    context.drawImage(image, (bounds.width - width) / 2, (bounds.height - height) / 2, width, height)
    setReady(true)
  }, [])

  useEffect(() => {
    const image = imageRef.current
    if (!image) return
    if (image.complete) sizeCanvas()
    else image.addEventListener('load', sizeCanvas)
    const observer = new ResizeObserver(sizeCanvas)
    if (canvasRef.current) observer.observe(canvasRef.current)
    return () => {
      image.removeEventListener('load', sizeCanvas)
      observer.disconnect()
    }
  }, [sizeCanvas])

  const scratchAt = (event: PointerEvent<HTMLCanvasElement>, forceCheck = false) => {
    const canvas = canvasRef.current
    if (!canvas || completeRef.current) return
    const bounds = canvas.getBoundingClientRect()
    const point = { x: event.clientX - bounds.left, y: event.clientY - bounds.top }
    const context = canvas.getContext('2d', { willReadFrequently: true })
    const borderContext = borderCanvasRef.current?.getContext('2d')
    if (!context || !borderContext) return

    setStarted(true)
    const radius = Math.max(18, bounds.width * 0.047)
    context.globalCompositeOperation = 'destination-out'
    const eraseCircle = (x: number, y: number) => {
      const gradient = context.createRadialGradient(x, y, radius * 0.3, x, y, radius)
      gradient.addColorStop(0, 'rgba(0, 0, 0, 1)')
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)')
      context.fillStyle = gradient
      context.beginPath()
      context.arc(x, y, radius, 0, Math.PI * 2)
      context.fill()
    }
    const traceScratchBoundary = (from: { x: number; y: number }, to: { x: number; y: number }) => {
      const scale = canvas.width / bounds.width
      const padding = Math.ceil((radius + 2) * scale)
      const left = Math.max(0, Math.floor(Math.min(from.x, to.x) * scale) - padding)
      const top = Math.max(0, Math.floor(Math.min(from.y, to.y) * scale) - padding)
      const right = Math.min(canvas.width, Math.ceil(Math.max(from.x, to.x) * scale) + padding)
      const bottom = Math.min(canvas.height, Math.ceil(Math.max(from.y, to.y) * scale) + padding)
      const width = right - left
      const height = bottom - top
      if (width < 3 || height < 3) return

      borderContext.clearRect(left / scale, top / scale, width / scale, height / scale)
      const pixels = context.getImageData(left, top, width, height).data
      borderContext.fillStyle = '#fff'
      const alphaAt = (x: number, y: number) => pixels[(y * width + x) * 4 + 3]
      for (let y = 1; y < height - 1; y++) {
        for (let x = 1; x < width - 1; x++) {
          if (alphaAt(x, y) >= 180) continue
          const normalX = Number(alphaAt(x - 1, y) >= 180) - Number(alphaAt(x + 1, y) >= 180)
          const normalY = Number(alphaAt(x, y - 1) >= 180) - Number(alphaAt(x, y + 1) >= 180)
          if (normalX === 0 && normalY === 0) continue

          const tangent = (normalX !== 0 ? top + y : left + x) / scale
          const roughness =
            (Math.sin(tangent * 0.31) * 2.8 + Math.sin(tangent * 0.085 + 1.7) * 1.5) * scale
          const offsetX = Math.round(normalX * roughness)
          const offsetY = Math.round(normalY * roughness)
          const tornWidth =
            1.7 + (Math.sin(tangent * 0.17) + 1) * 0.7 + (Math.sin(tangent * 0.052 + 1.6) + 1) * 0.25
          const thickness = Math.max(1, Math.round(tornWidth * scale))

          for (let edge = 0; edge < thickness; edge++) {
            const edgeX = left + x + offsetX + normalX * edge
            const edgeY = top + y + offsetY + normalY * edge
            borderContext.fillRect(edgeX / scale, edgeY / scale, 1 / scale, 1 / scale)
          }
        }
      }
    }

    if (lastPointRef.current) {
      const previous = lastPointRef.current
      const distance = Math.hypot(point.x - previous.x, point.y - previous.y)
      const steps = Math.max(1, Math.ceil(distance / (radius * 0.32)))
      for (let step = 1; step <= steps; step++) {
        const progress = step / steps
        eraseCircle(
          previous.x + (point.x - previous.x) * progress,
          previous.y + (point.y - previous.y) * progress,
        )
      }
    } else {
      eraseCircle(point.x, point.y)
    }
    traceScratchBoundary(lastPointRef.current ?? point, point)
    lastPointRef.current = point

    if (forceCheck || Math.random() < 0.12) {
      const sample = document.createElement('canvas')
      sample.width = 72
      sample.height = 72
      const sampleContext = sample.getContext('2d', { willReadFrequently: true })
      if (sampleContext) {
        sampleContext.drawImage(canvas, 0, 0, sample.width, sample.height)
        const pixels = sampleContext.getImageData(0, 0, sample.width, sample.height).data
        let transparent = 0
        for (let index = 3; index < pixels.length; index += 4) {
          if (pixels[index] < 80) transparent++
        }
        if (transparent / (sample.width * sample.height) >= 0.6) {
          completeRef.current = true
          setComplete(true)
          onComplete()
          context.clearRect(0, 0, bounds.width, bounds.height)
          borderContext.clearRect(0, 0, bounds.width, bounds.height)
        }
      }
    }
  }

  const finishStroke = () => {
    drawingRef.current = false
    lastPointRef.current = null
  }

  return (
    <div className={`scratch-frame${complete ? ' is-complete' : ''}`}>
      <img
        ref={imageRef}
        className="scratch-underlay"
        src={topImageUrl}
        alt="Aashi’s original anime-style portrait at her desk"
        crossOrigin="anonymous"
        draggable={false}
        onLoad={sizeCanvas}
      />
      <img
        className="scratch-revealed"
        src={revealedImageUrl}
        alt="Aashi’s smiling pixel-art portrait"
        crossOrigin="anonymous"
        draggable={false}
      />
      <canvas
        ref={canvasRef}
        className="scratch-canvas"
        aria-label="Scratch the portrait to reveal the hidden pixel-art illustration"
        role="img"
        style={{ opacity: ready && !complete ? 1 : 0 }}
        onPointerDown={(event) => {
          if (completeRef.current) return
          event.preventDefault()
          drawingRef.current = true
          event.currentTarget.setPointerCapture(event.pointerId)
          scratchAt(event)
        }}
        onPointerMove={(event) => {
          if (drawingRef.current) scratchAt(event)
        }}
        onPointerUp={(event) => {
          if (drawingRef.current) scratchAt(event, true)
          finishStroke()
        }}
        onPointerCancel={finishStroke}
        onLostPointerCapture={finishStroke}
      />
      <canvas ref={borderCanvasRef} className="scratch-border-canvas" aria-hidden="true" />
      <div className={`scratch-invite${started || complete ? ' is-hidden' : ''}`} aria-hidden="true">
        <span className="invite-spark" />
        <span>Scratch to discover</span>
      </div>
      <span className="image-index" aria-hidden="true">{complete ? '02' : '01'}</span>
      <span className="sr-only" aria-live="polite">{complete ? 'Second illustration revealed' : ''}</span>
    </div>
  )
}
