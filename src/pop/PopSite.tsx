import { useLayoutEffect, useRef } from 'react'
import {
  ABOUT,
  CODE,
  CONTACT,
  MARQUEE,
  PATH,
  PHOTOS,
  PROFILE,
  PROJECTS,
  SITES,
  WORK,
  type MarqueeItem,
  type Photo,
  type PhotoKey,
} from '../data/profile'
import { useMotion } from './motion'
import './pop.css'

const BASE = import.meta.env.BASE_URL
const PHOTO = `${BASE}images/odora-cutout.webp`
const PHOTO_SM = `${BASE}images/odora-cutout-sm.webp`
const cutSrc = (k: PhotoKey) => `${BASE}images/gallery/${PHOTOS[k].cut}`
const photo = (k: PhotoKey): Photo => PHOTOS[k]
// The phone-sized copy when there is one (used for the small Work hover preview too).
const smSrc = (k: PhotoKey) => {
  const sm = photo(k).sm
  return sm ? `${BASE}images/gallery/${sm}` : cutSrc(k)
}
// srcset for a cut-out: the 640px copy plus the full size.
const cutSet = (k: PhotoKey) => {
  const p = photo(k)
  return p.sm ? `${smSrc(k)} 640w, ${cutSrc(k)} ${p.w}w` : undefined
}
const headSrc = (k: PhotoKey) => `${BASE}images/gallery/${PHOTOS[k].head}`

// A cut-out photo standing in front of a coloured shape, head breaking out over its top.
// Rough rendered widths, so phones pick the 640px copy (see pop.css for the box sizes).
const OUT_SIZES = {
  about: '(max-width: 760px) 340px, 540px',
  contact: '(max-width: 760px) 280px, 430px',
}

function PopOut({ photo: k, variant }: { photo: PhotoKey; variant: 'about' | 'contact' }) {
  const p = photo(k)
  return (
    <div className={`pop-out pop-out--${variant}`} data-tilt>
      <span className="pop-out-bg" aria-hidden="true" />
      <img
        src={cutSrc(k)}
        srcSet={cutSet(k)}
        sizes={OUT_SIZES[variant]}
        width={p.w}
        height={p.h}
        alt={p.alt}
        loading="lazy"
        decoding="async"
        draggable={false}
      />
    </div>
  )
}

// Splits text into one inline-block span per character so GSAP can animate letters.
function Chars({ text }: { text: string }) {
  return (
    <>
      {Array.from(text).map((c, i) => (
        <span className="pop-ch" key={i}>
          {c}
        </span>
      ))}
    </>
  )
}

