import { cn } from '@/lib/utils';

/**
 * Four corner brackets, like a camera viewfinder, laid over a stage or a feed. Decorative only: it adds no text and
 * ignores the pointer. The parent must be positioned.
 */
export function Viewfinder({
  className,
  inset = 'inset-3',
  tone = 'muted',
}: {
  className?: string;
  /** Tailwind inset class for the bracket frame. */
  inset?: string;
  tone?: 'muted' | 'signal';
}) {
  const line = tone === 'signal' ? 'border-signal' : 'border-bone-2/50';
  const corner = cn('absolute size-4', line);
  return (
    <span aria-hidden className={cn('pointer-events-none absolute', inset, className)}>
      <span className={cn(corner, 'left-0 top-0 border-l border-t')} />
      <span className={cn(corner, 'right-0 top-0 border-r border-t')} />
      <span className={cn(corner, 'bottom-0 left-0 border-b border-l')} />
      <span className={cn(corner, 'bottom-0 right-0 border-b border-r')} />
    </span>
  );
}
