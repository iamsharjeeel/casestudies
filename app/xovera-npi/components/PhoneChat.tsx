'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import * as THREE from 'three'

export default function PhoneChat() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const { clientWidth: w, clientHeight: h } = container
    const width = w || 500
    const height = h || 600

    // Scene setup
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100)
    camera.position.z = 6

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    renderer.setSize(width, height)
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    // 300 particles
    const PARTICLE_COUNT = 300
    const positions = new Float32Array(PARTICLE_COUNT * 3)
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 14
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))

    const material = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.06,
      transparent: true,
      opacity: 0.12,
      sizeAttenuation: true,
    })

    const particles = new THREE.Points(geometry, material)
    scene.add(particles)

    let animId: number
    let elapsed = 0

    function animate() {
      animId = requestAnimationFrame(animate)
      elapsed += 0.001
      particles.rotation.y = elapsed * 0.08
      particles.rotation.x = elapsed * 0.04
      renderer.render(scene, camera)
    }

    if (reducedMotion) {
      renderer.render(scene, camera)
    } else {
      animate()
    }

    const handleResize = () => {
      const newW = container.clientWidth || width
      const newH = container.clientHeight || height
      camera.aspect = newW / newH
      camera.updateProjectionMatrix()
      renderer.setSize(newW, newH)
    }
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', handleResize)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div className="relative flex items-center justify-center min-h-[520px]">
      {/* Three.js particle canvas — clipped to this column */}
      <div
        ref={containerRef}
        className="absolute inset-0 overflow-hidden"
        aria-hidden="true"
        style={{ zIndex: 0 }}
      />

      {/* Phone mockup */}
      <div className="relative w-72 rounded-3xl border border-white/20 bg-[#1C1C1C] p-4 mx-auto shadow-2xl" style={{ zIndex: 10 }}>
        {/* Header row */}
        <div className="flex items-center gap-2 pb-3 border-b border-white/10">
          <div className="w-8 h-8 rounded-full bg-[#FEF0EB] flex items-center justify-center shrink-0 overflow-hidden">
            <Image
              src="/brand/voxility-icon.svg"
              alt=""
              width={18}
              height={18}
              aria-hidden="true"
            />
          </div>
          <div>
            <p className="text-white text-sm font-semibold leading-none">Xovera</p>
            <div className="flex items-center gap-1 mt-1">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
              <span className="text-white/40 text-xs">online</span>
            </div>
          </div>
        </div>

        {/* Message thread */}
        <div className="flex flex-col gap-2 pt-3">
          {/* Received */}
          <div className="self-start max-w-[85%] bg-white/10 rounded-2xl rounded-tl-sm px-3 py-2">
            <p className="text-white/80 text-sm">Hi, saw your ad — how much is membership? 😊</p>
          </div>

          {/* Sent */}
          <div className="self-end max-w-[85%] bg-[#F4501E] rounded-2xl rounded-tr-sm px-3 py-2">
            <p className="text-white text-sm">Hey! Thanks for reaching out 👋 Plans start at $89/mo. Want to book a free trial?</p>
          </div>

          {/* Received */}
          <div className="self-start max-w-[85%] bg-white/10 rounded-2xl rounded-tl-sm px-3 py-2">
            <p className="text-white/80 text-sm">Yeah, tomorrow evening could work.</p>
          </div>

          {/* Sent */}
          <div className="self-end max-w-[85%] bg-[#F4501E] rounded-2xl rounded-tr-sm px-3 py-2">
            <p className="text-white text-sm">Perfect — I&apos;ve got Thu 6:30pm open. Want me to lock it in?</p>
          </div>

          {/* Received */}
          <div className="self-start max-w-[85%] bg-white/10 rounded-2xl rounded-tl-sm px-3 py-2">
            <p className="text-white/80 text-sm">Yes please 🙌</p>
          </div>

          {/* System message */}
          <p className="text-center text-xs text-[#F4501E] mt-1 px-2">
            Booked! You&apos;ll get a reminder text. See you Thursday.
          </p>

          {/* System pill */}
          <div className="flex justify-center pb-1">
            <span className="text-xs bg-green-400/20 text-green-400 rounded-full px-3 py-1">
              ✓ Tour booked · synced to CRM
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
