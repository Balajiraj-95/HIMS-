import { useState } from 'react';
import { PageHead, Panel, DataTable, Button, StatusBadge, KVGrid } from '../../components/ui';
import { useUI } from '../../context/UIContext';
import { RETURNS_TO_SUPPLIER as INITIAL_RTS } from '../../data/mockData';
import { fmtDate } from '../../utils/format';
import Layout from '../../../../Layout/Layout';

export default function ReturnToSupplier() {
  const { openDrawer, closeDrawer, toast } = useUI();
  const [returns, setReturns] = useState(INITIAL_RTS);

  function sendToSupplier(id) {
    setReturns((list) => list.map((r) => (r.id === id ? { ...r, status: 'Sent to Supplier' } : r)));
    toast('Return dispatched to supplier');
    closeDrawer();
  }

  function openDrawerFor(r) {
    openDrawer({
      eyebrow: 'Return To Supplier',
      title: r.no,
      subMono: r.supplier,
      tabs: {
        Overview: (
          <div>
            <KVGrid pairs={[
              ['Status', <StatusBadge status={r.status} />],
              ['Supplier', r.supplier],
              ['PO Reference', <span className="mono">{r.poRef}</span>],
              ['Item', r.item],
              ['Batch', <span className="mono">{r.batchNo}</span>],
              ['Quantity', r.qty],
              ['Reason', r.reason],
              ['Date', fmtDate(r.date)],
            ]} />
            {r.status === 'Draft' && (
              <>
                <div className="my-4 h-px bg-border-soft" />
                <Button variant="primary" size="sm" onClick={() => sendToSupplier(r.id)}>Send to Supplier</Button>
              </>
            )}
          </div>
        ),
      },
    });
  }

  const cols = [
    { key: 'no', label: 'Return No.', render: (r) => <span className="mono font-bold text-ink">{r.no}</span> },
    { key: 'supplier', label: 'Supplier' },
    { key: 'poRef', label: 'PO Ref.', render: (r) => <span className="mono">{r.poRef}</span> },
    { key: 'item', label: 'Item' },
    { key: 'qty', label: 'Qty', align: 'right' },
    { key: 'reason', label: 'Reason' },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
  ];

  return (
    <Layout>
    <div>
      <PageHead
        title="Return To Supplier"
        subtitle="Expired, damaged or recalled stock returned to suppliers for credit."
        actions={<Button variant="primary" onClick={() => toast('Return to supplier drafted')}>＋ New Return</Button>}
      />
      <Panel title="Supplier Returns" flush>
        <DataTable columns={cols} rows={returns} pageSize={12} searchable searchPlaceholder="Search returns…" onRowClick={openDrawerFor} />
      </Panel>
    </div>
    </Layout>
  );
}
