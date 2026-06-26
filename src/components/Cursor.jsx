import { useEffect } from 'react'
import { gsap } from 'gsap'

export default function Cursor() {
  useEffect(() => {
    const dot = document.getElementById('cursor')
    const ring = document.getElementById('cursor-ring')
    let rx = 0, ry = 0, mx = 0, my = 0

    const onMove = (e) => {
      mx = e.clientX; my = e.clientY
      gsap.to(dot, { x: mx, y: my, duration: 0.08 })
    }

    const tick = () => {
      rx += (mx - rx) * 0.14
      ry += (my - ry) * 0.14
      gsap.set(ring, { x: rx, y: ry })
      requestAnimationFrame(tick)
    }
    const id = requestAnimationFrame(tick)

    const grow = () => {
      gsap.to(dot, { width: 6, height: 6, duration: 0.25 })
      gsap.to(ring, { width: 56, height: 56, borderWidth: 3, duration: 0.35, ease: 'expo.out' })
    }
    const shrink = () => {
      gsap.to(dot, { width: 10, height: 10, duration: 0.25 })
      gsap.to(ring, { width: 38, height: 38, borderWidth: 2, duration: 0.35, ease: 'expo.out' })
    }

    window.addEventListener('mousemove', onMove)
    const obs = new MutationObserver(() => {
      document.querySelectorAll('a,button,[data-hover]').forEach(el => {
        el.removeEventListener('mouseenter', grow)
        el.removeEventListener('mouseleave', shrink)
        el.addEventListener('mouseenter', grow)
        el.addEventListener('mouseleave', shrink)
      })
    })
    obs.observe(document.body, { childList: true, subtree: true })

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(id)
      obs.disconnect()
    }
  }, [])

  return (
    <>
      <div id="cursor" />
      <div id="cursor-ring" />
    </>
  )
}
