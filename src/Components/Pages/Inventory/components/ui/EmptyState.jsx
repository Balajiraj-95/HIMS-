export default function EmptyState({ icon = '▦', title = 'No records found', desc = 'Try adjusting your filters or add a new record.' }) {
  return (
    <div className="px-5 py-14 text-center text-muted">
      <div className="mb-2.5 text-3xl opacity-50">{icon}</div>
      <div className="mb-1 font-bold text-ink-soft">{title}</div>
      <div className="text-[13px]">{desc}</div>
    </div>
  );
}
