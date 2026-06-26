import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function BackgroundCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x000000, 0)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 100)
    camera.position.z = 6

    // --- Ink particle dots (manga screentone style) ---
    const COUNT = 900
    const pos = new Float32Array(COUNT * 3)
    for (let i = 0; i < COUNT; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 30
      pos[i * 3 + 1] = (Math.random() - 0.5) * 22
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    const mat = new THREE.PointsMaterial({
      color: 0x0a0a0a,
      size: 0.03,
      transparent: true,
      opacity: 0.18,
      sizeAttenuation: true,
    })
    const dots = new THREE.Points(geo, mat)
    scene.add(dots)

    // --- Manga panel border lines ---
    const lineMat = new THREE.LineBasicMaterial({ color: 0x0a0a0a, transparent: true, opacity: 0.06 })
    const makeHLine = (y) => {
      const g = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-20, y, -3),
        new THREE.Vector3(20, y, -3),
      ])
      return new THREE.Line(g, lineMat)
    }
    const makeVLine = (x) => {
      const g = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(x, -14, -3),
        new THREE.Vector3(x, 14, -3),
      ])
      return new THREE.Line(g, lineMat)
    }
    const lines = new THREE.Group()
    for (let i = -5; i <= 5; i++) lines.add(makeHLine(i * 2.2))
    for (let i = -6; i <= 6; i++) lines.add(makeVLine(i * 2.4))
    scene.add(lines)

    // --- Floating geometric shapes (manga panel frames) ---
    const mkSquare = (x, y, z, size, rot) => {
      const g = new THREE.EdgesGeometry(new THREE.BoxGeometry(size, size, 0.01))
      const m = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0x0a0a0a, transparent: true, opacity: 0.1 }))
      m.position.set(x, y, z)
      m.rotation.z = rot
      return m
    }
    const sq1 = mkSquare(7, 3, -2, 3, 0.3)
    const sq2 = mkSquare(-8, -2, -3, 2, -0.5)
    const sq3 = mkSquare(4, -5, -1, 1.5, 0.8)
    scene.add(sq1, sq2, sq3)

    // Mouse
    const mouse = { x: 0, y: 0 }
    const onMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('mousemove', onMove)

    const onResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight)
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
    }
    window.addEventListener('resize', onResize)

    let scrollY = 0
    window.addEventListener('scroll', () => { scrollY = window.scrollY })

    let animId, t = 0
    const animate = () => {
      animId = requestAnimationFrame(animate)
      t += 0.004

      dots.rotation.z = t * 0.04
      lines.position.y = -scrollY * 0.0015

      sq1.rotation.z = 0.3 + t * 0.08
      sq2.rotation.z = -0.5 - t * 0.06
      sq3.rotation.z = 0.8 + t * 0.12

      camera.position.x += (mouse.x * 0.2 - camera.position.x) * 0.025
      camera.position.y += (mouse.y * 0.15 - camera.position.y) * 0.025
      camera.lookAt(scene.position)

      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
    }
  }, [])

  return (
    <canvas ref={canvasRef} id="bg-canvas" style={{
      position: 'fixed', top: 0, left: 0,
      width: '100%', height: '100%',
      zIndex: 0, pointerEvents: 'none',
    }} />
  )
}
