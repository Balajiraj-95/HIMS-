import Layout from '../../../../Layout/Layout';
import { PageHead, Panel, DataTable, Badge, Button } from '../../components/ui';
import { useUI } from '../../context/UIContext';
import { STOCK_MOVEMENTS } from '../../data/mockData';
import { fmtDate } from '../../utils/format';

export default function StockMovement() {
  const { toast } = useUI();

  const cols = [
    { key: 'no', label: 'Movement No.', render: (r) => <span className="mono font-bold text-ink">{r.no}</span> },
    { key: 'type', label: 'Type', render: (r) => <Badge tone={r.type.includes('In') ? 'success' : 'critical'}>{r.type}</Badge> },
    { key: 'item', label: 'Item' },
    { key: 'store', label: 'Store' },
    { key: 'qty', label: 'Qty', align: 'right' },
    { key: 'reason', label: 'Reason' },
    { key: 'approvedBy', label: 'Approved By' },
    { key: 'date', label: 'Date', render: (r) => fmtDate(r.date) },
  ];

  return (
    <Layout>
    <div>
      <PageHead
        title="Stock Movement"
        subtitle="Manual stock adjustments for damage, breakage, and correction entries."
        actions={<Button variant="primary" onClick={() => toast('Movement entry created')}>＋ New Movement</Button>}
      />
      <Panel title="All Movements" flush>
        <DataTable columns={cols} rows={STOCK_MOVEMENTS} pageSize={12} searchable searchPlaceholder="Search movements…" />
      </Panel>
    </div>
    </Layout>
  );
}