function Nav() {
  const links = ['About', 'Work', 'Path', 'Contact']
  return (
    <header className="pop-nav">
      <a className="pop-logo" href="#top">
        {PROFILE.wordmark}
      </a>
      <nav aria-label="Sections">
        <ul>
          {links.map((l) => (
            <li key={l}>
              {/* data-scramble: the label decodes like a terminal on hover (see motion.ts). */}
              <a href={`#${l.toLowerCase()}`} data-scramble>
                {l}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="pop-hero" aria-label={`${PROFILE.name}, ${PROFILE.role.toLowerCase()} in ${PROFILE.city}`}>
      <h1 className="pop-sr">{PROFILE.name}</h1>
      <div className="pop-wordmark pop-wordmark--back" aria-hidden="true">
        <Chars text={PROFILE.wordmark} />
      </div>
      <img
        className="pop-me"
        src={PHOTO}
        srcSet={`${PHOTO_SM} 640w, ${PHOTO} 933w`}
        // The photo is 92% of the hero's height (74% on phones) at a 933:1600 ratio.
        sizes="(max-width: 760px) 44vh, 54vh"
        alt={PROFILE.photoAlt}
        width={933}
        height={1600}
        {...{ fetchpriority: 'high' }}
      />
      <div className="pop-wordmark pop-wordmark--front" aria-hidden="true">
        <Chars text={PROFILE.wordmark} />
      </div>

      <div className="pop-sticker pop-ring" data-speed="0.9" aria-hidden="true">
        <svg viewBox="0 0 200 200">
          <defs>
            <path id="pop-ring-path" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
          </defs>
          <text>
            <textPath href="#pop-ring-path">{PROFILE.ring}</textPath>
          </text>
        </svg>
        <span className="pop-ring-dot" />
      </div>
      <div className="pop-sticker pop-star" data-speed="1.6">
        based in
        <br />
        {PROFILE.city}
      </div>
      <div className="pop-sticker pop-pill" data-speed="0.6">
        {PROFILE.stack}
      </div>
      <a className="pop-sticker pop-burst" href="#contact" data-speed="1.2">
        hire
        <br />
        me
      </a>
      <p className="pop-hint" aria-hidden="true">
        psst, the stickers move
      </p>
    </section>
  )
}

function CodeCard() {
  return (
    <figure className="pop-code" aria-label={`Code: ${CODE.file}`}>
      <figcaption className="pop-code-tab">{CODE.file}</figcaption>
      <pre>
        <code>
          {CODE.lines.map((line, i) => (
            <span className="pop-code-line" key={i}>
              <span className="pop-code-no" aria-hidden="true">
                {i + 1}
              </span>
              <span className="pop-code-text">
                {line.map(([t, s], j) => (
                  <span className={`tok-${t}`} key={j}>
                    {s}
                  </span>
                ))}
              </span>
            </span>
          ))}
        </code>
      </pre>
      <span className="pop-caret" aria-hidden="true" />
    </figure>
  )
}

function About() {
  return (
    <section className="pop-about" id="about">
      <h2 className="pop-sr">About</h2>
      <p className="pop-about-head" aria-label={ABOUT.headline}>
        {ABOUT.headline.split(' ').map((w, i) => (
          <span className="pop-word" aria-hidden="true" key={i}>
            {w}{' '}
          </span>
        ))}
      </p>
      <div className="pop-about-grid">
        <div className="pop-about-copy">
          <p className="pop-about-body">{ABOUT.body}</p>
          <CodeCard />
        </div>
        <PopOut photo="arms" variant="about" />
      </div>
    </section>
  )
}

function MarqueeRow({ items, kind }: { items: MarqueeItem[]; kind: 'a' | 'b' }) {
  const run = (copy: number) => (
    <span className="pop-marquee-run" key={copy}>
      {items.map((it, i) =>
        typeof it === 'string' ? (
          <span className="pop-marquee-item" key={i}>
            {it}
            <span className="pop-marquee-star">✦</span>
          </span>
        ) : (
          <img
            className="pop-marquee-photo"
            key={i}
            src={headSrc(it.photo)}
            width={200}
            height={200}
            alt=""
            loading="lazy"
            decoding="async"
          />
        ),
      )}
    </span>
  )
  return (
    <div className={`pop-marquee-row pop-marquee-row--${kind}`}>
      {/* Two identical runs so the loop is seamless. */}
      <div className="pop-marquee-track">{[0, 1].map(run)}</div>
    </div>
  )
}

function Marquee() {
  return (
    <div className="pop-marquee" aria-hidden="true">
      <MarqueeRow items={MARQUEE.projects} kind="a" />
      <MarqueeRow items={MARQUEE.code} kind="b" />
    </div>
  )
}

// Section titles read like a JSX tag: <work />
function Heading({ text }: { text: string }) {
  return (
    <h2 aria-label={text}>
      <span aria-hidden="true">
        <span className="pop-tag">
          <Chars text="<" />
        </span>
        <Chars text={text} />
        <span className="pop-tag">
          <Chars text=" />" />
        </span>
      </span>
    </h2>
  )
}

function Work() {
  return (
    <section className="pop-work" id="work">
      <Heading text="work" />
      <ul className="pop-projects" aria-label="Kinds of systems I've built">
        {PROJECTS.map((p) => {
          const inner = (
            <>
              <span className="pop-rule" aria-hidden="true" />
              <span className="pop-project-name" data-scramble>
                {p.name}
              </span>
            </>
          )
          return (
            <li className="pop-project" key={p.name} data-photo={smSrc(p.photo)}>
              {p.href ? (
                <a href={p.href} target="_blank" rel="noopener noreferrer">
                  {inner}
                </a>
              ) : (
                inner
              )}
            </li>
          )
        })}
      </ul>
      <h3 className="pop-sites-title">Websites I've built</h3>
      <ul className="pop-projects pop-sites" aria-label="Websites I've built">
        {SITES.map((s) => {
          const shot = `${BASE}images/sites/${s.shot}`
          return (
            <li className="pop-project pop-project--site" key={s.href} data-photo={shot} data-kind="shot">
              <a href={s.href} target="_blank" rel="noopener noreferrer">
                <span className="pop-rule" aria-hidden="true" />
                <span className="pop-project-name" data-scramble>
                  {s.name}
                </span>
                <span className="pop-site-what">
                  {s.what} <span aria-hidden="true">↗</span>
                </span>
                <img
                  className="pop-site-shot"
                  src={shot}
                  width={880}
                  height={550}
                  alt={`Home page of ${s.name}`}
                  loading="lazy"
                  decoding="async"
                />
              </a>
            </li>
          )
        })}
      </ul>
      {WORK.map((area) => (
        <div className="pop-area" key={area.title}>
          <span className="pop-rule" aria-hidden="true" />
          <h3>{area.title}</h3>
          <ul>
            {area.items.map((it) => (
              <li key={it.name}>
                {it.href ? (
                  <a href={it.href} target="_blank" rel="noopener noreferrer">
                    {it.name}
                  </a>
                ) : (
                  it.name
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
      {/* Follows the mouse over the project list (mouse only). */}
      <div className="pop-preview" aria-hidden="true">
        <img alt="" />
      </div>
    </section>
  )
}

function Path() {
  return (
    <section className="pop-path" id="path">
      <Heading text="path" />
      <ol>
        {PATH.map((s) => (
          <li className="pop-stop" key={s.title}>
            <span className="pop-rule" aria-hidden="true" />
            <span className="pop-when">{s.when}</span>
            <div>
              <h3>{s.title}</h3>
              {s.detail && <p>{s.detail}</p>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Contact() {
  const [user, domain] = PROFILE.email.split('@')
  return (
    <section className="pop-contact" id="contact">
      <h2 className="pop-sr">Contact</h2>
      <p className="pop-contact-prompt">{CONTACT.prompt}</p>
      <a className="pop-mail" href={`mailto:${PROFILE.email}`} aria-label={`Email ${PROFILE.email}`}>
        <span className="pop-mail-part" aria-hidden="true">
          <Chars text={user} />
        </span>
        <span className="pop-mail-part" aria-hidden="true">
          <Chars text={`@${domain}`} />
        </span>
      </a>
      <PopOut photo="laugh" variant="contact" />
      <footer className="pop-foot">
        <nav aria-label="Profiles">
          {PROFILE.links.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">
              {l.label}
            </a>
          ))}
        </nav>
        <span suppressHydrationWarning>
          © {new Date().getFullYear()} {PROFILE.name}
        </span>
      </footer>
    </section>
  )
}

export default function PopSite() {
  const root = useRef<HTMLDivElement>(null)
  useMotion(root)
  // index.html hides the pre-rendered page until the animations have set their starting
  // states, so it doesn't flash fully drawn and then jump. Runs right after useMotion's setup.
  useLayoutEffect(() => {
    document.documentElement.classList.remove('js-loading')
  }, [])
  return (
    <div ref={root}>
      <Nav />
      <main id="top">
        <Hero />
        <About />
        <Marquee />
        <Work />
        <Path />
        <Contact />
      </main>
      <div className="pop-cursor" aria-hidden="true" />
    </div>
  )
}
