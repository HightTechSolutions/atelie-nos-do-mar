// Animations of the one-page site. Everything here only runs when the visitor
// has no `prefers-reduced-motion`; otherwise the page stays as rendered:
// complete, visible and still. Hooks in the markup:
//   data-split      headline revealed line by line (SplitText)
//   data-reveal     fades up when it enters the screen
//   data-rise       cards: rise and settle into their tilt
//   data-thread     the hand-drawn thread, drawn as you scroll (DrawSVG)
//   data-hero-photo, data-pop, data-spin: one-off touches
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin);

const mm = gsap.matchMedia();

mm.add('(prefers-reduced-motion: no-preference)', () => {
  // The inline script in index.astro hid the hero until now (no flash before
  // this module runs). Unhide in the same task, before the tweens read styles.
  document.documentElement.classList.remove('motion-pending');

  // Smooth scroll on the GSAP ticker, so ScrollTrigger and Lenis share one clock.
  // Anchor offset comes from `scroll-margin-top` on the sections (Lenis reads it).
  const lenis = new Lenis({ autoRaf: false, anchors: true });
  lenis.on('scroll', ScrollTrigger.update);
  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  // The pieces lightbox (PieceLightbox.tsx) pauses the smooth scroll while open.
  const onLightbox = (e: Event) =>
    (e as CustomEvent<{ open: boolean }>).detail.open ? lenis.stop() : lenis.start();
  window.addEventListener('lightbox:toggle', onLightbox);

  const ease = 'power3.out';
  // GSAP folds the CSS `rotate`/`translate` into `transform` and sets them to
  // `none` inline, which kills hover tilts and media-query offsets. Clear them
  // when the tween ends so CSS is back in charge (never 'all': keeps --tilt).
  const clearProps = 'transform,rotate,translate,scale,opacity,visibility';
  const inView = (el: Element) => ({ trigger: el, start: 'top 85%', once: true });

  // Headlines: line by line, from behind a mask. The hero one plays on load.
  const splits = gsap.utils.toArray<HTMLElement>('[data-split]').map((el) =>
    SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 110,
          duration: 1,
          stagger: 0.1,
          ease,
          scrollTrigger: el.id === 'hero-h' ? undefined : inView(el),
        }),
    }),
  );

  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.from(el, { y: 24, autoAlpha: 0, duration: 0.8, ease, scrollTrigger: inView(el) });
  });

  gsap.utils.toArray<HTMLElement>('[data-rise]').forEach((el) => {
    gsap.from(el, { y: 70, rotate: 6, autoAlpha: 0, duration: 1, ease, clearProps, scrollTrigger: inView(el) });
  });

  // No fade here: the photo is the LCP element and must stay visible (see index.astro).
  gsap.from('[data-hero-photo]', { y: 80, rotate: 10, duration: 1.3, ease, delay: 0.2, clearProps });
  gsap.from('[data-pop]', { scale: 0, rotate: -40, duration: 0.7, ease: 'back.out(2)', delay: 0.9, clearProps });

  // The thread draws itself while it crosses the screen.
  gsap.utils.toArray<SVGPathElement>('[data-thread]').forEach((path) => {
    gsap.from(path, {
      drawSVG: 0,
      ease: 'none',
      scrollTrigger: { trigger: path, start: 'top 90%', end: 'bottom 40%', scrub: 0.6 },
    });
  });

  gsap.to('[data-spin]', {
    rotate: 360,
    ease: 'none',
    scrollTrigger: { trigger: '#encomendas', start: 'top bottom', end: 'bottom top', scrub: 1 },
  });

  // matchMedia reverts the tweens on its own; Lenis and the splits need help.
  return () => {
    gsap.ticker.remove(tick);
    window.removeEventListener('lightbox:toggle', onLightbox);
    lenis.destroy();
    splits.forEach((s) => s.revert());
  };
});
