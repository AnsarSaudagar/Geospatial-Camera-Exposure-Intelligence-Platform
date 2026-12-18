import Link from 'next/link';
import { ArrowRight } from '@phosphor-icons/react/dist/ssr';
import { buttonVariants } from '@/components/ui/button';
import { Viewfinder } from '@/components/ui/viewfinder';
import { CTA_CONSOLE_LABEL, ROUTES } from '@/lib/constants/routes';
import { cn } from '@/lib/utils';
import { HeroStage } from './hero-stage';

/**
 * Hero (FRONTEND_SPEC.md section 7.2): asymmetric split, text 5/12 and stage 7/12 bleeding off the right edge from 1024 up;
 * below 1024 the text sits above a 60vh stage. The headline renders on the server (LCP); the WebGL hood in HeroStage
 * cross-fades over the static SVG mark once it has drawn. The headline is set large and tight on two lines with an amber
 * full stop, the copy and calls to action hang below a short rule, and the stage is framed by viewfinder corners.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="overflow-x-clip border-b border-line">
      <div className="page-container flex flex-col gap-12 pb-16 pt-24 lg:grid lg:min-h-[100dvh] lg:grid-cols-12 lg:items-center lg:gap-0 lg:pb-24">
        <div className="flex flex-col lg:col-span-5 lg:pr-10">
          <h1
            id="hero-title"
            className="text-[clamp(3rem,6vw,5.75rem)] leading-[0.94] font-semibold tracking-[-0.045em]"
          >
            <span className="block">A secure camera</span>{' '}
            <span className="block text-bone-2">
              can still lie<span className="text-signal">.</span>
            </span>
          </h1>
          <span aria-hidden className="mt-10 block h-px w-16 bg-signal" />
          <p className="text-body measure mt-6 max-w-[34ch] text-bone-2">
            COBRA-WATCH scores exposed cameras on how vulnerable they are and whether their feed is
            still real.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href={ROUTES.console} className={buttonVariants({ size: 'lg' })}>
              {CTA_CONSOLE_LABEL}
            </Link>
            <Link
              href={ROUTES.research}
              className={cn(buttonVariants({ variant: 'link', size: 'lg' }), 'group')}
            >
              Read the research
              <ArrowRight
                aria-hidden
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
        <div
          data-stage="hero"
          className="bleed-right-lg relative h-[60vh] min-h-80 border border-line lg:col-span-7 lg:border-r-0 lg:h-[min(80dvh,56rem)]"
        >
          <HeroStage />
          <Viewfinder inset="inset-5 md:inset-8" />
        </div>
      </div>
    </section>
  );
}
