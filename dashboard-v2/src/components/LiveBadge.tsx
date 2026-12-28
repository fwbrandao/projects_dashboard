export default function LiveBadge() {
  return (
    <span className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold text-text">
      <span className="relative flex h-2 w-2" aria-hidden>
        <span className="hero-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
      </span>
      Live in Production
    </span>
  )
}
