import { useState } from 'react';
import { PageHead, KpiCard, Panel, DataTable, Button, Badge, StatusBadge, KVGrid, FormGrid, FormField, SectionDivider, inputClass } from '../../components/ui';
import { useUI } from '../../context/UIContext';
import { PURCHASE_REQS as INITIAL_PRS, STORES, ITEMS } from '../../data/mockData';
import { fmtDate, uid, TODAY } from '../../utils/format';
import Layout from '../../../../Layout/Layout';

function priorityTone(p) {
  return p === 'Urgent' ? 'critical' : p === 'High' ? 'warning' : 'neutral';
}

export default function PurchaseRequisition() {
  const { openModal, closeModal, openDrawer, closeDrawer, toast } = useUI();
  const [prs, setPrs] = useState(INITIAL_PRS);

  function updatePR(id, status) {
    setPrs((list) => list.map((p) => (p.id === id ? { ...p, status } : p)));
    toast(status === 'Converted to PO' ? 'Requisition converted — draft PO created' : `Requisition ${status.toLowerCase()}`);
    closeDrawer();
  }

  function openPRDrawer(pr) {
    const actions = pr.status === 'Pending Approval' ? (
      <>
        <div className="my-4 h-px bg-border-soft" />
        <div className="flex gap-2">
          <Button variant="primary" size="sm" onClick={() => updatePR(pr.id, 'Approved')}>Approve</Button>
          <Button variant="danger" size="sm" onClick={() => updatePR(pr.id, 'Rejected')}>Reject</Button>
        </div>
      </>
    ) : pr.status === 'Approved' ? (
      <>
        <div className="my-4 h-px bg-border-soft" />
        <Button variant="accent" size="sm" onClick={() => updatePR(pr.id, 'Converted to PO')}>Convert to Purchase Order</Button>
      </>
    ) : null;

    openDrawer({
      eyebrow: 'Purchase Requisition',
      title: pr.no,
      subMono: `${pr.store} · ${fmtDate(pr.date)}`,
      tabs: {
        Overview: (
          <div>
            <KVGrid pairs={[
              ['Status', <StatusBadge status={pr.status} />],
              ['Priority', <Badge tone={priorityTone(pr.priority)}>{pr.priority}</Badge>],
              ['Requested By', pr.requestedBy],
              ['Store', pr.store],
              ['Date Raised', fmtDate(pr.date)],
              ['Line Items', pr.lines.length],
            ]} />
            <div className="mt-5 text-[11px] font-extrabold uppercase tracking-wide text-faint">Requested Items</div>
            <div className="mt-2.5">
              <DataTable
                columns={[
                  { key: 'item', label: 'Item' },
                  { key: 'code', label: 'Code', render: (r) => <span className="mono">{r.code}</span> },
                  { key: 'qty', label: 'Qty', align: 'right' },
                  { key: 'uom', label: 'UOM' },
                ]}
                rows={pr.lines}
                pageSize={10}
              />
            </div>
            {actions}
          </div>
        ),
      },
    });
  }

  function addPRModal() {
    let storeVal = STORES[0].name;
    let priorityVal = 'Normal';
    let itemVal = ITEMS[0].name;
    let qtyVal = 100;
    openModal({
      title: 'New Purchase Requisition',
      subtitle: 'Procurement · raise a store request',
      body: (
        <FormGrid>
          <FormField label="Store">
            <select className={inputClass} defaultValue={storeVal} onChange={(e) => (storeVal = e.target.value)}>
              {STORES.map((s) => <option key={s.code}>{s.name}</option>)}
            </select>
          </FormField>
          <FormField label="Priority">
            <select className={inputClass} defaultValue={priorityVal} onChange={(e) => (priorityVal = e.target.value)}>
              {['Normal', 'High', 'Urgent'].map((p) => <option key={p}>{p}</option>)}
            </select>
          </FormField>
          <FormField label="Item" full>
            <select className={inputClass} defaultValue={itemVal} onChange={(e) => (itemVal = e.target.value)}>
              {ITEMS.map((i) => <option key={i.id}>{i.name}</option>)}
            </select>
          </FormField>
          <FormField label="Quantity">
            <input type="number" className={inputClass} defaultValue={qtyVal} onChange={(e) => (qtyVal = +e.target.value)} />
          </FormField>
          <FormField label="Justification">
            <input className={inputClass} placeholder="Reason for request (optional)" />
          </FormField>
          <div className="col-span-full text-[10.5px] text-faint">Additional line items can be added after creation from the requisition detail view.</div>
        </FormGrid>
      ),
      footer: (
        <>
          <Button onClick={closeModal}>Cancel</Button>
          <Button
            variant="primary"
            onClick={() => {
              const item = ITEMS.find((i) => i.name === itemVal);
              const pr = {
                id: prs.length + 1,
                no: uid('PR-2026', 200 + prs.length + 1),
                requestedBy: 'S. Khanna',
                store: storeVal,
                date: TODAY,
                priority: priorityVal,
                status: 'Pending Approval',
                lines: [{ item: item.name, code: item.code, qty: qtyVal, uom: item.uom }],
              };
              setPrs((list) => [pr, ...list]);
              closeModal();
              toast(`Requisition ${pr.no} submitted for approval`);
            }}
          >
            Submit for Approval
          </Button>
        </>
      ),
    });
  }

  const cols = [
    { key: 'no', label: 'PR No.', render: (r) => <span className="mono font-bold text-ink">{r.no}</span> },
    { key: 'store', label: 'Store' },
    { key: 'requestedBy', label: 'Requested By' },
    { key: 'date', label: 'Date', render: (r) => fmtDate(r.date) },
    { key: 'lines', label: 'Items', align: 'right', render: (r) => r.lines.length },
    { key: 'priority', label: 'Priority', render: (r) => <Badge tone={priorityTone(r.priority)}>{r.priority}</Badge> },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
  ];

  return (
    <Layout>
    <div>
      <PageHead
        title="Purchase Requisition"
        subtitle="Internal stock requests raised by stores, pending review and approval."
        actions={<Button variant="primary" onClick={addPRModal}>＋ New Requisition</Button>}
      />
      <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <KpiCard label="Pending Approval" value={prs.filter((p) => p.status === 'Pending Approval').length} tone="warn" />
        <KpiCard label="Approved" value={prs.filter((p) => p.status === 'Approved').length} tone="up" />
        <KpiCard label="Converted to PO" value={prs.filter((p) => p.status === 'Converted to PO').length} />
        <KpiCard label="Rejected" value={prs.filter((p) => p.status === 'Rejected').length} tone="down" />
      </div>
      <Panel title="All Requisitions" flush>
        <DataTable columns={cols} rows={prs} pageSize={12} searchable searchPlaceholder="Search requisitions…" onRowClick={openPRDrawer} />
      </Panel>
    </div>
    </Layout>
  );
}
