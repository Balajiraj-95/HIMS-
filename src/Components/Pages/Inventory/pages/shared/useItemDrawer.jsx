import { useUI } from '../../context/UIContext';
import { DataTable, StatusBadge, KVGrid, Button } from '../../components/ui';
import { ITEMS, CATEGORIES, CURRENT_STOCK, BATCHES, SUPPLIERS, seedShuffle } from '../../data/mockData';
import { money, rand } from '../../utils/format';

export function useItemDrawer() {
  const { openDrawer, toast } = useUI();

  function itemDetailTabs(item) {
    const stockRows = CURRENT_STOCK.filter((s) => s.itemId === item.id);
    const batchRows = BATCHES.filter((b) => b.itemId === item.id);
    return {
      Overview: (
        <div>
          <KVGrid pairs={[
            ['Item Code', <span className="mono">{item.code}</span>],
            ['Status', <StatusBadge status={item.status} />],
            ['Generic Name', item.generic],
            ['Category', CATEGORIES.find((c) => c.code === item.category)?.name || '—'],
            ['Dosage Form', item.form],
            ['Strength', item.strength],
            ['Unit of Measure', item.uom],
            ['Manufacturer', item.manufacturer],
            ['HSN Code', <span className="mono">{item.hsn}</span>],
            ['Storage Condition', item.storageCondition],
            ['Unit Cost', money(item.unitCost)],
            ['Controlled Substance', item.controlled ? <StatusBadge status="Restricted" /> : '—'],
          ]} />
          <div className="mt-5 border-t border-border-soft pt-3 text-[11px] font-extrabold uppercase tracking-wide text-faint">Reorder Rules</div>
          <div className="mt-2.5">
            <KVGrid pairs={[
              ['Reorder Level', `${item.reorderLevel} units`],
              ['Reorder Qty', `${item.reorderQty} units`],
              ['Maximum Level', `${item.maxLevel} units`],
              ['Total On Hand', `${stockRows.reduce((a, s) => a + s.qtyOnHand, 0)} units`],
            ]} />
          </div>
          <div className="my-4 h-px bg-border-soft" />
          <Button size="sm" onClick={() => toast('Item marked inactive')}>Deactivate</Button>
        </div>
      ),
      'Stock by Store': (
        <DataTable
          columns={[
            { key: 'store', label: 'Store' },
            { key: 'batchNo', label: 'Batch', render: (r) => <span className="mono">{r.batchNo}</span> },
            { key: 'qtyOnHand', label: 'On Hand', align: 'right' },
            { key: 'qtyReserved', label: 'Reserved', align: 'right' },
            { key: 'qtyAvailable', label: 'Available', align: 'right' },
            { key: 'value', label: 'Value', align: 'right', render: (r) => money(r.value) },
          ]}
          rows={stockRows}
          pageSize={20}
        />
      ),
      Batches: (
        <DataTable
          columns={[
            { key: 'no', label: 'Batch No.', render: (r) => <span className="mono">{r.no}</span> },
            { key: 'mfgDate', label: 'Mfg Date', render: (r) => new Date(r.mfgDate).toLocaleDateString('en-GB') },
            { key: 'expDate', label: 'Expiry', render: (r) => new Date(r.expDate).toLocaleDateString('en-GB') },
            { key: 'qtyRemaining', label: 'Qty Remaining', align: 'right' },
            { key: 'supplier', label: 'Supplier' },
            { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} /> },
          ]}
          rows={batchRows}
          pageSize={20}
        />
      ),
      Suppliers: (
        <DataTable
          columns={[
            { key: 'name', label: 'Supplier' },
            { key: 'code', label: 'Code', render: (r) => <span className="mono">{r.code}</span> },
            { key: 'rating', label: 'Rating', align: 'right', render: (r) => `★ ${r.rating}` },
            { key: 'leadTime', label: 'Lead Time', align: 'right', render: (r) => `${r.leadTime} days` },
          ]}
          rows={seedShuffle(SUPPLIERS).slice(0, rand(2, 4))}
          pageSize={10}
        />
      ),
    };
  }

  function openItemDrawerById(itemId) {
    const item = ITEMS.find((i) => i.id === itemId);
    if (!item) return;
    openDrawer({ eyebrow: 'Item Master', title: item.name, subMono: item.code, tabs: itemDetailTabs(item) });
  }

  return { openItemDrawerById };
}
