import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'
import { EntrySequence } from '../components/EntrySequence'
import { MaskedHeading } from '../components/MaskedHeading'
import { AccentBlock } from '../components/AccentBlock'
import { MemoryWall } from '../components/MemoryWall'
import { team } from '../data/team'
import { HandNote } from '../components/HandNote'
import { ClockText } from '../components/Details'
import { PartnerList } from '../components/Content'
import { gsap, useMotionEffect } from '../motion/MotionProvider'
import { hasEntered, onEnter } from '../motion/entry'
import { assets, site, siteConfig } from '../config/site'
import { leaconOneGallery } from '../data/gallery'
import { partners } from '../data/partners'
import { notes } from '../data/notes'
import { EditionPrint } from '../components/EditionPrint'
import { KineticPurpose, ExperienceReel } from '../components/ProgrammeScenes'
import { strings } from '../data/strings'

/**
 * Home — the opening scene.
 *
 * Seven sections in the blueprint's order: entry sequence, hero, the idea,
 * what happens at LeaCon (the varied editorial spread), the LeaCon 1.0
 * memory, the people, partners, and the closing statement. Sections that need
 * a photograph hide themselves until the photograph exists — no plates, no
 * filler, no stock.
 */

const heroLines = ['Leadership, ', 'in real ', <em>life.</em>]

