import Layout from '../../../../Layout/Layout';
import { PageHead, Panel, LandingCard, DataTable, BarChart, Button, StatusBadge, Badge } from '../../components/ui';
import { useUI } from '../../context/UIContext';
import {
  STORES, CURRENT_STOCK, BATCHES, SUPPLIERS, ITEMS, PURCHASE_ORDERS,
  STOCK_LEDGER, STOCK_COUNTS, DISPENSING, seedShuffle,
} from '../../data/mockData';
import { fmtDate, money, rand, TODAY } from '../../utils/format';

const REPORT_DEFS = [
  { id: 'stock-valuation', title: 'Stock Valuation Report', desc: 'Total inventory value by store, category and item as of today.', icon: '💰' },
  { id: 'expiry-report', title: 'Expiry Report', desc: 'Full listing of batches by days-to-expiry bucket.', icon: '⏳' },
  { id: 'consumption-analysis', title: 'Consumption Analysis', desc: 'Issue trends by item and store over the last 90 days.', icon: '📈' },
  { id: 'supplier-performance-rpt', title: 'Supplier Performance Report', desc: 'On-time delivery and quality metrics by supplier.', icon: '🏭' },
  { id: 'abc-analysis', title: 'ABC Analysis', desc: 'Items classified by consumption value contribution (A/B/C).', icon: '🔠' },
  { id: 'movement-analysis', title: 'Fast / Slow Moving Items', desc: 'Items ranked by turnover velocity.', icon: '⚡' },
  { id: 'ledger-report', title: 'Stock Ledger Report', desc: 'Filterable export of all stock transactions.', icon: '📜' },
  { id: 'purchase-analysis', title: 'Purchase Analysis', desc: 'Spend by supplier, category and month.', icon: '🧾' },
  { id: 'variance-report', title: 'Variance Report', desc: 'Physical count variances pending or approved.', icon: '🔢' },
];

