import { useNavigate } from 'react-router-dom';

export default function LandingCard({ icon, title, desc, meta, to, onClick }) {
  const navigate = useNavigate();
  return (
    <div
      onClick={onClick || (() => to && navigate(to))}
      className="cursor-pointer rounded-[10px] border border-border bg-white p-[18px] transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-sm"
    >
      <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-primary-light text-base text-primary">
        {icon}
      </div>
      <div className="mb-1 text-[14px] font-bold text-ink">{title}</div>
      <div className="text-[12px] leading-relaxed text-muted">{desc}</div>
      {meta ? <div className="mt-2.5 text-[11px] font-semibold text-accent">{meta} →</div> : null}
    </div>
  );
}
