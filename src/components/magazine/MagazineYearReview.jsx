import {
  ARCHIVE_PHOTOS,
  MAGAZINE_META,
  MAGAZINE_SUMMARY,
} from '../../data/magazineEvents'
import {
  Kicker,
  PageFooter,
  PageHeader,
  PhotoPlate,
  Rule,
  StatBox,
} from './MagazinePrimitives'

export function YearReviewLeft({ pageNumber }) {
  return (
    <>
      <PageHeader section="Year in Review" />

      <div className="mt-2.5 flex min-h-0 flex-1 flex-col justify-between gap-3 [container-type:size]">
        <div className="shrink-0">
          <Kicker>The year in numbers</Kicker>
          <h2 className="mag-display mt-1.5 [font-size:clamp(20px,5.2cqh,30px)] uppercase leading-[0.9] tracking-[-0.03em]">
            A year worth turning pages for.
          </h2>
          <Rule className="mt-2 w-16" />
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-2.5 py-1">
          <StatBox value={MAGAZINE_SUMMARY.stories} label="Stories" accent className="flex flex-col justify-between p-2.5 sm:p-3" />
          <StatBox value={MAGAZINE_SUMMARY.features} label="Feature spreads" className="flex flex-col justify-between p-2.5 sm:p-3" />
          <StatBox value={MAGAZINE_SUMMARY.years} label="Years covered" className="flex flex-col justify-between p-2.5 sm:p-3" />
          <StatBox value={MAGAZINE_SUMMARY.wings} label="Wings & chapters" className="flex flex-col justify-between p-2.5 sm:p-3" />
        </div>

        <div className="shrink-0 border-t-2 border-[var(--mag-ink)] pt-2">
          <p className="[font-size:clamp(9px,2.25cqh,11.5px)] leading-[1.52] text-[var(--mag-ink-soft)]">
            From first-year introductions to flagship workshops, the archive keeps
            growing. Each spread in this issue is a page from that larger story.
          </p>
          <p className="mag-mono mt-1.5 text-[6px] font-bold uppercase tracking-[0.14em]">
            {MAGAZINE_META.span}
          </p>
        </div>
      </div>

      <PageFooter page={pageNumber} />
    </>
  )
}

export function YearReviewRight({ pageNumber }) {
  return (
    <>
      <PageHeader section="Year in Review · Archive" />

      <div className="mt-2.5 flex min-h-0 flex-1 flex-col justify-between gap-2 [container-type:size]">
        <div className="shrink-0">
          <div className="flex items-end justify-between gap-2">
            <h2 className="mag-display [font-size:clamp(18px,4.5cqh,24px)] uppercase leading-none tracking-[-0.03em]">
              The archive
            </h2>
            <Kicker className="text-right">IEEE-SJCE photographs</Kicker>
          </div>
          <Rule className="mt-2 w-12" />
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-2">
          {ARCHIVE_PHOTOS.slice(0, 4).map((photo, index) => (
            <PhotoPlate
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              className="min-h-0"
              rotate={index % 2 === 0 ? '-rotate-1' : 'rotate-1'}
            />
          ))}
        </div>

        <div className="shrink-0 space-y-1.5">
          <div className="border-2 border-[var(--mag-ink)] bg-[var(--mag-yellow)] px-2.5 py-2">
            <p className="mag-display [font-size:clamp(11px,2.6cqh,14px)] uppercase leading-tight">
              Until the next issue.
            </p>
            <p className="mt-1 [font-size:clamp(8px,2cqh,10px)] leading-[1.45] text-[var(--mag-ink)]">
              Thank you for reading, turning, and remembering the year with us. The next
              chapter is already being written.
            </p>
          </div>

          <div className="flex items-end justify-between gap-2 border-t border-[var(--mag-line)] pt-1.5">
            <span className="mag-mono text-[6px] font-bold uppercase tracking-[0.14em] text-[var(--mag-ink-soft)]">
              {MAGAZINE_META.website}
            </span>
            <span className="mag-mono text-[6px] font-bold uppercase tracking-[0.14em] text-[var(--mag-ink-soft)]">
              {MAGAZINE_META.year}
            </span>
          </div>
        </div>
      </div>

      <PageFooter page={pageNumber} />
    </>
  )
}
