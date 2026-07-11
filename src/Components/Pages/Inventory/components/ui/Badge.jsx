import { toneForStatus } from '../../utils/format';

const TONE_CLASSES = {
  success: 'bg-success-bg text-success',
  warning: 'bg-warning-bg text-warning',
  critical: 'bg-critical-bg text-critical',
  info: 'bg-accent-light text-accent',
  neutral: 'bg-[#EEF0F3] text-muted',
  primary: 'bg-primary-light text-primary',
};

export default function Badge({ tone = 'neutral', children }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold whitespace-nowrap ${TONE_CLASSES[tone] || TONE_CLASSES.neutral}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {children}
    </span>
  );
}

export function StatusBadge({ status }) {
  return <Badge tone={toneForStatus(status)}>{status}</Badge>;
}
