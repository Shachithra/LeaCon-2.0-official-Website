import { useLayoutEffect, useRef, useState } from 'react'
import { Flip, gsap, useMotionEnabled } from '../motion/MotionProvider'
import type { GalleryFrame } from '../data/gallery'

type Props = {
  items: GalleryFrame[]
  index: number | null
  onIndex: (index: number | null) => void
  source: HTMLImageElement | null
}
export function Lightbox({ items, index, onIndex, source }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const image = useRef<HTMLImageElement>(null)
  const tween = useRef<gsap.core.Tween | null>(null)
  const pointer = useRef<number | null>(null)
  const [failed, setFailed] = useState<string | null>(null)
  const enabled = useMotionEnabled()
  const item = index === null ? null : items[index]
  const open = !!item
  useLayoutEffect(() => {
    const node = dialog.current
    if (!node || !open) return
    const overflow = document.documentElement.style.overflow
    node.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      tween.current?.kill()
      node.close()
      document.documentElement.style.overflow = overflow
      source?.closest('button')?.focus({preventScroll:true})
    }
  }, [open, source])
  useLayoutEffect(() => {
    if (!enabled || !open || !source || !image.current) return
    const target = image.current
    const from = Flip.fit(target, source, {scale:true, getVars:true})
    if (!from) return
    const context = gsap.context(() => {
      tween.current = gsap.from(target, {...from, duration:.4, ease:'power3.out', clearProps:'transform'})
    })
    return () => context.revert()
  }, [open, enabled, source])
  function close() {
    tween.current?.kill()
    const box = source?.getBoundingClientRect()
    if (enabled && source?.isConnected && box && box.bottom > 0 && box.top < innerHeight && image.current) {
      tween.current = Flip.fit(image.current, source, {scale:true, duration:.35, onComplete:()=>onIndex(null)}) as gsap.core.Tween
    } else onIndex(null)
  }
  function step(delta: number) {
    if (index !== null) { tween.current?.kill(); onIndex((index + delta + items.length) % items.length) }
  }
  return <dialog ref={dialog} className="lightbox" aria-label="LeaCon photograph"
    onCancel={e=>{e.preventDefault();close()}}
    onKeyDown={e=>{if(e.key === 'ArrowLeft' || e.key === 'ArrowRight'){e.preventDefault();step(e.key === 'ArrowLeft' ? -1 : 1)}}}
    onPointerDown={e=>{pointer.current=e.clientX}}
    onPointerUp={e=>{const dx=e.clientX-(pointer.current ?? e.clientX);pointer.current=null;if(Math.abs(dx)>60)step(dx>0?-1:1)}}>
    {item && <figure className="lightbox__figure">
      {failed === item.src ? <p role="status">This photograph could not be loaded.</p> :
        <img key={item.src} ref={image} className="lightbox__img" src={item.src} alt={item.alt} width={item.width} height={item.height} onError={()=>setFailed(item.src)} />}
      <figcaption className="lightbox__meta"><span>Frame {String((index ?? 0)+1).padStart(2,'0')} / {String(items.length).padStart(2,'0')}</span>{item.caption}</figcaption>
    </figure>}
    <div className="lightbox__controls">
      <button className="lightbox__btn" onClick={()=>step(-1)}>Previous</button>
      <button className="lightbox__btn" autoFocus onClick={close}>Close</button>
      <button className="lightbox__btn" onClick={()=>step(1)}>Next</button>
    </div>
  </dialog>
}
