import { FeedCanvas } from '@/components/lab/feed-canvas';
import { Section } from '@/components/layout/section';
import { HoodGauge } from '@/components/ui/hood-gauge';
import { SourceNote } from '@/components/ui/source-note';
import { Viewfinder } from '@/components/ui/viewfinder';
import { facts } from '@/lib/content/facts.generated';
import { manualFacts } from '@/lib/content/facts.manual';
import { fuse } from '@/lib/scoring/gate';
import { cn } from '@/lib/utils';

/** Two cameras that read the same to a banner scanner. The scores below are computed with the scoring port, not typed. */
const BANNER = [
  ['Product', 'ExampleCam 2000'],
  ['Server', 'example-httpd'],
  ['Firmware', '1.0.0'],
  ['Ports', '80, 554'],
] as const;

const T_CVE_DEMO = 100;

const LIVE = fuse({
  tCve: T_CVE_DEMO,
  drift: 0,
  freeze: false,
  qualityDrift: 0,
  specMismatch: false,
  tier2: true,
});
const FROZEN = fuse({
  tCve: T_CVE_DEMO,
  drift: 0,
  freeze: true,
  qualityDrift: 0,
  specMismatch: false,
  tier2: true,
});
const FROZEN_FRAMES = manualFacts['const.tier2.freeze'].value.consecutive_frames;

function Camera({
  title,
  frozen,
  result,
  status,
}: {
  title: string;
  frozen: boolean;
  result: typeof LIVE;
  status: string;
}) {
  const low = result.tier === 'low_trust';
  return (
    <article className="flex flex-col gap-6 p-5 md:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
        <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
        <p
          className={cn(
            'num flex items-center gap-2 text-xs tracking-[0.12em] uppercase',
            frozen ? 'text-signal' : 'text-bone-2',
          )}
        >
          <span
            aria-hidden
            className={cn('size-1.5 rounded-full', frozen ? 'bg-signal' : 'animate-pulse bg-bone')}
          />
          {status}
        </p>
      </div>
      <div className="relative">
        <FeedCanvas
          frozen={frozen}
          label={`Feed of the ${title.toLowerCase()}: ${frozen ? 'frozen' : 'moving'}`}
        />
        <Viewfinder tone={frozen ? 'signal' : 'muted'} />
      </div>
      <dl className="flex flex-col gap-1.5 font-mono text-sm">
        {BANNER.map(([k, v]) => (
          <div key={k} className="flex items-baseline gap-3">
            <dt className="flex flex-1 items-baseline gap-3 text-bone-2 after:h-0 after:flex-1 after:border-b after:border-dotted after:border-line-strong after:content-['']">
              {k}
            </dt>
            <dd className="text-bone">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-auto flex items-end justify-between gap-4 border-t border-line pt-6">
        <dl className="flex gap-10">
          <div className="flex flex-col gap-1">
            <dt className="text-xs text-bone-2">CVE-only score</dt>
            <dd className="num text-4xl leading-none tracking-tight text-bone-2">{T_CVE_DEMO}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-xs text-bone-2">IG-DCTF score</dt>
            <dd
              className={cn(
                'num text-4xl leading-none tracking-tight',
                low ? 'text-signal' : 'text-bone',
              )}
            >
              {result.final}
            </dd>
          </div>
        </dl>
        <HoodGauge gate={result.gate.multiplier} trust={result.final} size={88} />
      </div>
    </article>
  );
}

/**
 * "The blind spot" (FRONTEND_SPEC.md section 7.3): one ruled sheet split in two, so the cameras read as a side by side
 * comparison rather than two cards; stacked below 768.
 */
export function TwinCameras() {
  return (
    <Section id="blind-spot" index={1} title="The blind spot">
      <div className="grid divide-y divide-line-strong rounded-panel border border-line-strong bg-ink-1 md:grid-cols-2 md:divide-x md:divide-y-0">
        <Camera title="Live feed" frozen={false} result={LIVE} status="Frames are changing" />
        <Camera
          title="Frozen feed"
          frozen
          result={FROZEN}
          status={`${FROZEN_FRAMES} identical frames`}
        />
      </div>
      <p className="measure mt-5 text-sm text-bone-2">
        Illustration of the genuine_live and freeze_loop_attack categories (results, section 5). The
        decoy has the same banner and a clean CVE record.
        <SourceNote fact={facts['res.t2.end2end']} />
      </p>
    </Section>
  );
}
