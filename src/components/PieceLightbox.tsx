// Lightbox of the pieces gallery (issue #4). React island (`client:visible`)
// that wraps the static grid rendered by Astro (`children`): a click on any
// `[data-open-piece="<slug>"]` button inside it opens that piece.
//
// Built on the native <dialog> + showModal(): the browser gives us the focus
// trap, Esc to close, the backdrop and focus handling. We add arrow keys, swipe,
// thumbnails and a small GSAP entrance that is skipped with reduced motion.
// (Vue/Angular eye: `pieces` is a prop, `slug`/`index` are local state, and
// useGSAP is like an onMounted/onUpdated hook that cleans its tweens up for you.)
import { useEffect, useRef, useState, type MouseEvent, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { READY_LABEL, SPECIAL_LABEL, SPECIAL_STAR } from '../lib/special';
import type { LightboxPiece, Slide } from '../lib/gallery';
import { sharePiece, toast } from '../lib/share';
import './PieceLightbox.css';

gsap.registerPlugin(useGSAP);

interface SizeGuide {
  title: string;
  items: readonly { label: string; text: string }[];
  cta: string;
  dmUrl: string;
}

interface Props {
  pieces: LightboxPiece[];
  /** "How to choose the size" tips, shown only when she opens "Como escolher o tamanho". */
  sizeGuide?: SizeGuide;
  children?: ReactNode;
}

const motionOk = '(prefers-reduced-motion: no-preference)';

function slideLabel(slides: Slide[], i: number) {
  const photos = slides.filter((s) => s.kind === 'photo').length;
  return slides[i].kind === 'video' ? 'Vídeo' : `Foto ${i + 1} de ${photos}`;
}

/** Tells the page (Lenis smooth scroll in home.ts) to pause while it is open. */
function announce(open: boolean) {
  document.documentElement.classList.toggle('lightbox-open', open);
  window.dispatchEvent(new CustomEvent('lightbox:toggle', { detail: { open } }));
}

export default function PieceLightbox({ pieces, sizeGuide, children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const direction = useRef(0);
  const swipeX = useRef<number | null>(null);
  const pressedBackdrop = useRef(false);
  const [slug, setSlug] = useState<string | null>(null);
  const [index, setIndex] = useState(0);
  const [reduced, setReduced] = useState(false);

  const piece = pieces.find((p) => p.slug === slug) ?? null;
  const count = piece?.slides.length ?? 0;
  const slide = piece?.slides[index];

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // The dialog opens after React has rendered the piece into it.
  useEffect(() => {
    const el = dialog.current;
    if (slug && el && !el.open) {
      el.showModal();
      announce(true);
    }
  }, [slug]);

  // Leaving the page with it open (or a hot reload) must not keep the page locked.
  useEffect(() => () => announce(false), []);

  // While open, the address is the piece's own page (pushed in onGridClick):
  // the phone's back button closes it, and Web Analytics counts which bags
  // people open. Going back to the grid's address closes the dialog.
  useEffect(() => {
    const onPop = () => {
      if (dialog.current?.open && !history.state?.lightbox) dialog.current.close();
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  function go(to: number) {
    if (!count || to === index) return;
    direction.current = Math.sign(to - index) || 1;
    setIndex((to + count) % count);
  }

  function step(delta: number) {
    if (count < 2) return;
    direction.current = delta;
    setIndex((i) => (i + delta + count) % count);
  }

  // One listener for the whole grid (event delegation).
  function onGridClick(e: MouseEvent) {
    const button = (e.target as HTMLElement).closest<HTMLElement>('[data-open-piece]');
    const target = button?.dataset.openPiece;
    const chosen = pieces.find((p) => p.slug === target);
    if (!button || !chosen) return;
    if (!history.state?.lightbox) history.pushState({ lightbox: true }, '', chosen.url);
    opener.current = button;
    direction.current = 0;
    setIndex(0);
    setSlug(chosen.slug);
  }

  // Fired by the browser for every way of closing: Esc, the button, the backdrop.
  function onClose() {
    if (history.state?.lightbox) history.back(); // closed by Esc, button or backdrop: drop the piece's address
    setSlug(null);
    announce(false);
    opener.current?.focus();
  }

  function onKeyDown(e: KeyboardEvent) {
    if ((e.target as HTMLElement).tagName === 'VIDEO') return; // arrows seek the video there
    if (e.key === 'ArrowRight') step(1);
    else if (e.key === 'ArrowLeft') step(-1);
    else return;
    e.preventDefault();
  }

  // A click on the dialog itself (not on the panel) is a click on the backdrop.
  // It must also start there: dragging to select the text and letting go
  // outside the panel fires a click on the dialog too, and must not close it.
  function onDialogPointerDown(e: PointerEvent) {
    pressedBackdrop.current = e.target === dialog.current;
  }
  function onDialogClick(e: MouseEvent) {
    if (e.target === dialog.current && pressedBackdrop.current) dialog.current.close();
    pressedBackdrop.current = false;
  }

  function onPointerDown(e: PointerEvent) {
    // Dragging the video's native scrubber is not a swipe.
    if (e.pointerType !== 'mouse' && (e.target as HTMLElement).tagName !== 'VIDEO') swipeX.current = e.clientX;
  }
  function onPointerUp(e: PointerEvent) {
    if (swipeX.current === null) return;
    const dx = e.clientX - swipeX.current;
    swipeX.current = null;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  }

  // Entrance of the panel when a piece opens.
  useGSAP(
    () => {
      if (!slug) return;
      gsap.matchMedia().add(motionOk, () => {
        gsap.from('.lb__panel', { y: 60, rotate: -3, opacity: 0, duration: 0.55, ease: 'back.out(1.4)', clearProps: 'all' });
        gsap.from('.lb__info > *', { y: 16, opacity: 0, duration: 0.4, stagger: 0.05, delay: 0.15, ease: 'power3.out', clearProps: 'all' });
      });
    },
    { scope: dialog, dependencies: [slug] },
  );

  // New photo slides in from the side it came from.
  useGSAP(
    () => {
      if (!slug || direction.current === 0) return;
      const from = direction.current;
      gsap.matchMedia().add(motionOk, () => {
        gsap.from('.lb__media', { xPercent: 12 * from, autoAlpha: 0, duration: 0.4, ease: 'power3.out', clearProps: 'all' });
      });
    },
    { scope: dialog, dependencies: [index] },
  );

  return (
    <div className="lb-root" onClick={onGridClick}>
      {children}
      <dialog
        ref={dialog}
        className="lb"
        aria-labelledby="lb-title"
        onClose={onClose}
        onPointerDown={onDialogPointerDown}
        onClick={onDialogClick}
        onKeyDown={onKeyDown}
        data-lenis-prevent
      >
        {piece && slide && (
          <div className="lb__panel">
            <button type="button" className="lb__close" onClick={() => dialog.current?.close()} aria-label="Fechar">
              <span aria-hidden="true">✕</span>
            </button>

            <div className="lb__stage" onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerCancel={() => (swipeX.current = null)}>
              {/* Keyed by slide: the old media leaves, the new one is created (and the video only loads when shown). */}
              <div className="lb__media" key={`${piece.slug}-${index}`}>
                {slide.kind === 'photo' ? (
                  <picture>
                    <source type="image/avif" srcSet={slide.avif} sizes="(min-width: 56rem) 60vw, 100vw" />
                    <source type="image/webp" srcSet={slide.webp} sizes="(min-width: 56rem) 60vw, 100vw" />
                    <img
                      src={slide.src}
                      width={slide.width}
                      height={slide.height}
                      alt={`${piece.name}, ${slideLabel(piece.slides, index).toLowerCase()}`}
                      decoding="async"
                    />
                  </picture>
                ) : (
                  <video
                    src={slide.src}
                    poster={slide.poster}
                    width={720}
                    height={1280}
                    muted
                    playsInline
                    loop
                    autoPlay={!reduced}
                    controls
                    preload="metadata"
                    aria-label={`Vídeo da peça ${piece.name}, sem som`}
                  />
                )}
              </div>
              {count > 1 && (
                <>
                  <button type="button" className="lb__nav lb__nav--prev" onClick={() => step(-1)} aria-label="Anterior">
                    <span aria-hidden="true">←</span>
                  </button>
                  <button type="button" className="lb__nav lb__nav--next" onClick={() => step(1)} aria-label="Próxima">
                    <span aria-hidden="true">→</span>
                  </button>
                </>
              )}
            </div>

            <div className="lb__info">
              <p className="lb__count" aria-live="polite">{slideLabel(piece.slides, index)}</p>
              <h2 id="lb-title">
                {piece.name}
                {piece.special && (
                  <span className="special special--inline">
                    <svg viewBox="0 0 100 100" aria-hidden="true"><polygon points={SPECIAL_STAR} /></svg>
                    <span className="special__text">{SPECIAL_LABEL}</span>
                  </span>
                )}
              </h2>
              {piece.ready && <span className="ready">{READY_LABEL}</span>}
              <p className="lb__text">{piece.text}</p>
              <dl className="lb__size">
                <dt>Medidas</dt><dd>{piece.size || '—'}</dd>
                {piece.fits && (<><dt>Cabe</dt><dd>{piece.fits}</dd></>)}
              </dl>
              {sizeGuide && (
                <details className="lb__guide">
                  <summary>{sizeGuide.title}</summary>
                  <ul>
                    {sizeGuide.items.map((it) => (
                      <li key={it.label}><b>{it.label}:</b> {it.text}</li>
                    ))}
                  </ul>
                  <a href={sizeGuide.dmUrl} target="_blank" rel="noopener">{sizeGuide.cta}</a>
                </details>
              )}
              {piece.material && <span className="lb__pill">{piece.material}</span>}
              <div className="lb__share">
                <button
                  type="button"
                  onClick={async () => {
                    const url = new URL(piece.url, location.href).href;
                    const result = await sharePiece({ url, title: piece.name, text: `Olha essa bolsa ${piece.name}, do Ateliê Nós do Mar:` });
                    if (result === 'copied') toast('Link copiado! Agora é só colar onde quiser.');
                    if (result === 'failed') toast('Não consegui compartilhar: abra a página da peça e copie o link.');
                  }}
                >
                  <svg className="lb__share-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 15V3m0 0L7.5 7.5M12 3l4.5 4.5M8 11H6a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-2" />
                  </svg>
                  Compartilhar
                </button>
                <a href={piece.url}>Ver página da peça →</a>
              </div>
              {count > 1 && (
                <ul className="lb__thumbs" aria-label="Fotos e vídeo">
                  {piece.slides.map((s, i) => (
                    <li key={i}>
                      <button
                        type="button"
                        onClick={() => go(i)}
                        aria-current={i === index ? 'true' : undefined}
                        aria-label={slideLabel(piece.slides, i)}
                      >
                        <img src={s.thumb} alt="" width={64} height={85} loading="lazy" decoding="async" />
                        {s.kind === 'video' && <span className="lb__play" aria-hidden="true">▶</span>}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
