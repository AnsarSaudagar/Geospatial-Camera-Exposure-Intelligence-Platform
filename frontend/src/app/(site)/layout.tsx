import { Grain } from '@/components/brand/grain';
import { SiteFooter } from '@/components/layout/site-footer';
import { SiteNav } from '@/components/layout/site-nav';

/**
 * Marketing and reference pages. The console gets its own layout without the grain (FRONTEND_SPEC.md section 5.3).
 * `site-skin` swaps the radius tokens for squarer corners on these pages only (styles/tokens.css).
 */
export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="site-skin">
      <SiteNav />
      {children}
      <SiteFooter />
      <Grain />
    </div>
  );
}
