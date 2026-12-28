import { useState } from 'react'
import { Link } from 'react-router-dom'
import LiveBadge from '../components/LiveBadge'
import ScreenshotFigure from '../components/ScreenshotFigure'
import { connectproLogo, detail, featured, gallery, liveUrl } from '../data/connectpro'

function LiveAppLink({
  className,
  label,
}: {
  className: string
  label: string
}) {
  return (
    <a href={liveUrl} target="_blank" rel="noopener noreferrer" className={className}>
      {label}
      <span className="material-symbols-rounded text-[18px]" aria-hidden>
        north_east
      </span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

function HeroPreview() {
  const [failed, setFailed] = useState(false)

  return (
    <div className="glass overflow-hidden rounded-lg bg-surface-2">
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
          fetchPriority="high"
          onError={() => setFailed(true)}
          className="aspect-[16/9] h-full w-full object-cover object-top"
        />
      )}
    </div>
  )
}

export default function ConnectProPage() {
  const hasGallery = gallery.length > 0

  return (
    <article className="mx-auto max-w-page px-5 pt-24 sm:px-8">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
        <Link to="/" className="no-underline hover:text-text">
          Work
        </Link>
        <span className="material-symbols-rounded text-[16px] text-faint" aria-hidden>
          chevron_right
        </span>
        <span className="text-text">ConnectPro</span>
      </nav>

      <header className="mt-8 grid gap-8 lg:grid-cols-2 lg:items-center">
        <div>
          <LiveBadge />
          <p className="eyebrow mt-4 text-primary">{detail.eyebrow}</p>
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
            <h1 className="gradient-text font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              {detail.title}
            </h1>
          </div>
          <p className="mt-4 text-lg leading-relaxed text-muted">{detail.lead}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <LiveAppLink
              label="Open live app (EN)"
              className="cta-gradient inline-flex h-12 w-full items-center justify-center gap-2 rounded-full px-6 font-semibold text-bg no-underline sm:w-auto"
            />
            {hasGallery ? (
              <a
                href="#screens"
                className="glass inline-flex h-12 w-full items-center justify-center gap-2 rounded-full px-6 font-semibold text-text no-underline sm:w-auto"
              >
                Explore the screens
                <span className="material-symbols-rounded text-[18px]" aria-hidden>
                  arrow_downward
                </span>
              </a>
            ) : null}
          </div>
        </div>
        <HeroPreview />
      </header>

      <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_18rem]">
        <div className="glass rounded-lg p-7 sm:p-9">
          <h2 className="font-display text-xl font-bold text-text">What ConnectPro is</h2>
          {detail.whatItIs.map((paragraph) => (
            <p key={paragraph} className="mt-3 leading-relaxed text-muted">
              {paragraph}
            </p>
          ))}

          <h2 className="mt-8 font-display text-xl font-bold text-text">How it was built</h2>
          {detail.howItWasBuilt.map((paragraph) => (
            <p key={paragraph} className="mt-3 leading-relaxed text-muted">
              {paragraph}
            </p>
          ))}

          <h2 className="mt-8 font-display text-xl font-bold text-text">Highlights</h2>
          <ul className="mt-3 space-y-2.5">
            {detail.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-3 text-muted">
                <span className="material-symbols-rounded mt-0.5 text-[18px] text-primary" aria-hidden>
                  check_circle
                </span>
                <span className="leading-relaxed">{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        <aside className="space-y-6">
          <div className="glass rounded-lg p-6">
            <h3 className="eyebrow text-faint">Details</h3>
            <dl className="mt-4 space-y-3 text-sm">
              {detail.details.map((item) => (
                <div key={item.label} className="flex justify-between gap-4">
                  <dt className="text-faint">{item.label}</dt>
                  <dd className="text-right font-medium text-text">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="glass rounded-lg p-6">
            <h3 className="eyebrow text-faint">Stack</h3>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {detail.stack.map((item) => (
                <span key={item} className="rounded-full bg-surface-2 px-2.5 py-1 text-xs font-medium text-text">
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="glass rounded-lg p-6">
            <h3 className="eyebrow text-faint">Links</h3>
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary no-underline hover:underline"
            >
              Live app (English)
              <span className="material-symbols-rounded text-[16px]" aria-hidden>
                north_east
              </span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </aside>
      </div>

      {hasGallery ? (
        <section id="screens" className="mt-16 scroll-mt-20">
          <h2 className="font-display text-xl font-bold text-text">Screens</h2>
          <p className="mt-2 text-sm text-muted">{detail.screensNote}</p>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {gallery.map((item, index) => (
              <div key={item.caption} className={index === 0 ? 'md:col-span-2' : undefined}>
                <ScreenshotFigure
                  src={item.src}
                  alt={item.alt}
                  caption={item.caption}
                  width={1200}
                  height={675}
                  loading="lazy"
                  lightbox
                  imgClassName="aspect-[16/9] w-full object-cover"
                />
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <section className="glass featured-card mt-16 rounded-xl p-8 text-center">
        <h2 className="font-display text-2xl font-bold text-text">{detail.bottomHeading}</h2>
        <p className="mt-2 text-muted">{detail.bottomLine}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <LiveAppLink
            label="Open live app (EN)"
            className="cta-gradient inline-flex h-12 w-full items-center justify-center gap-2 rounded-full px-6 font-semibold text-bg no-underline sm:w-auto"
          />
          <Link
            to="/"
            className="glass inline-flex h-12 w-full items-center justify-center gap-2 rounded-full px-6 font-semibold text-text no-underline sm:w-auto"
          >
            <span className="material-symbols-rounded text-[18px]" aria-hidden>
              arrow_back
            </span>
            Back to work
          </Link>
        </div>
      </section>
    </article>
  )
}
