import { useEffect, useId, useRef, useState, type MouseEvent } from 'react'

type ScreenshotFigureProps = {
  src: string
  alt: string
  caption?: string
  width?: number
  height?: number
  loading?: 'lazy' | 'eager'
  fetchPriority?: 'high' | 'low' | 'auto'
  lightbox?: boolean
  imgClassName?: string
}

function ImageFallback() {
  return (
    <div className="flex aspect-[16/9] w-full flex-col items-center justify-center bg-surface-2 px-4 text-center">
      <p className="font-display font-bold text-text">ConnectPro</p>
      <p className="text-sm text-faint">Preview unavailable</p>
    </div>
  )
}

export default function ScreenshotFigure({
  src,
  alt,
  caption,
  width = 1200,
  height = 675,
  loading = 'lazy',
  fetchPriority,
  lightbox = false,
  imgClassName = 'aspect-[16/9] h-full w-full object-cover',
}: ScreenshotFigureProps) {
  const [failed, setFailed] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const overflowRef = useRef('')
  const captionId = useId()
  const dialogCaptionId = useId()

  const restoreOverflow = () => {
    document.body.style.overflow = overflowRef.current
  }

  useEffect(() => {
    return () => {
      restoreOverflow()
      const dialog = dialogRef.current
      if (dialog?.open) dialog.close()
    }
  }, [])

  const openLightbox = () => {
    if (failed || !lightbox) return
    const dialog = dialogRef.current
    if (!dialog) return
    overflowRef.current = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialog.showModal()
  }

  const handleClose = () => {
    restoreOverflow()
    triggerRef.current?.focus()
  }

  const handleDialogClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) event.currentTarget.close()
  }

  const image = failed ? (
    <ImageFallback />
  ) : (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      onError={() => setFailed(true)}
      className={imgClassName}
    />
  )

  return (
    <figure className="glass overflow-hidden rounded-lg">
      {lightbox ? (
        <button
          ref={triggerRef}
          type="button"
          aria-label={caption ? `Enlarge: ${caption}` : `Enlarge: ${alt}`}
          disabled={failed}
          onClick={openLightbox}
          className="block w-full cursor-zoom-in bg-surface-2 disabled:cursor-default"
        >
          {image}
        </button>
      ) : (
        <div className="bg-surface-2">{image}</div>
      )}
      {caption ? (
        <figcaption id={captionId} className="px-4 py-3 text-sm text-muted">
          {caption}
        </figcaption>
      ) : null}
      {lightbox ? (
        <dialog
          ref={dialogRef}
          aria-labelledby={caption ? dialogCaptionId : undefined}
          aria-label={caption ? undefined : alt}
          onClick={handleDialogClick}
          onClose={handleClose}
          className="m-auto w-[min(92vw,72rem)] max-w-[92vw] border-0 bg-transparent p-0 text-text backdrop:bg-[color-mix(in_srgb,var(--bg)_80%,transparent)]"
        >
          <div className="glass rounded-lg p-3 sm:p-4">
            <div className="mb-2 flex justify-end">
              <button
                type="button"
                aria-label="Close image"
                onClick={() => dialogRef.current?.close()}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-surface-2 text-text"
              >
                <span className="material-symbols-rounded" aria-hidden>
                  close
                </span>
              </button>
            </div>
            <img
              src={src}
              alt={alt}
              width={width}
              height={height}
              className="mx-auto max-h-[85vh] w-full max-w-[92vw] object-contain"
            />
            {caption ? (
              <p id={dialogCaptionId} className="mt-3 px-1 text-sm text-muted">
                {caption}
              </p>
            ) : null}
          </div>
        </dialog>
      ) : null}
    </figure>
  )
}