export function HomePage() {
  usePageMeta(
    `${site.fullName} — ${site.tagline}`,
    `${site.fullName}: leadership sessions, outbound training, global exchange exploration and delegate recognition for the delegates who take part.`,
  )

  const hasArchive = leaconOneGallery.length > 0

  /* The hero plays when the entry sequence hands over (M2). */
  const [entered, setEntered] = useState(hasEntered())
  useEffect(() => {
    if (hasEntered()) setEntered(true)
    return onEnter(() => setEntered(true))
  }, [])

  const heroRef = useRef<HTMLDivElement | null>(null)
  const closingRef = useRef<HTMLDivElement | null>(null)

  /* M2 — supporting copy, edition label and clock arrive with the headline. */
  useMotionEffect(
    () => {
      if (!entered) return
      const root = heroRef.current
      if (!root) return
      const timeline = gsap.timeline()
      timeline.from('.print-sheet', { y: 26, rotate: 0, duration: .85, ease: 'power3.out' }, 0)
      timeline.from(root.querySelectorAll('.hero__support > *'), {
        autoAlpha: 0,
        y: 12,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power3.out',
      }, .25)
      timeline.from(
        root.querySelectorAll('.hero__edition, .hero__meta > *'),
        { autoAlpha: 0, duration: 0.4, ease: 'none' },
        0.3,
      )
      const media = gsap.matchMedia()
      media.add('(min-width: 1024px)', () => {
        gsap.to(root.querySelector('.edition-print'), { y: 35, ease: 'none',
          scrollTrigger: {trigger: root, start: 'top top', end: '65% top', scrub: .4} })
      })
      return () => media.revert()
    },
    [entered],
    heroRef,
  )

  /* M6 — the closing forest block's top edge rises into view, scrubbed. */
  useMotionEffect(
    () => {
      const closing = closingRef.current
      if (!closing) return
      gsap.fromTo(
        closing,
        { clipPath: 'inset(14% 0 0 0)' },
        {
          clipPath: 'inset(0% 0 0 0)',
          ease: 'none',
          scrollTrigger: { trigger: closing, start: 'top bottom', end: 'top 60%', scrub: true },
        },
      )
    },
    [],
    closingRef,
  )

  return (
    <>
      {/* ---------------- 1. Hero ---------------- */}
      <section className="hero" data-surface="base" ref={heroRef}>
        <EntrySequence />

        <div className="wrap">
          <div className="hero__inner">
            <div className="hero__copy">
              <p className="hero__edition folio"><span className="edition-chip">{site.editionTag}</span><span>AIESEC in Saegis</span></p>
              <MaskedHeading as="h1" id="home-title" className="display hero__title" when={entered ? 'now' : 'hold'} lines={heroLines} />
              <div className="hero__support">
                <p className="lede">{site.tagline} Leadership sessions, outbound training and global exchange exploration with LeaCon 2.0.</p>
                <div className="hero__actions">
                  <Link className="btn" to="/register">{siteConfig.registrationUrl ? 'Register now' : 'Registration details'} <span className="btn__arrow" aria-hidden="true">&#8599;</span></Link>
                  <Link className="link link--static" to="/event">Explore the event</Link>
                </div>
              </div>
            </div>
            <EditionPrint />
          </div>
          <div className="hero__meta folio"><span className="roll-id">LC / II</span><span className="meta-rule"/><ClockText /><a href="#idea-title">Scroll to explore &darr;</a></div>
        </div>
      </section>

      {/* ---------------- 2. The first statement ---------------- */}
      <section className="section idea" data-surface="base" aria-labelledby="idea-title">
        <div className="wrap grid idea__grid">
          <div className="idea__main">
            <p className="label">The idea</p>
            <MaskedHeading
              as="h2"
              id="idea-title"
              className="display display--statement idea__statement"
              lines={[
                'Leadership is shaped by the people we meet,',
                'the choices we make, and the experiences we share.',
              ]}
            />
          </div>
          <div className="idea__side">
            <p>
              LeaCon 2.0 is built for delegates who would rather do the work than hear about it.
              Four parts carry the event, and each one asks something different of the people in
              the room.
            </p>
          </div>
        </div>
      </section>

      <KineticPurpose />
      <ExperienceReel />

      {/* ---------------- 4. LeaCon 1.0 — the memory ----------------
          Hidden while there is no genuine photograph in the data file. */}
      {hasArchive ? (
        <section className="section memory" data-surface="feature" aria-labelledby="memory-title">
          <div className="wrap">
            <div className="memory__head">
              <div>
                <p className="label">LeaCon 1.0</p>
                <MaskedHeading
                  as="h2"
                  id="memory-title"
                  className="display display--section"
                  lines={['Where the first chapter started.']}
                />
              </div>
              <p className="memory__intro">
                A roll of real moments from the first edition, kept in the order they happened.
                Move through it at your own pace.
              </p>
            </div>

            <div className="memory__strip">
              <HandNote note={notes.archive} mark="arrow" point="right" />
              <MemoryWall />
            </div>

            <p className="memory__foot">
              <Link className="link" to="/event#archive">
                See the full archive
              </Link>
            </p>
          </div>
        </section>
      ) : null}

      {/* ---------------- 5. The people behind it ---------------- */}
      <section id="people" tabIndex={-1} className="section people" data-surface="base" aria-labelledby="people-title">
        <div className="wrap grid people__grid">
          {assets.collective.src && <img className="people-photo" src={assets.collective.src} alt={assets.collective.alt} loading="lazy" />}
          <div className="people__text">
            <p className="label">The team</p>
            <MaskedHeading
              as="h2"
              id="people-title"
              className="display display--section"
              lines={['The people behind it.']}
            />
            <p className="people__body">
              LeaCon 2.0 is put together by a team that runs the sessions, the outbound tasks and
              the room itself.
            </p>
            {!team.length && <p className="pending">{strings.teamPending}</p>}
            <Link className="link" to="/team">
              Meet the team
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------- 6. Partners — hidden until confirmed ---------------- */}
      {partners.length > 0 ? (
        <section className="section section--tight partners-section" data-surface="base">
          <div className="wrap">
            <p className="label">Supported by</p>
            <PartnerList />
          </div>
        </section>
      ) : null}

      {/* ---------------- 7. The closing scene ---------------- */}
      <section className="section closing" data-surface="feature" ref={closingRef}>
        <div className="wrap">
          <MaskedHeading
            as="h2"
            className="display display--page closing__title"
            when="view"
            lines={[
              <>
                Join us <AccentBlock side="right" /> at
              </>,
              <>{site.fullName}.</>,
            ]}
          />
          <div className="closing__action">
            <p>
              Registration runs through one official link. The event details behind it are
              published on the Event page as they are confirmed.
            </p>
            <Link className="btn btn--paper" to="/register">
              Register now
              <span className="btn__arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
