import { useState } from 'react';
import { PageHead, KpiCard, Panel, DataTable, Button, StatusBadge } from '../../components/ui';
import { useUI } from '../../context/UIContext';
import { REORDER_SUGGESTIONS as INITIAL_SUGGESTIONS, ITEMS, PURCHASE_REQS } from '../../data/mockData';
import { money, uid, TODAY } from '../../utils/format';
import Layout from '../../../../Layout/Layout';

export default function ReorderManagement() {
  const { toast } = useUI();
  const [suggestions, setSuggestions] = useState(INITIAL_SUGGESTIONS);

  const pending = suggestions.filter((r) => r.status === 'Pending');

  function generateAllPR() {
    if (!pending.length) {
      toast('No pending reorder items');
      return;
    }
    setSuggestions((list) => list.map((r) => (r.status === 'Pending' ? { ...r, status: 'PR Raised' } : r)));
    const pr = {
      id: PURCHASE_REQS.length + 1,
      no: uid('PR-2026', 200 + PURCHASE_REQS.length + 1),
      requestedBy: 'System (Auto-Reorder)',
      store: 'Multiple Stores',
      date: TODAY,
      priority: 'High',
      status: 'Pending Approval',
      lines: pending.map((r) => ({ item: r.item, code: r.code, qty: r.reorderQty, uom: (ITEMS.find((i) => i.code === r.code) || {}).uom || 'unit' })),
    };
    PURCHASE_REQS.unshift(pr);
    toast(`Requisition ${pr.no} generated for ${pending.length} item(s)`);
  }

  const estValue = pending.reduce((a, r) => {
    const it = ITEMS.find((i) => i.code === r.code);
    return a + (it ? it.unitCost * r.reorderQty : 0);
  }, 0);

  const cols = [
    { key: 'item', label: 'Item', render: (r) => (
      <>
        <span className="font-bold text-ink">{r.item}</span>
        <div className="mono text-[11px] text-faint">{r.code}</div>
      </>
    ) },
    { key: 'store', label: 'Store' },
    { key: 'current', label: 'On Hand', align: 'right' },
    { key: 'reorderLevel', label: 'Reorder Level', align: 'right' },
    { key: 'reorderQty', label: 'Suggested Order Qty', align: 'right' },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status === 'Pending' ? 'Pending' : 'OK'} /> },
  ];

  return (
    <Layout>
    <div>
      <PageHead
        title="Reorder Management"
        subtitle="Items at or below reorder level across all stores, ready for requisition."
        actions={<Button variant="primary" onClick={generateAllPR}>⚡ Generate PRs for All Pending</Button>}
      />
      <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <KpiCard label="Pending Reorder" value={pending.length} tone="warn" />
        <KpiCard label="Total Monitored SKUs" value={suggestions.length} />
        <KpiCard label="Est. Reorder Value" value={money(estValue)} />
      </div>
      <Panel title="Reorder Suggestions" flush>
        <DataTable columns={cols} rows={suggestions} pageSize={14} searchable searchPlaceholder="Search items…" />
      </Panel>
    </div>
    </Layout>
  );
}
