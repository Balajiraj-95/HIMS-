import { useNavigate } from 'react-router-dom';
import { PageHead, KpiCard, Panel, BarChart, DataTable, Timeline, Button, StatusBadge } from './components/ui';
import {
  ITEMS, CATEGORIES, CURRENT_STOCK, REORDER_SUGGESTIONS, BATCHES,
  PURCHASE_ORDERS, GRNS, STOCK_LEDGER,
} from './data/mockData';
import { TODAY, daysBetween, fmtDate, money } from './utils/format';
import Layout from '../../Layout/Layout';

export default function Inventory() {
  const navigate = useNavigate();

  const totalSkus = ITEMS.filter((i) => i.status === 'Active').length;
  const stockValue = CURRENT_STOCK.reduce((a, s) => a + s.value, 0);
  const lowStock = REORDER_SUGGESTIONS.filter((r) => r.status === 'Pending').length;
  const expSoon = BATCHES.filter((b) => b.status !== 'Expired' && daysBetween(TODAY, b.expDate) <= 60 && daysBetween(TODAY, b.expDate) >= 0).length;
  const pendingPO = PURCHASE_ORDERS.filter((p) => p.status === 'Sent to Supplier' || p.status === 'Partially Received').length;
  const pendingGRN = GRNS.filter((g) => g.status === 'Pending QC').length;

  const kpis = [
    { label: 'Active SKUs', value: totalSkus, delta: '4 new this month', tone: 'up' },
    { label: 'Total Stock Value', value: money(stockValue), delta: '2.1% vs last month', tone: 'up' },
    { label: 'Low Stock Alerts', value: lowStock, delta: lowStock > 0 ? 'Needs reorder' : 'All clear', tone: lowStock > 0 ? 'warn' : 'flat' },
    { label: 'Expiring ≤ 60 days', value: expSoon, delta: 'Review recommended', tone: expSoon > 0 ? 'warn' : 'flat' },
    { label: 'Open Purchase Orders', value: pendingPO, delta: 'Awaiting delivery', tone: 'flat' },
    { label: 'GRNs Pending QC', value: pendingGRN, delta: 'Action required', tone: pendingGRN > 0 ? 'warn' : 'flat' },
  ];

  const catChart = CATEGORIES.filter((c) => !c.parent).slice(0, 7).map((c) => ({ label: c.name.split(' ')[0], value: c.count }));
  const expiryBuckets = [
    { label: 'Expired', value: BATCHES.filter((b) => b.status === 'Expired').length, color: 'var(--critical)' },
    { label: '≤30d', value: BATCHES.filter((b) => b.status !== 'Expired' && daysBetween(TODAY, b.expDate) <= 30 && daysBetween(TODAY, b.expDate) >= 0).length, color: 'var(--critical)' },
    { label: '31-60d', value: BATCHES.filter((b) => b.status !== 'Expired' && daysBetween(TODAY, b.expDate) > 30 && daysBetween(TODAY, b.expDate) <= 60).length, color: 'var(--warning)' },
    { label: '61-90d', value: BATCHES.filter((b) => b.status !== 'Expired' && daysBetween(TODAY, b.expDate) > 60 && daysBetween(TODAY, b.expDate) <= 90).length, color: 'var(--warning)' },
    { label: '>90d', value: BATCHES.filter((b) => b.status !== 'Expired' && daysBetween(TODAY, b.expDate) > 90).length, color: 'var(--success)' },
  ];

  const recentActivity = STOCK_LEDGER.slice(0, 7).map((l) => ({
    title: `${l.type} — ${l.item}`,
    meta: `${l.store} · ${l.ref} · ${fmtDate(l.date)}`,
    muted: l.type.includes('Issue'),
  }));

  const lowStockRows = REORDER_SUGGESTIONS.filter((r) => r.status === 'Pending').slice(0, 6);
  const expiryRows = BATCHES
    .filter((b) => b.status !== 'Expired')
    .filter((b) => daysBetween(TODAY, b.expDate) <= 60 && daysBetween(TODAY, b.expDate) >= 0)
    .sort((a, b) => a.expDate - b.expDate)
    .slice(0, 6);

  return (
    <Layout>
    <div>
      <PageHead
        title="Inventory Dashboard"
        subtitle="Live overview of stock, procurement and pharmacy operations across all stores."
        // actions={
        //   <>
        //     <Button onClick={() => navigate('/inventory-reports')}>📊 View Reports</Button>
        //     <Button variant="primary" onClick={() => navigate('/purchase-requisition')}>＋ New Requisition</Button>
        //   </>
        // }
      />

      <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {kpis.map((k, i) => (
          <KpiCard key={i} {...k} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <Panel title="Items by Category" subtitle="Active SKU distribution across top categories">
            <BarChart data={catChart} />
          </Panel>
          <Panel
            title="Low Stock — Reorder Suggested"
            subtitle={`${lowStockRows.length} item(s) at or below reorder level`}
            headExtra={<Button size="sm" onClick={() => navigate('/pharmacy-integration/reorder-management')}>Manage →</Button>}
            flush
          >
            <DataTable
              columns={[
                { key: 'item', label: 'Item', render: (r) => (
                  <>
                    <span className="font-bold text-ink">{r.item}</span>
                    <div className="mono text-[11px] text-faint">{r.code}</div>
                  </>
                ) },
                { key: 'store', label: 'Store' },
                { key: 'current', label: 'On Hand', align: 'right' },
                { key: 'reorderLevel', label: 'Reorder Lvl', align: 'right' },
                { key: 'status', label: 'Status', render: () => <StatusBadge status="Pending" /> },
              ]}
              rows={lowStockRows}
              pageSize={6}
            />
          </Panel>
        </div>
        <div>
          <Panel
            title="Expiry Snapshot"
            subtitle="Batches by days-to-expiry"
            headExtra={<Button size="sm" onClick={() => navigate('/inventory/expiry-tracking')}>View all →</Button>}
          >
            <BarChart data={expiryBuckets} />
          </Panel>
          <Panel title="Recent Activity" subtitle="Latest stock ledger movements">
            <Timeline items={recentActivity} />
          </Panel>
        </div>
      </div>

      <Panel
        title="Expiring Soon — Next 60 Days"
        subtitle="Batches approaching expiry across all stores"
        headExtra={<Button size="sm" onClick={() => navigate('/inventory/expiry-tracking')}>Full report →</Button>}
        flush
      >
        <DataTable
          columns={[
            { key: 'itemName', label: 'Item', render: (r) => <span className="font-bold text-ink">{r.itemName}</span> },
            { key: 'no', label: 'Batch No.', render: (r) => <span className="mono">{r.no}</span> },
            { key: 'store', label: 'Store' },
            { key: 'expDate', label: 'Expiry', render: (r) => fmtDate(r.expDate) },
            { key: 'left', label: 'Days Left', align: 'right', render: (r) => {
              const d = daysBetween(TODAY, r.expDate);
              return <span className={`font-bold ${d <= 30 ? 'text-critical' : 'text-warning'}`}>{d}d</span>;
            } },
            { key: 'qtyRemaining', label: 'Qty', align: 'right' },
            { key: 'act', label: '', render: () => (
              <Button size="sm" onClick={(e) => { e.stopPropagation(); navigate('/transfers/quarantine'); }}>Quarantine</Button>
            ) },
          ]}
          rows={expiryRows}
          pageSize={6}
        />
      </Panel>
    </div>
    </Layout>
  );
}
