import { motion } from '../motion/config'
import { useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Link } from 'react-router-dom'
import { programme } from '../data/programme'
import { purpose } from '../data/purpose'
import { gsap, ScrollTrigger, useMotionEnabled } from '../motion/MotionProvider'



export function KineticPurpose() {
  const stage = useRef<HTMLElement>(null)
  const enabled = useMotionEnabled()
  useLayoutEffect(() => {
    if (!enabled || !stage.current) return
    const media = gsap.matchMedia()
    media.add(motion.desktopScene, () => {
      const node = stage.current!
      node.classList.add('is-pinned')
      const acts = Array.from(node.querySelectorAll('.act'))
      const timeline = gsap.timeline({ scrollTrigger: { trigger: node, start: 'top 64px', end: () => '+=' + innerHeight * motion.purposeScreens, pin: true, scrub: motion.scrub, invalidateOnRefresh: true } })
      acts.slice(1).forEach((act, i) => {
        timeline.to(acts[i], { opacity: 0, xPercent: -6, duration: .25 }, i + .7)
        timeline.fromTo(act, { opacity: 0, yPercent: 18 }, { opacity: 1, yPercent: 0, duration: .3 }, i + .95)
      })
      timeline.to({}, { duration: .65 })
      return () => node.classList.remove('is-pinned')
    })
    return () => media.revert()
  }, [enabled])
  return <div><section ref={stage} className="acts" data-surface="feature" aria-label="The purpose">
    <div className="wrap">
      <div className="scene-bar"><h2>The purpose</h2><a href="#programme">Skip to programme ↓</a></div>
      <div className="acts-stage">{purpose.map((act, i) => <article className="act" key={act.word}>
        <div className="act-geometry" aria-hidden="true">{Array.from({length: 6}, (_, n) => <i key={n} style={{inset: n*7+'%', rotate: (n*(i+1)*3)+'deg'}}/>)}</div>
        <div className="act-copy"><span className="folio">Act 0{i+1} / 03</span><h3>{act.word}</h3><p>{act.line}</p></div>
      </article>)}</div>
    </div>
  </section></div>
}

export function ExperienceReel() {
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const pin = useRef<ScrollTrigger | null>(null)
  const [active, setActive] = useState(0)
  const [announcement, announce] = useState('')
  const enabled = useMotionEnabled()
  useLayoutEffect(() => {
    if (!enabled) return
    const media = gsap.matchMedia()
    media.add(motion.desktopScene, () => {
      const node = section.current!
      const row = track.current!
      node.classList.add('is-pinned')
      const last = row.lastElementChild as HTMLElement
      const distance = () => last.offsetLeft - (row.firstElementChild as HTMLElement).offsetLeft
      const trigger = ScrollTrigger.create({
        trigger: node, pin: true, start: 'top 64px', end: () => '+=' + innerHeight * motion.reelScreens,
        onUpdate: self => {
          const position = self.progress * (programme.length - 1)
          const fraction = gsap.utils.clamp(0, 1, (position % 1 - .23) / .54)
          row.scrollLeft = distance() * (Math.floor(position) + fraction) / (programme.length - 1)
          setActive(Math.round(position))
        }
      })
      pin.current = trigger
      return () => { trigger.kill(); pin.current = null; node.classList.remove('is-pinned') }
    })
    return () => media.revert()
  }, [enabled])
  function go(index: number) {
    const next = Math.max(0, Math.min(index, programme.length - 1))
    const trigger = pin.current
    if (trigger) window.scrollTo({top: trigger.start + (trigger.end-trigger.start)*next/(programme.length-1), behavior:'instant'})
    else {
      const row = track.current!
      const slide = row.children[next] as HTMLElement
      row.scrollTo({ left: slide.offsetLeft - (row.children[0] as HTMLElement).offsetLeft, behavior: enabled ? 'smooth' : 'instant' })
    }
    announce(programme[next].index + ' ' + programme[next].title)
  }
  function keys(event: KeyboardEvent) {
    const positions: Record<string, number> = {ArrowRight:active+1, ArrowLeft:active-1, Home:0, End:programme.length-1}
    if (event.key in positions) { event.preventDefault(); go(positions[event.key]) }
  }
  return <div><section className="reel" id="programme" ref={section} tabIndex={-1} data-surface="base">
    <div className="wrap">
      <div className="scene-bar"><h2>Experience reel</h2><Link to="/event">All programme details ↗</Link></div>
      <div ref={track} className="reel-track" tabIndex={0} role="region" aria-label="Programme chapters" onKeyDown={keys} onScroll={() => {
        if (pin.current) return
        const row = track.current!
        const step = (row.children[1] as HTMLElement).offsetLeft - (row.children[0] as HTMLElement).offsetLeft
        if (step > 0) setActive(Math.max(0, Math.min(programme.length - 1, Math.round(row.scrollLeft / step))))
      }}>
        {programme.map((item,i) => <article className={'reel-slide'+(active === i ? ' selected':'')} key={item.id}>
          <span className="folio">Programme / {item.index}</span>
          {item.image.src && <img src={item.image.src} alt={item.image.alt} loading="lazy"/>}
          <h3>{item.title}</h3><p>{item.body[0]}</p>
        </article>)}
      </div>
      <div className="reel-controls" onKeyDown={keys}>
        <Link className="link" to={'/event#'+programme[active].id}>Explore this chapter ↗</Link>
        <div><button aria-label="Previous chapter" disabled={!active} onClick={()=>go(active-1)}>←</button>
        <span className="folio">{programme[active].index} / 04</span>
        <button aria-label="Next chapter" disabled={active===programme.length-1} onClick={()=>go(active+1)}>→</button></div>
      </div>
      <div className="reel-index" aria-label="Choose a programme chapter" onKeyDown={keys}>
        {programme.map((item,i) => <button key={item.id} aria-label={item.title} aria-current={i === active ? 'step' : undefined} onClick={() => go(i)}>{item.index}</button>)}
        <a href="#people">Skip reel &darr;</a>
      </div>
      <span className="sr-only" aria-live="polite">{announcement}</span>
    </div>
  </section></div>
}
