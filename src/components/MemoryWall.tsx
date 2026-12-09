import { useRef, useState } from 'react'
import { leaconOneGallery as gallery } from '../data/gallery'
import { Frame } from './Frame'
import { FrameStrip } from './FrameStrip'
import { Lightbox } from './Lightbox'
import { gsap, useMotionEffect } from '../motion/MotionProvider'

export function MemoryWall() {
  const root = useRef<HTMLDivElement>(null)
  const source = useRef<HTMLImageElement>(null)
  const [index, setIndex] = useState<number | null>(null)
  useMotionEffect(() => {
    if (!root.current) return
    root.current.querySelectorAll('figure').forEach((frame, i) => {
      gsap.from(frame, { y: 28 + (i % 3) * 16, rotate: i % 2 ? 4 : -4,
        scrollTrigger: { trigger: frame, start: 'top bottom', end: 'top 60%', scrub: .45 } })
    })
  }, [], root)
  if (gallery.length < 6) return <FrameStrip items={gallery} />
  return <div className="memory-wall" ref={root}>
    {gallery.slice(0, 10).map((frame, i) => <Frame frame={frame} index={i} total={gallery.length}
      key={frame.id} onOpen={(next, img) => { source.current = img; setIndex(next) }} />)}
    <Lightbox items={gallery} index={index} onIndex={setIndex} source={source.current}/>
  </div>
}
