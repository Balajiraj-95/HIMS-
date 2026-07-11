import { SectionLanding } from '../../components/ui';
import { STOCK_COUNTS, STOCK_MOVEMENTS } from '../../data/mockData';

export default function StockAdjustmentLanding() {
  return (
    <SectionLanding
      title="Stock Adjustment"
      subtitle="Scheduled physical counts and ad-hoc stock movement corrections."
      kpis={[
        { label: 'Counts In Progress', value: STOCK_COUNTS.filter((c) => c.status === 'In Progress').length, tone: 'warn' },
        { label: 'Pending Variance Approval', value: STOCK_COUNTS.filter((c) => c.status === 'Completed').length, tone: 'warn' },
        { label: 'Movements (30d)', value: STOCK_MOVEMENTS.length },
      ]}
      cards={[
        { icon: '🔢', title: 'Physical Stock Count', desc: 'Scheduled cycle counts with system-vs-counted variance and approval workflow.', meta: `${STOCK_COUNTS.length} count sheets`, to: '/stock-adjustment/physical-count' },
        { icon: '↕', title: 'Stock Movement', desc: 'Manual adjustment entries for damage, breakage and correction with approvals.', meta: `${STOCK_MOVEMENTS.length} movements`, to: '/stock-adjustment/stock-movement' },
      ]}
    />
  );
}
