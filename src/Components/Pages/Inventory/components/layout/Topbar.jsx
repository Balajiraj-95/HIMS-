import { useLocation } from 'react-router-dom';
import { findNavPath } from '../../nav/navConfig';

export default function Topbar({ onOpenMobileSidebar }) {
  const location = useLocation();
  const path = findNavPath(location.pathname);

  return (
    <header className="sticky top-0 z-20 flex h-[60px] flex-shrink-0 items-center gap-4 border-b border-border bg-white px-[22px]">
      <button
        onClick={onOpenMobileSidebar}
        className="flex h-8 w-8 items-center justify-center rounded-md border border-border text-ink-soft lg:hidden"
        aria-label="Open menu"
      >
        ☰
      </button>

      <div className="hidden items-center gap-1.5 text-[12.5px] text-muted sm:flex">
        <span className="text-faint">Inventory</span>
        <span className="text-faint">/</span>
        {path.map((p, i) => (
          <span key={p.id} className={i === path.length - 1 ? 'font-semibold text-ink' : ''}>
            {i > 0 && <span className="mr-1.5 text-faint">/</span>}
            {p.label}
          </span>
        ))}
      </div>

      <div className="ml-1 hidden max-w-[380px] flex-1 items-center gap-2 rounded-lg border border-border bg-surface-2 px-3 py-1.5 text-[13px] text-faint md:flex">
        🔍 <span>Search items, POs, batches, suppliers…</span>
      </div>

      <div className="ml-auto flex items-center gap-3.5">
        <div className="relative flex h-[34px] w-[34px] items-center justify-center rounded-md border border-border text-ink-soft" title="Alerts">
          🔔
          <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full border-[1.5px] border-white bg-critical" />
        </div>
        <div className="hidden h-[34px] w-[34px] items-center justify-center rounded-md border border-border text-ink-soft sm:flex" title="Help">
          ?
        </div>
        <div className="flex items-center gap-2 rounded-full border border-border py-1 pl-1 pr-2.5">
          <div className="flex h-[26px] w-[26px] items-center justify-center rounded-full bg-accent text-[11px] font-bold text-white">
            SK
          </div>
          <div className="hidden leading-tight sm:block">
            <div className="text-[12.5px] font-semibold text-ink">S. Khanna</div>
            <div className="text-[10.5px] text-muted">Store Manager</div>
          </div>
        </div>
      </div>
    </header>
  );
}
