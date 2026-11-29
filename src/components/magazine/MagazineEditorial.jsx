import { ARCHIVE_PHOTOS, MAGAZINE_META, MAGAZINE_SUMMARY } from '../../data/magazineEvents'
import {
  Kicker,
  PageFooter,
  PageHeader,
  PhotoPlate,
  Rule,
} from './MagazinePrimitives'

export default function MagazineEditorial({ pageNumber }) {
  return (
    <>
      <PageHeader section="Editorial" />

      <div className="mt-2.5 flex min-h-0 flex-1 flex-col justify-between gap-3 [container-type:size]">
        <div className="shrink-0">
          <Kicker>From the editors</Kicker>
          <h2 className="mag-display mt-1 [font-size:clamp(16px,4.4cqh,24px)] uppercase leading-[0.94] tracking-[-0.03em]">
            A year in circuits, code &amp; community.
          </h2>
          <Rule className="mt-2 w-14 shrink-0" />
        </div>

        <div className="flex min-h-0 flex-1 items-stretch gap-3.5 py-1">
          <div className="flex min-w-0 flex-1 flex-col justify-center space-y-2.5">
            <p className="[font-size:clamp(8.5px,2.3cqh,11.5px)] leading-[1.56] text-[var(--mag-ink-soft)]">
              <span className="mag-display float-left mr-1.5 text-[2.1em] leading-none text-[var(--mag-ink)]">
                B
              </span>
              etween the first breadboard and the final keynote, IEEE-SJCE spent the
              year turning curiosity into capability. This publication gathers the
              workshops, talks and outreach moments that shaped our chapter.
            </p>
            <p className="[font-size:clamp(8.5px,2.3cqh,11.5px)] leading-[1.56] text-[var(--mag-ink-soft)]">
              Built from the posters, photographs and notes in our archive, these pages
              are a record of people learning by doing. Read them in order, or turn to
              the story that catches your eye.
            </p>
            <p className="[font-size:clamp(8.5px,2.3cqh,11.5px)] font-bold text-[var(--mag-ink)]">
              Thank you for turning the pages.
            </p>
          </div>

          <div className="mag-editorial-aside flex w-[42%] shrink-0 flex-col justify-center gap-2.5 py-1">
            <PhotoPlate
              src={ARCHIVE_PHOTOS[0].src}
              alt={ARCHIVE_PHOTOS[0].alt}
              className="w-full aspect-[4/3] max-h-[52%]"
            />
            <div className="shrink-0 border-2 border-[var(--mag-ink)] bg-[var(--mag-yellow)] px-2 py-1.5 text-center shadow-[3px_3px_0_rgba(17,17,17,0.14)]">
              <div className="mag-display [font-size:clamp(15px,3.6cqh,22px)] leading-none">
                {MAGAZINE_SUMMARY.stories}
              </div>
              <div className="mag-mono mt-0.5 text-[5.5px] font-bold uppercase tracking-[0.12em]">
                Stories in this issue
              </div>
            </div>
            <div className="shrink-0 border border-[var(--mag-line)] bg-[var(--mag-paper-deep)] px-2 py-1 text-center">
              <div className="mag-mono text-[5.5px] font-bold uppercase tracking-[0.12em] text-[var(--mag-ink-soft)]">
                {MAGAZINE_META.volume} · {MAGAZINE_META.issue}
              </div>
            </div>
          </div>
        </div>

        <div className="shrink-0 border-t-2 border-[var(--mag-ink)] pt-2">
          <p className="mag-display [font-size:clamp(9px,2cqh,11px)] uppercase leading-none">
            — The IEEE-SJCE Editorial Board
          </p>
          <p className="mag-mono mt-1 text-[5.5px] uppercase tracking-[0.14em] text-[var(--mag-ink-soft)]">
            IEEE-SJCE Student Branch · Mysuru
          </p>
        </div>
      </div>

      <PageFooter page={pageNumber} />
    </>
  )
}