export default function Reports() {
  const { openModal, closeModal, toast } = useUI();

  function openReportModal(id) {
    const def = REPORT_DEFS.find((r) => r.id === id);
    let body;

    if (id === 'stock-valuation') {
      const activeStores = STORES.filter((s) => s.status === 'Active');
      const byStore = activeStores.map((s) => ({ label: s.name.split(' ')[0], value: Math.round(CURRENT_STOCK.filter((c) => c.store === s.name).reduce((a, c) => a + c.value, 0) / 1000) }));
      body = (
        <>
          <BarChart data={byStore} />
          <div className="mt-3">
            <DataTable
              columns={[
                { key: 'store', label: 'Store' },
                { key: 'lines', label: 'Stock Lines', align: 'right' },
                { key: 'value', label: 'Value', align: 'right', render: (r) => money(r.value) },
              ]}
              rows={activeStores.map((s) => {
                const rows = CURRENT_STOCK.filter((c) => c.store === s.name);
                return { store: s.name, lines: rows.length, value: rows.reduce((a, c) => a + c.value, 0) };
              })}
              pageSize={10}
            />
          </div>
        </>
      );
    } else if (id === 'expiry-report') {
      body = (
        <DataTable
          columns={[
            { key: 'itemName', label: 'Item' },
            { key: 'no', label: 'Batch', render: (r) => <span className="mono">{r.no}</span> },
            { key: 'expDate', label: 'Expiry', render: (r) => fmtDate(r.expDate) },
            { key: 'qtyRemaining', label: 'Qty', align: 'right' },
            { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
          ]}
          rows={BATCHES.slice().sort((a, b) => a.expDate - b.expDate).slice(0, 15)}
          pageSize={15}
        />
      );
    } else if (id === 'supplier-performance-rpt') {
      body = (
        <DataTable
          columns={[
            { key: 'name', label: 'Supplier' },
            { key: 'onTime', label: 'On-Time %', align: 'right' },
            { key: 'rejection', label: 'Rejection %', align: 'right' },
            { key: 'rating', label: 'Rating', align: 'right', render: (r) => `★ ${r.rating}` },
          ]}
          rows={SUPPLIERS}
          pageSize={12}
        />
      );
    } else if (id === 'purchase-analysis') {
      const bySupplier = seedShuffle(SUPPLIERS).slice(0, 7).map((s) => ({ label: s.name.split(' ')[0], value: Math.round(PURCHASE_ORDERS.filter((p) => p.supplier === s.name).reduce((a, p) => a + p.total, 0) / 1000) }));
      body = (
        <>
          <BarChart data={bySupplier} />
          <div className="mt-2 text-center text-[11px] text-muted">Spend (₹'000) by supplier, current cycle</div>
        </>
      );
    } else if (id === 'abc-analysis') {
      const sorted = ITEMS.map((it) => ({ ...it, value: CURRENT_STOCK.filter((c) => c.itemId === it.id).reduce((a, c) => a + c.value, 0) })).sort((a, b) => b.value - a.value);
      const total = sorted.reduce((a, i) => a + i.value, 0) || 1;
      let cum = 0;
      const rows = sorted.slice(0, 15).map((it) => {
        cum += it.value;
        const pct = (cum / total) * 100;
        return { ...it, cls: pct <= 70 ? 'A' : pct <= 90 ? 'B' : 'C' };
      });
      body = (
        <DataTable
          columns={[
            { key: 'name', label: 'Item' },
            { key: 'value', label: 'Stock Value', align: 'right', render: (r) => money(r.value) },
            { key: 'cls', label: 'Class', render: (r) => <Badge tone={r.cls === 'A' ? 'success' : r.cls === 'B' ? 'warning' : 'neutral'}>{r.cls}</Badge> },
          ]}
          rows={rows}
          pageSize={15}
        />
      );
    } else if (id === 'movement-analysis') {
      const rows = seedShuffle(ITEMS).slice(0, 12).map((it) => ({ name: it.name, code: it.code, velocity: ['Fast Moving', 'Fast Moving', 'Medium', 'Slow Moving', 'Non-Moving'][rand(0, 4)] }));
      body = (
        <DataTable
          columns={[
            { key: 'name', label: 'Item' },
            { key: 'code', label: 'Code', render: (r) => <span className="mono">{r.code}</span> },
            { key: 'velocity', label: 'Classification', render: (r) => (
              <Badge tone={r.velocity === 'Fast Moving' ? 'success' : r.velocity === 'Medium' ? 'info' : r.velocity === 'Slow Moving' ? 'warning' : 'critical'}>{r.velocity}</Badge>
            ) },
          ]}
          rows={rows}
          pageSize={12}
        />
      );
    } else if (id === 'ledger-report') {
      body = (
        <DataTable
          columns={[
            { key: 'date', label: 'Date', render: (r) => fmtDate(r.date) },
            { key: 'item', label: 'Item' },
            { key: 'type', label: 'Type' },
            { key: 'balance', label: 'Balance', align: 'right' },
          ]}
          rows={STOCK_LEDGER.slice(0, 15)}
          pageSize={15}
        />
      );
    } else if (id === 'variance-report') {
      body = (
        <DataTable
          columns={[
            { key: 'no', label: 'Count Sheet', render: (r) => <span className="mono">{r.no}</span> },
            { key: 'store', label: 'Store' },
            { key: 'variance', label: 'Net Variance', align: 'right', render: (r) => r.lines.reduce((a, l) => a + l.variance, 0) },
            { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
          ]}
          rows={STOCK_COUNTS}
          pageSize={12}
        />
      );
    } else {
      body = (
        <DataTable
          columns={[
            { key: 'item', label: 'Item' },
            { key: 'store', label: 'Store' },
            { key: 'qty', label: 'Qty Issued (90d)', align: 'right' },
          ]}
          rows={DISPENSING.slice(0, 15).map((d) => ({ item: d.item, store: d.store, qty: rand(20, 400) }))}
          pageSize={15}
        />
      );
    }

    openModal({
      title: def.title,
      subtitle: `Report preview · generated ${fmtDate(TODAY)}`,
      wide: true,
      body: (
        <div>
          <div className="-mx-5 -mt-5 mb-4 flex items-center gap-2 border-b border-border-soft bg-surface-2 px-5 py-3">
            <select className="rounded-md border border-border bg-white px-2.5 py-1.5 text-[12.5px]">
              <option>Last 30 Days</option>
              <option>Last 90 Days</option>
              <option defaultValue>Current Cycle</option>
            </select>
            <select className="rounded-md border border-border bg-white px-2.5 py-1.5 text-[12.5px]">
              <option>All Stores</option>
              {STORES.map((s) => <option key={s.code}>{s.name}</option>)}
            </select>
            <div className="flex-1" />
          </div>
          {body}
        </div>
      ),
      footer: (
        <>
          <Button onClick={closeModal}>Close</Button>
          <Button onClick={() => toast('Report exported as PDF')}>⇩ Export PDF</Button>
          <Button variant="primary" onClick={() => toast('Report exported as Excel')}>⇩ Export Excel</Button>
        </>
      ),
    });
  }

  return (
    <Layout>
    <div>
      <PageHead title="Reports" subtitle="Operational and financial reports across the inventory module." />
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {REPORT_DEFS.map((r) => (
          <LandingCard key={r.id} icon={r.icon} title={r.title} desc={r.desc} meta="Open report" onClick={() => openReportModal(r.id)} />
        ))}
      </div>
    </div>
    </Layout>
  );
}
