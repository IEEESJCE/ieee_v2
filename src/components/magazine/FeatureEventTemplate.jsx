import { useLayoutEffect, useRef } from 'react'
import KeepIoT from '../KeepIoT'
import { ARCHIVE_PHOTOS } from '../../data/magazineEvents'
import {
  BookPage,
  EventTag,
  FitHeading,
  HighlightList,
  Kicker,
  MagazineImage,
  PageFooter,
  PageHeader,
  PhotoPlate,
  Rule,
  StatStrip,
} from './MagazinePrimitives'

const pad = (value) => String(value).padStart(2, '0')

const FIT_MIN_PX = 6.25
const FIT_STEP_PX = 0.25

/**
 * Dynamically fits prose and highlights inside the bounded editorial box
 * without artificially capping short entries at miniature font sizes.
 */
function useFitText(ref, deps, minPx = FIT_MIN_PX) {
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return undefined

    const fit = () => {
      if (!el.clientHeight) return
      const pageH = el.closest('.mag-paper')?.clientHeight || 560
      const maxPx = Math.min(12.2, Math.max(8.5, Number((pageH * 0.0225).toFixed(2))))
      let size = maxPx
      el.style.fontSize = `${size}px`
      while (el.scrollHeight > el.clientHeight + 1 && size > minPx) {
        size -= FIT_STEP_PX
        el.style.fontSize = `${size}px`
      }
    }

    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(el)
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

function FeatureLeftPage({ event, pageNumber }) {
  const copyRef = useRef(null)
  const isSpotlightSpread = event.recapPhotos === false

  useFitText(copyRef, [event.description, event.highlights, isSpotlightSpread])

  if (isSpotlightSpread) {
    return (
      <>
        <PageHeader section={event.category} />

        <div className="mt-2 flex min-h-0 flex-1 flex-col justify-between gap-2 overflow-hidden [container-type:size]">
          <div className="shrink-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <EventTag>{event.category}</EventTag>
              <span className="mag-mono shrink-0 border border-[var(--mag-ink)] bg-[var(--mag-paper-deep)] px-1.5 py-0.5 text-[6px] font-bold uppercase tracking-[0.14em]">
                No. {pad(event.order)}
              </span>
            </div>

            <FitHeading
              as="h2"
              text={event.title}
              className="mag-display mt-1.5 [font-size:clamp(15px,4.2cqh,23px)] uppercase leading-[0.94] tracking-[-0.03em]"
            >
              <KeepIoT text={event.title} />
            </FitHeading>

            <p className="mag-mono mt-1 [font-size:clamp(6px,1.5cqh,7.5px)] font-bold uppercase tracking-[0.12em] text-[var(--mag-ink-soft)]">
              {event.date}
              {event.venue && ` · ${event.venue}`}
            </p>
            <Rule className="mt-1.5 w-14" />
          </div>

          <div className="flex min-h-0 flex-1 items-center justify-center py-1">
            <div className="relative flex max-h-full max-w-[82%] items-center justify-center border-2 border-[var(--mag-ink)] bg-[var(--mag-paper-deep)] shadow-[5px_5px_0_rgba(17,17,17,0.18)]">
              <span
                className="mag-tape absolute -top-2.5 left-1/2 z-20 h-3.5 w-14 -translate-x-1/2 -rotate-2"
                aria-hidden="true"
              />
              <MagazineImage
                src={event.poster}
                alt={`${event.title} event poster`}
                className="!h-auto !w-auto max-h-full"
                imgClassName="block !h-auto !w-auto max-h-[46cqh] max-w-full object-contain p-1.5"
              />
            </div>
          </div>

          <div className="shrink-0 space-y-2">
            {event.pullQuote && (
              <blockquote className="border-l-2 border-[var(--mag-blue)] bg-[var(--mag-paper-deep)]/65 px-2.5 py-1.5">
                <Kicker>From the editors</Kicker>
                <p className="mag-display mt-0.5 [font-size:clamp(8.5px,2.2cqh,11px)] uppercase leading-tight text-[var(--mag-ink)]">
                  “{event.pullQuote}”
                </p>
              </blockquote>
            )}
            <StatStrip stats={event.stats} layout="columns" />
          </div>
        </div>

        <PageFooter page={pageNumber} />
      </>
    )
  }

  return (
    <>
      <PageHeader section={event.category} />

      <div className="mt-2 flex min-h-0 flex-1 flex-col justify-between gap-2 overflow-hidden [container-type:size]">
        <div className="shrink-0">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <EventTag>{event.category}</EventTag>
            <span className="mag-mono shrink-0 border border-[var(--mag-ink)] bg-[var(--mag-paper-deep)] px-1.5 py-0.5 text-[6px] font-bold uppercase tracking-[0.14em]">
              No. {pad(event.order)}
            </span>
          </div>

          <FitHeading
            as="h2"
            text={event.title}
            className="mag-display mt-1 [font-size:clamp(13px,3.6cqh,19px)] uppercase leading-[0.94] tracking-[-0.03em]"
          >
            <KeepIoT text={event.title} />
          </FitHeading>

          <p className="mag-mono mt-1 [font-size:clamp(5.5px,1.4cqh,7px)] font-bold uppercase tracking-[0.12em] text-[var(--mag-ink-soft)]">
            {event.date}
            {event.venue && ` · ${event.venue}`}
          </p>
          <Rule className="mt-1.5 w-12" />
        </div>

        <div className="flex min-h-0 flex-1 flex-row items-stretch gap-3 overflow-hidden">
          <div className="flex w-[44%] shrink-0 flex-col justify-start gap-2 min-h-0 [container-type:size]">
            <div className="flex min-h-0 flex-1 items-start justify-center pt-1.5">
              <div className="relative max-h-full border-2 border-[var(--mag-ink)] bg-[var(--mag-paper-deep)] shadow-[4px_4px_0_rgba(17,17,17,0.18)]">
                <span
                  className="mag-tape absolute -top-2.5 left-1/2 z-20 h-3 w-11 -translate-x-1/2 -rotate-2"
                  aria-hidden="true"
                />
                <MagazineImage
                  src={event.poster}
                  alt={`${event.title} event poster`}
                  className="!h-auto !w-auto min-h-[36px] min-w-[52px]"
                  imgClassName="block !h-auto !w-auto max-w-[calc(100cqw-6px)] max-h-[min(calc(100cqw*1.28),calc(100cqh-38px))] object-contain p-1"
                />
              </div>
            </div>

            <div className="shrink-0 border border-[var(--mag-line)] bg-[var(--mag-paper-deep)] px-1.5 py-1 text-center w-full">
              <span className="mag-mono block whitespace-normal break-words text-[5px] font-bold uppercase tracking-[0.1em] text-[var(--mag-ink-soft)] sm:text-[5.5px]">
                {event.wing} · {event.category}
              </span>
            </div>
          </div>

          <div ref={copyRef} className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden" style={{ fontSize: 10 }}>
            <p className="text-[1em] leading-[1.46] text-[var(--mag-ink-soft)]">
              {event.description}
            </p>

            {event.highlights?.length > 0 && (
              <div className="mt-2 shrink-0">
                <Kicker>Highlights</Kicker>
                <HighlightList
                  items={event.highlights}
                  limit={3}
                  className="mt-1"
                  itemClassName="text-[0.96em] leading-[1.3]"
                />
              </div>
            )}
          </div>
        </div>

        <div className="shrink-0 space-y-1.5">
          {event.pullQuote && (
            <blockquote className="border-l-2 border-[var(--mag-blue)] bg-[var(--mag-paper-deep)]/55 px-2.5 py-1">
              <Kicker>From the editors</Kicker>
              <p className="mag-display mt-0.5 [font-size:clamp(7.5px,1.95cqh,9.5px)] uppercase leading-tight text-[var(--mag-ink)]">
                “{event.pullQuote}”
              </p>
            </blockquote>
          )}
          <StatStrip stats={event.stats} layout="columns" />
        </div>
      </div>

      <PageFooter page={pageNumber} />
    </>
  )
}

function FeatureRightPage({ event, pageNumber }) {
  const photos = (event.photos ?? []).filter((photo) => photo && photo !== event.poster)
  const singlePhoto = photos.length === 1
  const [photo1, photo2] =
    photos.length >= 2
      ? photos.slice(0, 2)
      : singlePhoto
        ? [photos[0], null]
        : [ARCHIVE_PHOTOS[0].src, ARCHIVE_PHOTOS[1].src]
  const showPhotos = event.recapPhotos !== false

  if (!showPhotos) {
    return (
      <>
        <PageHeader section={`${event.category} · Recap`} />

        <div className="mt-2 flex min-h-0 flex-1 flex-col justify-between gap-2.5 [container-type:size]">
          <div className="shrink-0 border-b border-[var(--mag-line)] pb-1.5">
            <div className="flex items-center justify-between gap-2">
              <Kicker>The recap · Feature notes</Kicker>
              <span className="mag-mono border border-[var(--mag-ink)] bg-[var(--mag-paper-deep)] px-1.5 py-0.5 text-[5.5px] font-bold uppercase tracking-[0.14em]">
                {event.category}
              </span>
            </div>
            <FitHeading
              as="h3"
              text={event.title}
              className="mag-display mt-0.5 [font-size:clamp(14px,3.8cqh,20px)] uppercase leading-[0.95] tracking-[-0.02em]"
            >
              <KeepIoT text={event.title} />
            </FitHeading>
            <span className="mag-mono mt-1 block [font-size:clamp(6px,1.45cqh,7.5px)] font-bold uppercase tracking-[0.12em] text-[var(--mag-ink-soft)]">
              {event.date}
            </span>
          </div>

          <div className="flex min-h-0 flex-1 flex-col justify-evenly gap-2.5 py-1">
            <div className="border-l-2 border-[var(--mag-ink)] pl-3">
              <Kicker>Event Overview</Kicker>
              <p className="mt-1 [font-size:clamp(9px,2.25cqh,11.5px)] leading-[1.52] text-[var(--mag-ink-soft)]">
                <span className="mag-display float-left mr-1.5 text-[1.9em] leading-none text-[var(--mag-ink)]">
                  {event.description.charAt(0)}
                </span>
                {event.description.slice(1)}
              </p>
            </div>

            {event.highlights?.length > 0 && (
              <div className="border border-[var(--mag-ink)] bg-[var(--mag-paper-deep)]/65 px-3 py-2 shadow-[3px_3px_0_rgba(17,17,17,0.12)]">
                <Kicker>Highlights</Kicker>
                <HighlightList
                  items={event.highlights}
                  limit={3}
                  className="mt-1.5"
                  itemClassName="[font-size:clamp(8.5px,2.1cqh,11px)] leading-[1.38]"
                />
              </div>
            )}

            <div className="border-t border-[var(--mag-line)] pt-2">
              <Kicker>Session Recap</Kicker>
              <p className="mt-1 [font-size:clamp(9px,2.25cqh,11.5px)] leading-[1.52] text-[var(--mag-ink)]">
                {event.recap}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center justify-between gap-2 border-t border-[var(--mag-line)] pt-1.5 w-full">
            <span className="mag-mono whitespace-normal break-words text-[5.5px] font-bold uppercase tracking-[0.1em] text-[var(--mag-ink-soft)]">
              {event.wing === 'IEEE-SJCE' ? '' : event.wing}
            </span>
            <span className="mag-mono text-[5.5px] font-bold uppercase tracking-[0.12em] text-[var(--mag-ink-soft)]">
              {event.venue}
            </span>
          </div>
        </div>

        <PageFooter page={pageNumber} />
      </>
    )
  }

  return (
    <>
      <PageHeader section={`${event.category} · Recap`} />

      <div className="mt-2 flex min-h-0 flex-1 flex-col justify-between gap-1.5 [container-type:size]">
        <div className="shrink-0 border-b border-[var(--mag-line)] pb-1.5">
          <div className="flex items-center justify-between gap-2">
            <Kicker>The recap</Kicker>
            <span className="mag-mono border border-[var(--mag-ink)] bg-[var(--mag-paper)] px-1.5 py-0.5 text-[5.5px] font-bold uppercase tracking-[0.14em]">
              Archive print
            </span>
          </div>
          <FitHeading
            as="h3"
            text={event.title}
            className="mag-display mt-0.5 [font-size:clamp(12px,3.4cqh,17px)] uppercase leading-[0.95] tracking-[-0.02em]"
          >
            <KeepIoT text={event.title} />
          </FitHeading>
          <span className="mag-mono mt-1 block [font-size:clamp(5.5px,1.4cqh,6.5px)] font-bold uppercase tracking-[0.12em] text-[var(--mag-ink-soft)]">
            {event.date}
          </span>
        </div>

        {singlePhoto ? (
          <div className="flex min-h-0 flex-1 w-full items-center justify-center py-1.5">
            <div className="relative w-[92%] max-h-full aspect-[16/10] -rotate-1">
              <PhotoPlate
                src={photo1}
                alt={`${event.title} moment`}
                caption="Event session"
                className="h-full w-full"
                tape
              />
            </div>
          </div>
        ) : (
          <div className="flex min-h-0 flex-1 flex-col justify-evenly gap-2 py-1 w-full">
            <div className="w-[82%] max-h-[45%] flex-1 min-h-0 self-start -rotate-1">
              <PhotoPlate
                src={photo1}
                alt={`${event.title} moment 1`}
                caption="Event session"
                className="h-full w-full"
                tape
              />
            </div>

            <div className="w-[82%] max-h-[45%] flex-1 min-h-0 self-end rotate-1">
              <PhotoPlate
                src={photo2}
                alt={`${event.title} moment 2`}
                caption="Recap moments"
                className="h-full w-full"
                tape
              />
            </div>
          </div>
        )}

        <div className="shrink-0 space-y-1.5">
          <p className="[font-size:clamp(7.5px,2.05cqh,10.25px)] leading-[1.45] text-[var(--mag-ink-soft)]">
            {event.recap}
          </p>

          <div className="flex items-center justify-between gap-2 border-t border-[var(--mag-line)] pt-1 w-full">
            <span className="mag-mono w-full whitespace-normal break-words text-[5px] font-bold uppercase tracking-[0.06em] leading-tight text-[var(--mag-ink-soft)] sm:text-[5.5px]">
              {event.wing === 'IEEE-SJCE' ? null : event.wing}
            </span>
          </div>
        </div>
      </div>

      <PageFooter page={pageNumber} />
    </>
  )
}

export function featureEventPages(event, startIndex) {
  return [
    <BookPage key={`${event.id}-feature-left`} side="left">
      <FeatureLeftPage event={event} pageNumber={startIndex + 1} />
    </BookPage>,
    <BookPage key={`${event.id}-feature-right`} side="right">
      <FeatureRightPage event={event} pageNumber={startIndex + 2} />
    </BookPage>,
  ]
}

export default function FeatureEventTemplate({ event, startIndex }) {
  return featureEventPages(event, startIndex)
}
