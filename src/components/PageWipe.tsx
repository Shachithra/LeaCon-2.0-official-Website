import { motion } from '../motion/config'
import { useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { gsap, useMotionEnabled } from '../motion/MotionProvider'

/** A new internal intent replaces any pending destination before the shutter closes. */
export function PageWipe() {
  const panel = useRef<HTMLDivElement>(null)
  const enabled = useMotionEnabled()
  const navigate = useNavigate()
  const location = useLocation()
  const currentNavigate = useRef(navigate)
  currentNavigate.current = navigate
  const cancel = useRef<() => void>(() => {})
  const expected = useRef('')
  useEffect(() => {
    if (expected.current !== location.pathname + location.search + location.hash) cancel.current()
  }, [location])
  useEffect(() => {
    if (!enabled || !panel.current) return
    const node = panel.current
    const edges = node.children
    let timeline: gsap.core.Timeline | undefined
    let timer = 0
    function reset() {
      timeline?.kill()
      timeline = undefined
      clearTimeout(timer)
      gsap.set(node, { autoAlpha: 0 })
      expected.current = ''
    }
    cancel.current = reset
    function click(event: MouseEvent) {
      if (event.defaultPrevented || event.button || event.altKey || event.shiftKey || event.metaKey || event.ctrlKey) return
      const link = (event.target as Element)?.closest<HTMLAnchorElement>('a[href]')
      if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self') || link.closest('dialog')) return
      const url = new URL(link.href)
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return
      const destination = url.pathname + url.search + url.hash
      event.preventDefault()
      if (expected.current === destination) return
      reset()
      expected.current = destination
      gsap.set(node, { autoAlpha: 1 })
      timeline = gsap.timeline({ onComplete: reset })
      timeline.fromTo(edges, {scaleY:0}, {scaleY:1, duration:motion.shutterClose, ease:'power3.inOut'})
        .call(()=>currentNavigate.current(destination))
        .to(edges, {scaleY:0, duration:motion.shutterOpen, ease:'power3.inOut'}, '+=0.06')
      timer = window.setTimeout(reset, motion.shutterTimeoutMs)
    }
    document.addEventListener('click', click, true)
    window.addEventListener('popstate', reset)
    return () => {
      document.removeEventListener('click', click, true)
      window.removeEventListener('popstate', reset)
      reset()
      cancel.current = () => {}
    }
  }, [enabled])
  return <div ref={panel} className="page-wipe" aria-hidden="true"><i/><i/></div>
}
