import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

type Point = { x: number; y: number }

function roundedRectPoints(width: number, height: number, radius: number): Point[] {
  const points: Point[] = []
  const corners = [
    { x: width / 2 - radius, y: -height / 2 + radius, start: -Math.PI / 2 },
    { x: width / 2 - radius, y: height / 2 - radius, start: 0 },
    { x: -width / 2 + radius, y: height / 2 - radius, start: Math.PI / 2 },
    { x: -width / 2 + radius, y: -height / 2 + radius, start: Math.PI },
  ]
  corners.forEach(corner => {
    for (let step = 0; step <= 10; step += 1) {
      const angle = corner.start + (Math.PI / 2) * step / 10
      points.push({ x: corner.x + Math.cos(angle) * radius, y: corner.y + Math.sin(angle) * radius })
    }
  })
  return points
}

export function AboutPortal() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    const section = canvas?.parentElement
    const context = canvas?.getContext('2d')
    if (!canvas || !section || !context) return

    let width = 0
    let height = 0
    let frame = 0
    let pointerX = 0
    let pointerY = 0
    let targetX = 0
    let targetY = 0
    let start = performance.now()

    const resize = () => {
      const bounds = section.getBoundingClientRect()
      width = bounds.width
      height = bounds.height
      const scale = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * scale)
      canvas.height = Math.round(height * scale)
      context.setTransform(scale, 0, 0, scale, 0, 0)
      draw(performance.now())
    }

    const pointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || reduceMotion) return
      const bounds = section.getBoundingClientRect()
      targetX = ((event.clientX - bounds.left) / bounds.width - .5) * 26
      targetY = ((event.clientY - bounds.top) / bounds.height - .5) * -22
    }
    const pointerLeave = () => { targetX = 0; targetY = 0 }

    const draw = (now: number) => {
      if (!width || !height) return
      context.clearRect(0, 0, width, height)
      const elapsed = (now - start) / 1000
      pointerX += (targetX - pointerX) * .07
      pointerY += (targetY - pointerY) * .07
      const idleTilt = reduceMotion ? 0 : Math.sin(elapsed * .42) * 2.4
      const rotateX = (pointerY + idleTilt) * Math.PI / 180
      const rotateY = (pointerX + idleTilt * .55) * Math.PI / 180
      const mobile = width <= 640
      const centerX = width * (mobile ? .5 : .27)
      const centerY = height * (mobile ? .53 : .4)
      const portalWidth = Math.min(width * (mobile ? .84 : .32), mobile ? 360 : 470)
      const portalHeight = Math.min(height * (mobile ? .32 : .45), mobile ? 430 : 590)
      const radius = Math.min(portalWidth * .38, portalHeight * .27)
      const focal = 1050

      const project = (point: Point): Point & { depth: number; scale: number } => {
        const x = point.x * Math.cos(rotateY)
        const y = point.y * Math.cos(rotateX)
        const depth = point.x * Math.sin(rotateY) - point.y * Math.sin(rotateX)
        const scale = focal / (focal + depth)
        return { x: centerX + x * scale, y: centerY + y * scale, depth, scale }
      }
      const path = (w: number, h: number, r: number) => {
        const projected = roundedRectPoints(w, h, r).map(project)
        context.beginPath()
        projected.forEach((point, index) => index ? context.lineTo(point.x, point.y) : context.moveTo(point.x, point.y))
        context.closePath()
        return projected
      }

      path(portalWidth, portalHeight, radius)
      const glow = context.createRadialGradient(centerX, centerY, 8, centerX, centerY, portalWidth * .78)
      glow.addColorStop(0, 'rgba(106, 72, 146, .10)')
      glow.addColorStop(.62, 'rgba(38, 48, 77, .045)')
      glow.addColorStop(1, 'rgba(5, 8, 20, 0)')
      context.save()
      context.globalAlpha = .74
      context.fillStyle = 'rgba(8, 11, 24, .22)'
      context.fill()
      context.clip()
      context.fillStyle = glow
      context.fillRect(centerX - portalWidth, centerY - portalHeight, portalWidth * 2, portalHeight * 2)

      // A softly glowing planet and sparse stars sit inside the moving portal window.
      const planet = project({ x: portalWidth * .06, y: portalHeight * .2 })
      const planetRadius = Math.min(portalWidth, portalHeight) * .21 * planet.scale
      const planetGlow = context.createRadialGradient(planet.x - planetRadius * .25, planet.y - planetRadius * .42, planetRadius * .08, planet.x, planet.y, planetRadius * 1.35)
      planetGlow.addColorStop(0, 'rgba(255, 218, 174, .88)')
      planetGlow.addColorStop(.28, 'rgba(206, 127, 119, .8)')
      planetGlow.addColorStop(.68, 'rgba(118, 69, 102, .62)')
      planetGlow.addColorStop(1, 'rgba(118, 69, 102, 0)')
      context.fillStyle = planetGlow
      context.beginPath()
      context.ellipse(planet.x, planet.y, planetRadius * 1.32, planetRadius * .86, rotateY * .42, 0, Math.PI * 2)
      context.fill()
      for (let star = 0; star < 44; star += 1) {
        const x = Math.sin(star * 127.1 + 2) * .42 * portalWidth
        const y = Math.cos(star * 311.7 + 4) * .44 * portalHeight
        const point = project({ x, y })
        const twinkle = .25 + (Math.sin(elapsed * 1.4 + star) + 1) * .2
        context.fillStyle = `rgba(226, 232, 255, ${twinkle})`
        context.beginPath()
        context.arc(point.x, point.y, star % 9 === 0 ? 1.4 : .8, 0, Math.PI * 2)
        context.fill()
      }
      context.restore()

      context.save()
      context.globalAlpha = .48
      context.lineWidth = 1
      const edge = context.createLinearGradient(centerX - portalWidth / 2, centerY - portalHeight / 2, centerX + portalWidth / 2, centerY + portalHeight / 2)
      edge.addColorStop(0, 'rgba(179, 123, 219, .08)')
      edge.addColorStop(.45, 'rgba(202, 215, 247, .42)')
      edge.addColorStop(1, 'rgba(129, 186, 211, .12)')
      context.strokeStyle = edge
      path(portalWidth, portalHeight, radius)
      context.stroke()
      context.globalAlpha = .2
      path(portalWidth * .91, portalHeight * .91, radius * .9)
      context.stroke()
      context.restore()

      if (!reduceMotion) frame = window.requestAnimationFrame(draw)
    }

    const observer = new ResizeObserver(resize)
    observer.observe(section)
    section.addEventListener('pointermove', pointerMove)
    section.addEventListener('pointerleave', pointerLeave)
    resize()
    if (!reduceMotion) frame = window.requestAnimationFrame(draw)

    return () => {
      observer.disconnect()
      section.removeEventListener('pointermove', pointerMove)
      section.removeEventListener('pointerleave', pointerLeave)
      window.cancelAnimationFrame(frame)
    }
  }, [reduceMotion])

  return <canvas ref={canvasRef} className="about-portal-canvas" aria-hidden="true" />
}
