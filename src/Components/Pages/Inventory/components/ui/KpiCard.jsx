const BAR_COLOR = {
  up: 'bg-success',
  down: 'bg-critical',
  flat: 'bg-faint',
  warn: 'bg-warning',
};

const TEXT_COLOR = {
  up: 'text-success',
  down: 'text-critical',
  flat: 'text-muted',
  warn: 'text-warning',
};

const ARROW = { up: '▲', down: '▼', flat: '●', warn: '▲' };

export default function KpiCard({ label, value, delta, tone }) {
  return (
    <div className="relative overflow-hidden rounded-[10px] border border-border bg-white p-4">
      <div className={`absolute left-0 top-0 bottom-0 w-1 ${BAR_COLOR[tone] || 'bg-primary'}`} />
      <div className="text-[11px] font-semibold uppercase tracking-wide text-muted">{label}</div>
      <div className="mt-1.5 text-2xl font-extrabold tracking-tight text-ink">{value}</div>
      {delta ? (
        <div className={`mt-1 flex items-center gap-1 text-[11.5px] ${TEXT_COLOR[tone] || 'text-muted'}`}>
          <span>{ARROW[tone] || '●'}</span>
          <span>{delta}</span>
        </div>
      ) : null}
    </div>
  );
}
