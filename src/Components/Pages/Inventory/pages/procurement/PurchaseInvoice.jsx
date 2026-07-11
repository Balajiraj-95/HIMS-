import { useState } from 'react';
import { PageHead, KpiCard, Panel, DataTable, Button, StatusBadge, KVGrid } from '../../components/ui';
import { useUI } from '../../context/UIContext';
import { PURCHASE_INVOICES as INITIAL_INVOICES } from '../../data/mockData';
import { fmtDate, money, TODAY } from '../../utils/format';
import Layout from '../../../../Layout/Layout';

export default function PurchaseInvoice() {
  const { openDrawer, closeDrawer, toast } = useUI();
  const [invoices, setInvoices] = useState(INITIAL_INVOICES);

  function markPaid(id) {
    setInvoices((list) => list.map((i) => (i.id === id ? { ...i, paymentStatus: 'Paid' } : i)));
    toast('Invoice marked as paid');
    closeDrawer();
  }

  function openInvoiceDrawer(inv) {
    const overdue = inv.paymentStatus !== 'Paid' && inv.dueDate < TODAY;
    openDrawer({
      eyebrow: 'Purchase Invoice',
      title: inv.no,
      subMono: inv.supplier,
      tabs: {
        Overview: (
          <div>
            <KVGrid pairs={[
              ['Payment Status', <StatusBadge status={inv.paymentStatus} />],
              ['GRN Reference', <span className="mono">{inv.grnRef}</span>],
              ['Invoice Date', fmtDate(inv.date)],
              ['Due Date', fmtDate(inv.dueDate)],
              ['Amount', money(inv.amount)],
              ['Overdue', overdue ? <StatusBadge status="Rejected" /> : 'No'],
            ]} />
            {inv.paymentStatus !== 'Paid' && (
              <>
                <div className="my-4 h-px bg-border-soft" />
                <Button variant="primary" size="sm" onClick={() => markPaid(inv.id)}>Mark as Paid</Button>
              </>
            )}
          </div>
        ),
      },
    });
  }

  const cols = [
    { key: 'no', label: 'Invoice No.', render: (r) => <span className="mono font-bold text-ink">{r.no}</span> },
    { key: 'supplier', label: 'Supplier' },
    { key: 'grnRef', label: 'GRN Ref.', render: (r) => <span className="mono">{r.grnRef}</span> },
    { key: 'date', label: 'Invoice Date', render: (r) => fmtDate(r.date) },
    { key: 'amount', label: 'Amount', align: 'right', render: (r) => money(r.amount) },
    { key: 'dueDate', label: 'Due Date', render: (r) => fmtDate(r.dueDate) },
    { key: 'paymentStatus', label: 'Payment', render: (r) => <StatusBadge status={r.paymentStatus} /> },
  ];

  return (
    <Layout>
    <div>
      <PageHead
        title="Purchase Invoice"
        subtitle="Supplier invoices matched against goods receipts, with payment tracking."
        actions={<Button>⇩ Export Ledger</Button>}
      />
      <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <KpiCard label="Total Outstanding" value={money(invoices.filter((i) => i.paymentStatus !== 'Paid').reduce((a, i) => a + i.amount, 0))} tone="down" />
        <KpiCard label="Overdue" value={invoices.filter((i) => i.paymentStatus !== 'Paid' && i.dueDate < TODAY).length} tone="down" />
        <KpiCard label="Paid This Month" value={invoices.filter((i) => i.paymentStatus === 'Paid').length} tone="up" />
      </div>
      <Panel title="All Invoices" flush>
        <DataTable columns={cols} rows={invoices} pageSize={12} searchable searchPlaceholder="Search invoices…" onRowClick={openInvoiceDrawer} />
      </Panel>
    </div>
    </Layout>
  );
}
