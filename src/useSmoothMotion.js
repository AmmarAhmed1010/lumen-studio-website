import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import 'lenis/dist/lenis.css'

gsap.registerPlugin(ScrollTrigger)

export function useSmoothMotion() {
  useEffect(() => {
    const lenis = new Lenis({
      anchors: { offset: -72 },
      duration: 1.55,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      smoothWheel: true,
      wheelMultiplier: 0.85,
      respectReducedMotion: true,
    })

    const updateScroll = () => ScrollTrigger.update()
    const tick = (time) => lenis.raf(time * 1000)
    lenis.on('scroll', updateScroll)
    gsap.ticker.add(tick)

    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('.feature-photo img, .design-image img').forEach((image) => {
        gsap.fromTo(image,
          { yPercent: -3, scale: 1.08 },
          {
            yPercent: 3,
            scale: 1.08,
            ease: 'none',
            scrollTrigger: {
              trigger: image.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        )
      })

      gsap.fromTo('.footer-big',
        { opacity: 0.6, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.footer', start: 'top 85%', once: true },
        }
      )
    })

    ScrollTrigger.refresh()
    return () => {
      media.revert()
      gsap.ticker.remove(tick)
      lenis.off('scroll', updateScroll)
      lenis.destroy()
    }
  }, [])
}
