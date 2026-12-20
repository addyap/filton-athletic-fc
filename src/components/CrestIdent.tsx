import { useEffect, useRef } from 'react'
import poster from '../assets/img/crest-ident-poster.webp'

/**
 * "Concorde flypast" club ident: the crest as a 3D enamel badge (modelled and
 * rendered in Blender) spinning in on a contrail, animated in Remotion. Source
 * and render steps live in video/crest-ident/.
 *
 * Plays muted and looped only while on screen, and never for visitors who
 * prefer reduced motion — they (and the prerendered HTML) get the poster.
 */
function CrestIdent({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {})
        else video.pause()
      },
      { threshold: 0.4 },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return (
    <figure className={`overflow-hidden rounded-2xl bg-[#0b2d52] shadow-lg ring-1 ring-slate-200 ${className}`}>
      <video
        ref={ref}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        width={1280}
        height={720}
        className="aspect-video w-full object-cover"
        aria-label="Animated Filton Athletic FC crest: a 3D gold-rimmed badge spins in on a Concorde contrail under floodlights."
      >
        <source src="/video/crest-ident.webm" type="video/webm" />
        <source src="/video/crest-ident.mp4" type="video/mp4" />
      </video>
    </figure>
  )
}

export default CrestIdent
