// All GSAP motion for the "sticker pop" page.
// Scroll and load animations only run when the visitor has not asked for reduced motion.
// Dragging the hero stickers works either way.
import { type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Draggable } from 'gsap/Draggable'
import { InertiaPlugin } from 'gsap/InertiaPlugin'
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, Draggable, InertiaPlugin, ScrambleTextPlugin, useGSAP)

const CODE_CHARS = '01<>/{}[]=;:_$#'

export function useMotion(root: RefObject<HTMLDivElement>) {
  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const hero = q('.pop-hero')[0] as HTMLElement
      const stickers = q('.pop-sticker') as HTMLElement[]

      // CSS centres these with `translate: -50% …`. GSAP would turn that into fixed pixels,
      // which drift on resize, so hand the centring to GSAP as percentages instead.
      gsap.set(q('.pop-wordmark'), { translate: 'none', x: 0, xPercent: -50, yPercent: -50 })
      gsap.set(q('.pop-me, .pop-hint'), { translate: 'none', x: 0, xPercent: -50 })

      // ---------- draggable stickers (always on) ----------
      let z = 10
      Draggable.create(stickers, {
        bounds: hero,
        inertia: true,
        dragClickables: true,
        onPress() {
          gsap.set(this.target, { zIndex: ++z })
          gsap.to(this.target, { scale: 1.12, duration: 0.2, overwrite: 'auto' })
        },
        onRelease() {
          gsap.to(this.target, { scale: 1, duration: 0.5, ease: 'back.out(3)', overwrite: 'auto' })
        },
        onDragStart() {
          gsap.to(q('.pop-hint'), { autoAlpha: 0, duration: 0.3 })
        },
      })

      const mm = gsap.matchMedia()


      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // ---------- hero intro: one orchestrated entrance ----------
        const intro = gsap.timeline({ defaults: { ease: 'expo.out' } })
        intro
          .from(q('.pop-wordmark--back .pop-ch'), { yPercent: 120, opacity: 0, duration: 1.1, stagger: 0.07 })
          .from(q('.pop-me'), { yPercent: 30, opacity: 0, duration: 1.3 }, 0.2)
          .from(q('.pop-wordmark--front .pop-ch'), { opacity: 0, duration: 0.6, stagger: 0.07 }, 0.75)
          .from(q('.pop-nav'), { y: -40, opacity: 0, duration: 0.8 }, 0.5)
          .from(stickers, { scale: 0, rotation: -70, duration: 0.9, stagger: 0.1, ease: 'back.out(2.2)' }, 0.85)
          .from(q('.pop-hint'), { opacity: 0, y: 10, duration: 0.6 }, 1.6)

        // ---------- hero parallax on scroll ----------
        const heroScroll = { trigger: hero, start: 'top top', end: 'bottom top', scrub: true }
        gsap.to(q('.pop-wordmark'), { y: () => -window.innerHeight * 0.35, ease: 'none', scrollTrigger: heroScroll })
        gsap.to(q('.pop-me'), { y: () => window.innerHeight * 0.12, ease: 'none', scrollTrigger: heroScroll })
        stickers.forEach((el) => {
          const speed = Number(el.dataset.speed ?? 1)
          gsap.to(el, { yPercent: -110 * speed, ease: 'none', scrollTrigger: heroScroll })
        })

        // ---------- about: the headline lights up word by word ----------
        gsap.fromTo(
          q('.pop-word'),
          { opacity: 0.15 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: 'none',
            scrollTrigger: { trigger: q('.pop-about')[0], start: 'top 70%', end: 'center 45%', scrub: true },
          },
        )
        // ---------- code card: types itself out line by line, caret riding along ----------
        const card = q('.pop-code')[0] as HTMLElement
        const caret = q('.pop-caret')[0] as HTMLElement
        const lines = q('.pop-code-text') as HTMLElement[]
        const typing = gsap.timeline({ scrollTrigger: { trigger: card, start: 'top 80%' } })
        typing.set(caret, { opacity: 1 })
        lines.forEach((line) => {
          const n = Math.max(1, (line.textContent ?? '').length)
          const placeCaret = (progress: number) =>
            gsap.set(caret, {
              left: line.offsetLeft + line.offsetWidth * progress + 2,
              top: line.offsetTop + line.offsetHeight * 0.15,
            })
          typing.fromTo(
            line,
            { clipPath: 'inset(0 100% 0 0)' },
            {
              clipPath: 'inset(0 0% 0 0)',
              duration: n * 0.028,
              ease: `steps(${n})`,
              onStart: () => {
                placeCaret(0)
              },
              onUpdate() {
                placeCaret(this.progress())
              },
            },
          )
        })

        // ---------- cut-out photos: the arch grows, then the person rises out of it ----------
        ;(q('.pop-out') as HTMLElement[]).forEach((box) => {
          const bg = box.querySelector('.pop-out-bg')
          const img = box.querySelector('img')
          const tl = gsap.timeline({ scrollTrigger: { trigger: box, start: 'top 80%' } })
          tl.from(bg, { scaleY: 0, duration: 0.9, ease: 'expo.out' })
          tl.from(img, { yPercent: 35, opacity: 0, duration: 1.1, ease: 'expo.out' }, 0.2)
          // In About, keep rising a little as the section scrolls, so the head breaks out further.
          if (box.classList.contains('pop-out--about')) {
            gsap.fromTo(
              img,
              { y: 40 },
              { y: -30, ease: 'none', scrollTrigger: { trigger: box, start: 'top bottom', end: 'bottom top', scrub: true } },
            )
          }
        })

        // ---------- marquee: loops, speeds up and leans with scroll speed ----------
        const rows = q('.pop-marquee-track') as HTMLElement[]
        const loops = rows.map((track, i) =>
          gsap.fromTo(
            track,
            { xPercent: i === 0 ? 0 : -50 },
            { xPercent: i === 0 ? -50 : 0, duration: i === 0 ? 40 : 32, ease: 'none', repeat: -1 },
          ),
        )
        // The round photo stickers in the band spin, faster when you scroll fast.
        loops.push(gsap.to(q('.pop-marquee-photo'), { rotation: 360, duration: 6, ease: 'none', repeat: -1 }))
        const skew = gsap.quickTo(rows, 'skewX', { duration: 0.4, ease: 'power3' })
        ScrollTrigger.create({
          start: 0,
          end: 'max',
          onUpdate(self) {
            const v = self.getVelocity()
            const boost = 1 + Math.min(Math.abs(v) / 250, 6)
            loops.forEach((t) => {
              t.timeScale(boost)
              gsap.to(t, { timeScale: 1, duration: 0.8, ease: 'power2.out', overwrite: true })
            })
            skew(gsap.utils.clamp(-12, 12, v / -150))
          },
        })

        // ---------- big section titles: letters jump in ----------
        q('h2:not(.pop-sr)').forEach((h) => {
          gsap.from(h.querySelectorAll('.pop-ch'), {
            yPercent: 110,
            rotation: 12,
            opacity: 0,
            duration: 0.9,
            stagger: 0.05,
            ease: 'back.out(1.8)',
            scrollTrigger: { trigger: h, start: 'top 85%' },
          })
        })

        // ---------- project names slide in under their rules ----------
        q('.pop-project').forEach((row) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: 'top 90%' } })
          tl.from(row.querySelector('.pop-rule'), { scaleX: 0, duration: 0.8, ease: 'expo.inOut' })
          tl.from(row.querySelector('.pop-project-name'), { yPercent: 60, opacity: 0, duration: 0.7, ease: 'expo.out' }, 0.2)
          const extra = row.querySelectorAll('.pop-site-what, .pop-site-shot')
          if (extra.length) tl.from(extra, { y: 16, opacity: 0, duration: 0.6, stagger: 0.08, ease: 'expo.out' }, 0.35)
        })

        // ---------- rules draw across, then their content arrives ----------
        q('.pop-area, .pop-stop').forEach((row) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: 'top 85%' } })
          tl.from(row.querySelector('.pop-rule'), { scaleX: 0, duration: 0.9, ease: 'expo.inOut' })
          if (row.classList.contains('pop-area')) {
            tl.from(row.querySelector('h3'), { x: -30, opacity: 0, duration: 0.6, ease: 'expo.out' }, 0.3)
            tl.from(
              row.querySelectorAll('li'),
              {
                scale: 0,
                rotation: () => gsap.utils.random(-25, 25),
                duration: 0.6,
                stagger: 0.06,
                ease: 'back.out(2.4)',
              },
              0.4,
            )
          } else {
            tl.from(row.children[1], { x: -24, opacity: 0, duration: 0.6, ease: 'expo.out' }, 0.25)
            tl.from(row.children[2], { y: 24, opacity: 0, duration: 0.7, ease: 'expo.out' }, 0.35)
          }
        })

        // ---------- contact ----------
        const contact = q('.pop-contact')[0]
        gsap.from(q('.pop-contact-prompt, .pop-mail-part'), {
          y: 60,
          opacity: 0,
          duration: 1,
          stagger: 0.12,
          ease: 'expo.out',
          scrollTrigger: { trigger: contact, start: 'top 70%' },
        })
      })

      // ---------- email letters bounce on hover ----------
      const mail = q('.pop-mail')[0] as HTMLElement
      const mailChars = mail.querySelectorAll('.pop-ch')
      const bounce = () => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
        gsap.fromTo(
          mailChars,
          { y: 0 },
          { y: -18, duration: 0.18, stagger: 0.02, yoyo: true, repeat: 1, ease: 'power2.out', overwrite: 'auto' },
        )
      }
      mail.addEventListener('mouseenter', bounce)

      // ---------- code-style text decode on hover (nav links, project names) ----------
      const scrambles: [HTMLElement, () => void][] = []
      q('[data-scramble]').forEach((el) => {
        const text = el.textContent ?? ''
        const run = () => {
          if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
          // overwrite 'auto' only cancels an earlier scramble. `true` would also kill the row's
          // scroll-in reveal and leave it stuck invisible if hovered before it appeared.
          gsap.to(el, { duration: 0.6, scrambleText: { text, chars: CODE_CHARS, speed: 0.6 }, overwrite: 'auto' })
        }
        const hoverTarget = (el.closest('.pop-project') as HTMLElement) ?? el
        hoverTarget.addEventListener('mouseenter', run)
        scrambles.push([hoverTarget, run])
      })

      // ---------- mouse-only photo interactions ----------
      mm.add('(hover: hover) and (pointer: fine)', () => {
        // Cut-out photos lean towards the pointer in 3D; the arch behind shifts the other way
        // for depth. (Only x/y of the arch are touched here, so the scroll drift on the
        // photo itself is never cancelled.)
        const cleanups: (() => void)[] = []
        const tilts = q('[data-tilt]') as HTMLElement[]
        tilts.forEach((el) => {
          gsap.set(el, { transformPerspective: 900 })
          const rx = gsap.quickTo(el, 'rotationX', { duration: 0.5, ease: 'power3' })
          const ry = gsap.quickTo(el, 'rotationY', { duration: 0.5, ease: 'power3' })
          const bg = el.querySelector('.pop-out-bg')
          const move = (e: PointerEvent) => {
            const r = el.getBoundingClientRect()
            const px = (e.clientX - r.left) / r.width - 0.5
            const py = (e.clientY - r.top) / r.height - 0.5
            ry(px * 18)
            rx(-py * 18)
            gsap.to(bg, { x: px * 22, y: py * 22, duration: 0.6, ease: 'power3', overwrite: 'auto' })
          }
          const leave = () => {
            rx(0)
            ry(0)
            gsap.to(bg, { x: 0, y: 0, duration: 0.8, ease: 'power3' })
          }
          el.addEventListener('pointermove', move)
          el.addEventListener('pointerleave', leave)
          cleanups.push(() => {
            el.removeEventListener('pointermove', move)
            el.removeEventListener('pointerleave', leave)
          })
        })

        // A photo follows the mouse over the project list and leans with its movement.
        const lists = q('.pop-projects') as HTMLElement[]
        const preview = q('.pop-preview')[0] as HTMLElement
        const previewImg = preview.querySelector('img') as HTMLImageElement
        // Sits up and to the right of the pointer so it never covers the line being hovered.
        gsap.set(preview, { xPercent: 15, yPercent: -85, autoAlpha: 0, scale: 0.6 })
        const px = gsap.quickTo(preview, 'x', { duration: 0.45, ease: 'power3' })
        const py = gsap.quickTo(preview, 'y', { duration: 0.45, ease: 'power3' })
        const pr = gsap.quickTo(preview, 'rotation', { duration: 0.6, ease: 'power3' })
        let lastX = 0
        const onMove = (e: PointerEvent) => {
          px(e.clientX)
          py(e.clientY)
          pr(gsap.utils.clamp(-18, 18, (e.clientX - lastX) * 0.8))
          lastX = e.clientX
        }
        const onEnterRow = (e: Event) => {
          const src = (e.currentTarget as HTMLElement).dataset.photo
          if (src && previewImg.getAttribute('src') !== src) previewImg.src = src
          // Site rows show a framed screenshot instead of a cut-out photo.
          preview.classList.toggle('is-shot', (e.currentTarget as HTMLElement).dataset.kind === 'shot')
          gsap.to(preview, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(2)', overwrite: 'auto' })
        }
        const onLeaveList = () => gsap.to(preview, { autoAlpha: 0, scale: 0.6, duration: 0.25, overwrite: 'auto' })
        const rows = q('.pop-project') as HTMLElement[]
        rows.forEach((r) => r.addEventListener('mouseenter', onEnterRow))
        lists.forEach((l) => {
          l.addEventListener('pointermove', onMove)
          l.addEventListener('mouseleave', onLeaveList)
        })
        cleanups.push(() => {
          rows.forEach((r) => r.removeEventListener('mouseenter', onEnterRow))
          lists.forEach((l) => {
            l.removeEventListener('pointermove', onMove)
            l.removeEventListener('mouseleave', onLeaveList)
          })
        })
        return () => cleanups.forEach((c) => c())
      })

      // ---------- cursor dot (mouse only) ----------
      const cursor = q('.pop-cursor')[0] as HTMLElement
      mm.add('(hover: hover) and (pointer: fine)', () => {
        gsap.set(cursor, { xPercent: -50, yPercent: -50, autoAlpha: 0 })
        const toX = gsap.quickTo(cursor, 'x', { duration: 0.35, ease: 'power3' })
        const toY = gsap.quickTo(cursor, 'y', { duration: 0.35, ease: 'power3' })
        const move = (e: PointerEvent) => {
          gsap.to(cursor, { autoAlpha: 1, duration: 0.2, overwrite: 'auto' })
          toX(e.clientX)
          toY(e.clientY)
          const hot = (e.target as Element).closest('a, .pop-sticker, .pop-out, .pop-project')
          cursor.classList.toggle('is-hot', !!hot)
        }
        const leave = () => gsap.to(cursor, { autoAlpha: 0, duration: 0.2 })
        window.addEventListener('pointermove', move)
        document.documentElement.addEventListener('pointerleave', leave)
        return () => {
          window.removeEventListener('pointermove', move)
          document.documentElement.removeEventListener('pointerleave', leave)
        }
      })

      // Layout shifts once the web fonts and photo arrive; re-measure scroll positions then.
      document.fonts?.ready.then(() => ScrollTrigger.refresh())
      window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true })

      return () => {
        mail.removeEventListener('mouseenter', bounce)
        scrambles.forEach(([el, fn]) => el.removeEventListener('mouseenter', fn))
      }
    },
    { scope: root },
  )
}
