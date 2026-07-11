import { useMemo, useState } from 'react';
import { PageHead, KpiCard, Panel, DataTable, Button } from '../../components/ui';
import { CURRENT_STOCK, STORES } from '../../data/mockData';
import { fmtDate, money } from '../../utils/format';
import { useItemDrawer } from '../shared/useItemDrawer';
import Layout from '../../../../Layout/Layout';

export default function CurrentStock() {
  const { openItemDrawerById } = useItemDrawer();
  const [storeFilter, setStoreFilter] = useState('');

  const rows = useMemo(
    () => (storeFilter ? CURRENT_STOCK.filter((s) => s.store === storeFilter) : CURRENT_STOCK),
    [storeFilter]
  );

  const cols = [
    { key: 'itemName', label: 'Item', render: (r) => (
      <>
        <span className="font-bold text-ink">{r.itemName}</span>
        <div className="mono text-[11px] text-faint">{r.itemCode}</div>
      </>
    ) },
    { key: 'store', label: 'Store' },
    { key: 'batchNo', label: 'Batch', render: (r) => <span className="mono">{r.batchNo}</span> },
    { key: 'expiry', label: 'Expiry', render: (r) => fmtDate(r.expiry) },
    { key: 'qtyOnHand', label: 'On Hand', align: 'right' },
    { key: 'qtyReserved', label: 'Reserved', align: 'right' },
    { key: 'qtyAvailable', label: 'Available', align: 'right', render: (r) => <b>{r.qtyAvailable}</b> },
    { key: 'value', label: 'Value', align: 'right', render: (r) => money(r.value) },
  ];

  return (
    <Layout>
    <div>
      <PageHead title="Current Stock" subtitle="Live inventory position across every store, batch and item." actions={<Button>⇩ Export</Button>} />
      <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <KpiCard label="Total Value" value={money(CURRENT_STOCK.reduce((a, s) => a + s.value, 0))} />
        <KpiCard label="Stock Lines" value={CURRENT_STOCK.length} />
        <KpiCard label="Reserved Units" value={CURRENT_STOCK.reduce((a, s) => a + s.qtyReserved, 0)} />
      </div>
      <Panel title="Stock Positions" flush>
        <DataTable
          columns={cols}
          rows={rows}
          pageSize={14}
          searchable
          searchPlaceholder="Search item, store, batch…"
          onRowClick={(r) => openItemDrawerById(r.itemId)}
          extraFilter={
            <select
              value={storeFilter}
              onChange={(e) => setStoreFilter(e.target.value)}
              className="rounded-md border border-border bg-white px-2.5 py-1.5 text-[12.5px] text-ink-soft outline-none focus:border-primary"
            >
              <option value="">All Stores</option>
              {STORES.map((s) => (
                <option key={s.code} value={s.name}>{s.name}</option>
              ))}
            </select>
          }
        />
      </Panel>
    </div>
    </Layout>
  );
}
