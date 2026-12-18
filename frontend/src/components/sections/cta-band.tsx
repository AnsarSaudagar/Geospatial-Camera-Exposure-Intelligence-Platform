import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button';
import { HoodGauge } from '@/components/ui/hood-gauge';
import { CTA_CONSOLE_LABEL, ROUTES } from '@/lib/constants/routes';

/**
 * Interactive CTA band (FRONTEND_SPEC.md section 7.11). One tone step up from the page, the line set at poster size
 * with an amber full stop, the hood pinned to the right. The hood is closed at rest; it opens on hover in phase 9.
 */
export function CtaBand() {
  return (
    <section aria-labelledby="cta-title" className="border-y border-line bg-ink-1 py-20 md:py-28">
      <div className="page-container grid items-end gap-12 md:grid-cols-12">
        <div className="flex flex-col gap-10 md:col-span-8">
          <h2
            id="cta-title"
            className="text-[clamp(3rem,8vw,7rem)] leading-[0.9] font-semibold tracking-[-0.045em]"
          >
            Open the console<span className="text-signal">.</span>
          </h2>
          <Link href={ROUTES.console} className={`${buttonVariants({ size: 'lg' })} self-start`}>
            {CTA_CONSOLE_LABEL}
          </Link>
        </div>
        <div className="flex md:col-span-4 md:justify-end">
          <HoodGauge gate={0.3} trust={70} size={180} decorative />
        </div>
      </div>
    </section>
  );
}
