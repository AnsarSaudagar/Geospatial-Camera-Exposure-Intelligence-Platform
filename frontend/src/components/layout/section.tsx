import * as React from 'react';
import { cn } from '@/lib/utils';

/**
 * Landing section frame: an id for anchors, a heading that labels the section, and the vertical rhythm.
 * The heading sits on a full-width rule like a report chapter: a small running number in the left rail (3 of 12
 * columns from 1024 up) and the title in the remaining 9. `bleed` drops the page container so a child can run edge to edge.
 */
export function Section({
  id,
  title,
  index,
  children,
  className,
  bleed = false,
  headerExtra,
}: {
  id: string;
  title: string;
  /** Running section number shown in the rail (decorative, hidden from assistive tech). */
  index?: number;
  children: React.ReactNode;
  className?: string;
  bleed?: boolean;
  headerExtra?: React.ReactNode;
}) {
  const heading = (
    <div className="mb-12 grid gap-y-5 border-t border-line-strong pt-5 md:mb-16 lg:grid-cols-12 lg:gap-x-8">
      <div
        aria-hidden
        className="num flex items-center gap-3 text-xs tracking-[0.16em] text-bone-2 lg:col-span-3 lg:items-start lg:pt-3"
      >
        {index != null ? <span className="text-signal">{String(index).padStart(2, '0')}</span> : null}
        <span className="h-px w-10 bg-line-strong lg:mt-[0.45rem]" />
      </div>
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between lg:col-span-9">
        <h2 id={`${id}-title`} className="text-h2 measure">
          {title}
        </h2>
        {headerExtra}
      </div>
    </div>
  );
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn('scroll-mt-20 py-20 md:py-28', className)}
    >
      {bleed ? (
        <>
          <div className="page-container">{heading}</div>
          {children}
        </>
      ) : (
        <div className="page-container">
          {heading}
          {children}
        </div>
      )}
    </section>
  );
}
