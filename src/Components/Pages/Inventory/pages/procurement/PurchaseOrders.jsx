import { useState } from 'react';
import { PageHead, KpiCard, Panel, DataTable, Button, StatusBadge, KVGrid, Timeline, FormGrid, FormField, inputClass } from '../../components/ui';
import { useUI } from '../../context/UIContext';
import { PURCHASE_ORDERS as INITIAL_POS, SUPPLIERS, ITEMS, GRNS as INITIAL_GRNS } from '../../data/mockData';
import { fmtDate, money, uid, addDays, rand, TODAY } from '../../utils/format';
import Layout from '../../../../Layout/Layout';

const STEPS = ['Draft', 'Sent to Supplier', 'Partially Received', 'Received', 'Closed'];

export default function PurchaseOrders() {
  const { openModal, closeModal, openDrawer, closeDrawer, toast } = useUI();
  const [pos, setPos] = useState(INITIAL_POS);

  function receivePO(po) {
    setPos((list) => list.map((p) => (p.id === po.id ? { ...p, status: 'Received' } : p)));
    const grn = {
      id: INITIAL_GRNS.length + 1, no: uid('GRN-2026', 300 + INITIAL_GRNS.length + 1), poNo: po.no, supplier: po.supplier,
      receivedDate: TODAY, receivedBy: 'S. Khanna', status: 'Pending QC',
      lines: po.lines.map((l) => ({ ...l, batchNo: uid('B26', rand(1, 200)), expiry: addDays(TODAY, rand(120, 700)) })),
    };
    INITIAL_GRNS.unshift(grn);
    toast(`GRN ${grn.no} created from PO ${po.no}`);
    closeDrawer();
  }

  function openPODrawer(po) {
    const curIdx = po.status === 'Cancelled' ? -1 : STEPS.indexOf(po.status);
    openDrawer({
      eyebrow: 'Purchase Order',
      title: po.no,
      subMono: `${po.supplier} · ${fmtDate(po.orderDate)}`,
      tabs: {
        Overview: (
          <div>
            <KVGrid pairs={[
              ['Status', <StatusBadge status={po.status} />],
              ['Supplier', po.supplier],
              ['Order Date', fmtDate(po.orderDate)],
              ['Expected Delivery', fmtDate(po.expectedDelivery)],
              ['Total Value', money(po.total)],
              ['Line Items', po.lines.length],
            ]} />
            <div className="mt-5 text-[11px] font-extrabold uppercase tracking-wide text-faint">Order Progress</div>
            <div className="mt-3">
              {po.status === 'Cancelled' ? (
                <Timeline items={[{ title: 'Order Cancelled', meta: '', muted: false }]} />
              ) : (
                <Timeline
                  items={STEPS.map((s, i) => ({ title: s, meta: i <= curIdx ? 'Completed' : 'Pending', muted: i > curIdx }))}
                />
              )}
            </div>
            {po.status === 'Sent to Supplier' && (
              <>
                <div className="my-4 h-px bg-border-soft" />
                <Button variant="accent" size="sm" onClick={() => receivePO(po)}>Mark as Received (create GRN)</Button>
              </>
            )}
          </div>
        ),
        'Line Items': (
          <DataTable
            columns={[
              { key: 'item', label: 'Item' },
              { key: 'code', label: 'Code', render: (r) => <span className="mono">{r.code}</span> },
              { key: 'qty', label: 'Ordered', align: 'right' },
              { key: 'received', label: 'Received', align: 'right' },
              { key: 'rate', label: 'Rate', align: 'right', render: (r) => money(r.rate) },
              { key: 'amount', label: 'Amount', align: 'right', render: (r) => money(r.amount) },
            ]}
            rows={po.lines}
            pageSize={20}
          />
        ),
      },
    });
  }

  function addPOModal() {
    let supplierVal = SUPPLIERS[0].name;
    let dateVal = addDays(TODAY, 10).toISOString().slice(0, 10);
    let itemVal = ITEMS[0].name;
    let qtyVal = 200;
    openModal({
      title: 'Create Purchase Order',
      subtitle: 'Procurement · issue an order to a supplier',
      body: (
        <FormGrid>
          <FormField label="Supplier" full>
            <select className={inputClass} defaultValue={supplierVal} onChange={(e) => (supplierVal = e.target.value)}>
              {SUPPLIERS.map((s) => <option key={s.id}>{s.name}</option>)}
            </select>
          </FormField>
          <FormField label="Expected Delivery">
            <input type="date" className={inputClass} defaultValue={dateVal} onChange={(e) => (dateVal = e.target.value)} />
          </FormField>
          <FormField label="Item">
            <select className={inputClass} defaultValue={itemVal} onChange={(e) => (itemVal = e.target.value)}>
              {ITEMS.map((i) => <option key={i.id}>{i.name}</option>)}
            </select>
          </FormField>
          <FormField label="Quantity">
            <input type="number" className={inputClass} defaultValue={qtyVal} onChange={(e) => (qtyVal = +e.target.value)} />
          </FormField>
        </FormGrid>
      ),
      footer: (
        <>
          <Button onClick={closeModal}>Cancel</Button>
          <Button
            variant="primary"
            onClick={() => {
              const item = ITEMS.find((i) => i.name === itemVal);
              const po = {
                id: pos.length + 1, no: uid('PO-2026', 140 + pos.length + 1),
                supplier: supplierVal, orderDate: TODAY,
                expectedDelivery: new Date(dateVal), total: qtyVal * item.unitCost, status: 'Sent to Supplier',
                lines: [{ item: item.name, code: item.code, qty: qtyVal, rate: item.unitCost, amount: qtyVal * item.unitCost, received: 0 }],
              };
              setPos((list) => [po, ...list]);
              closeModal();
              toast(`Purchase Order ${po.no} sent to supplier`);
            }}
          >
            Create & Send
          </Button>
        </>
      ),
    });
  }

  const cols = [
    { key: 'no', label: 'PO No.', render: (r) => <span className="mono font-bold text-ink">{r.no}</span> },
    { key: 'supplier', label: 'Supplier' },
    { key: 'orderDate', label: 'Order Date', render: (r) => fmtDate(r.orderDate) },
    { key: 'expectedDelivery', label: 'Expected', render: (r) => fmtDate(r.expectedDelivery) },
    { key: 'total', label: 'Total Value', align: 'right', render: (r) => money(r.total) },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
  ];

  return (
    <Layout>
    <div>
      <PageHead
        title="Purchase Orders"
        subtitle="Confirmed orders issued to suppliers with delivery and value tracking."
        actions={<Button variant="primary" onClick={addPOModal}>＋ Create PO</Button>}
      />
      <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <KpiCard label="Open Value" value={money(pos.filter((p) => !['Closed', 'Cancelled'].includes(p.status)).reduce((a, p) => a + p.total, 0))} />
        <KpiCard label="Sent to Supplier" value={pos.filter((p) => p.status === 'Sent to Supplier').length} />
        <KpiCard label="Partially Received" value={pos.filter((p) => p.status === 'Partially Received').length} tone="warn" />
        <KpiCard label="Closed" value={pos.filter((p) => p.status === 'Closed').length} />
      </div>
      <Panel title="All Purchase Orders" flush>
        <DataTable columns={cols} rows={pos} pageSize={12} searchable searchPlaceholder="Search POs, suppliers…" onRowClick={openPODrawer} />
      </Panel>
    </div>
    </Layout>
  );
}
