import { useLayoutEffect, useRef } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router-dom'
import { SiteHeader } from './SiteHeader'
import { SiteFooter } from './SiteFooter'
import { PageWipe } from './PageWipe'
import { ScrollTrigger } from '../motion/MotionProvider'

export function Layout() {
  const location = useLocation()
  const action = useNavigationType()
  const positions = useRef(new Map<string, number>())
  const firstKey = useRef(location.key)
  useLayoutEffect(() => {
    let mounted = true
    const previous = history.scrollRestoration
    history.scrollRestoration = 'manual'
    const saved = positions.current.get(location.key)
    const remember = () => positions.current.set(location.key, window.scrollY)
    const frame = requestAnimationFrame(() => {
      ScrollTrigger.refresh()
      const target = document.getElementById(location.hash.slice(1))
      if (target) {
        target.setAttribute('tabindex', '-1')
        target.scrollIntoView({behavior:'instant'})
        target.focus({preventScroll:true})
      } else if (location.key !== firstKey.current || saved !== undefined) {
        window.scrollTo({top: action === 'POP' ? saved ?? 0 : 0, behavior:'instant'})
        document.getElementById('main')?.focus({preventScroll:true})
      }
      window.addEventListener('scroll', remember, {passive:true})
      remember()
    })
    document.fonts.ready.then(() => { if (mounted) ScrollTrigger.refresh() })
    return () => {
      mounted = false
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', remember)
      history.scrollRestoration = previous
    }
  }, [location, action])
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <SiteHeader />
    <main id="main" tabIndex={-1}><Outlet /></main>
    <SiteFooter /><PageWipe />
  </>
}
