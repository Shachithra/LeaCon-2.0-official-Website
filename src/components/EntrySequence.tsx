import { motion } from '../motion/config'
import { useEffect, useRef } from 'react'
import { useMotionEnabled } from '../motion/MotionProvider'
import { hasEntered, markEntered, markEntrySeen, shouldRunEntry } from '../motion/entry'

export function EntrySequence() {
  const enabled = useMotionEnabled()
  const dialog = useRef<HTMLDialogElement>(null)
  const eligible = useRef(!hasEntered() && !location.hash && shouldRunEntry())
  function finish() {
    eligible.current = false
    dialog.current?.close()
    markEntered()
    document.getElementById('main')?.focus({ preventScroll: true })
  }
  useEffect(() => {
    const node = dialog.current
    if (!enabled || !eligible.current || !node) { eligible.current = false; markEntered(); return }
    markEntrySeen()
    node.showModal()
    const previous = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    const unlock = () => { document.documentElement.style.overflow = previous }
    node.addEventListener('close', unlock)
    const timer = window.setTimeout(finish, motion.introMs)
    return () => {
      clearTimeout(timer)
      node.removeEventListener('close', unlock)
      node.close()
      unlock()
    }
  }, [enabled])
  return <dialog className="arrival" ref={dialog} aria-label="LeaCon II introduction" onCancel={e => { e.preventDefault(); finish() }}
    onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); finish() } }}>
    <button autoFocus onClick={finish}>Skip intro</button>
    <div className="arrival-frame"><img src="/images/brand/leacon-ii-white.webp" width="1440" height="231" alt="LeaCon II"/><span>Edition 02</span></div>
  </dialog>
}
