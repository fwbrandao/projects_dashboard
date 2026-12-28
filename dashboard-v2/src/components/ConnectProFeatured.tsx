import { useState } from 'react'
import { Link } from 'react-router-dom'
import { connectproLogo, featured, liveUrl } from '../data/connectpro'
import LiveBadge from './LiveBadge'

function FeaturedCtas({ className }: { className: string }) {
  return (
    <div className={className}>
      <Link
        to="/connectpro"
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 font-semibold text-bg no-underline sm:w-auto"
      >
        Explore ConnectPro
        <span className="material-symbols-rounded text-[18px]" aria-hidden>
          arrow_forward
        </span>
      </Link>
      <a
        href={liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="glass inline-flex h-12 w-full items-center justify-center gap-2 rounded-full px-6 font-semibold text-text no-underline sm:w-auto"
      >
        Open live app (EN)
        <span className="material-symbols-rounded text-[18px]" aria-hidden>
          north_east
        </span>
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </div>
  )
}

function FeaturedImage() {
  const [failed, setFailed] = useState(false)

  return (
    <Link
      to="/connectpro"
      aria-label="Explore ConnectPro"
      className="block overflow-hidden rounded-lg border border-border bg-surface-2 no-underline"
    >
      {failed ? (
        <div className="flex aspect-[16/9] w-full flex-col items-center justify-center px-4 text-center">
          <p className="font-display font-bold text-text">ConnectPro</p>
          <p className="text-sm text-faint">Preview unavailable</p>
        </div>
      ) : (
        <img
          src={featured.image.src}
          alt={featured.image.imageAlt}
          width={1200}
          height={675}
          loading="eager"
          decoding="async"
          onError={() => setFailed(true)}
          className="aspect-[16/9] h-full w-full object-cover object-top"
        />
      )}
    </Link>
  )
}

export default function ConnectProFeatured() {
  return (
    <section
      aria-labelledby="connectpro-featured-title"
      className="mx-auto max-w-page px-5 pt-10 sm:px-8 sm:pt-12"
    >
      <div className="glass featured-card rounded-xl p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center lg:gap-10">
          <div>
            <LiveBadge />
            <p className="eyebrow mt-4 text-primary">{featured.eyebrow}</p>
            <div className="mt-3 flex items-center gap-3">
              <img
                src={connectproLogo}
                alt=""
                aria-hidden="true"
                width={40}
                height={40}
                decoding="async"
                className="h-9 w-9 shrink-0 sm:h-10 sm:w-10"
              />
              <h2
                id="connectpro-featured-title"
                className="font-display text-2xl font-extrabold tracking-tight text-text sm:text-3xl lg:text-4xl"
              >
                {featured.title}
              </h2>
            </div>
            <p className="mt-2 text-lg text-text">{featured.tagline}</p>
            <p className="mt-3 leading-relaxed text-muted">{featured.overview}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {featured.chips.map((chip) => (
                <li
                  key={chip}
                  className="rounded-full border border-border bg-primary-soft px-2.5 py-1 text-xs font-medium text-text"
                >
                  {chip}
                </li>
              ))}
            </ul>
            <FeaturedCtas className="mt-6 hidden flex-wrap gap-3 lg:flex" />
          </div>
          <FeaturedImage />
          <FeaturedCtas className="mt-0 flex flex-wrap gap-3 lg:hidden" />
        </div>
      </div>
    </section>
  )
}
