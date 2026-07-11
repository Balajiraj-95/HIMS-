// pairs: [[label, value]]
export default function KVGrid({ pairs }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-[18px] gap-y-3.5 gap-x-[18px]">
      {pairs.map(([k, v], i) => (
        <div key={i}>
          <div className="text-[10.5px] font-bold uppercase tracking-wide text-faint mb-0.5">{k}</div>
          <div className="text-[13px] font-semibold text-ink">{v}</div>
        </div>
      ))}
    </div>
  );
}
