import { useMemo } from 'react';
import { PageHead, Panel, DataTable, Button, Badge, StatusBadge } from '../../components/ui';
import { useUI } from '../../context/UIContext';
import { STORES } from '../../data/mockData';
import { rand, pick, uid } from '../../utils/format';
import Layout from '../../../../Layout/Layout';

function generateBins() {
  const bins = [];
  STORES.filter((s) => s.status === 'Active').forEach((s) => {
    const n = rand(6, 14);
    for (let i = 0; i < n; i++) {
      const cap = rand(200, 1000);
      const occ = rand(0, cap);
      bins.push({
        id: bins.length + 1,
        code: uid(`BIN-${s.code}`, i + 1, 2),
        store: s.name,
        zone: pick(['Zone A', 'Zone B', 'Zone C', 'Cold Chain', 'Controlled Cage']),
        type: pick(['Shelf Rack', 'Floor Pallet', 'Refrigerator', 'Cage', 'Bin Drawer']),
        capacity: cap,
        occupancy: occ,
        coldChain: rand(1, 5) === 1,
      });
    }
  });
  return bins;
}

export default function StorageBins() {
  const { toast } = useUI();
  const bins = useMemo(generateBins, []);
  const activeStores = STORES.filter((s) => s.status === 'Active').length;

  const cols = [
    { key: 'code', label: 'Bin Code', render: (r) => <span className="mono font-bold text-ink">{r.code}</span> },
    { key: 'store', label: 'Store' },
    { key: 'zone', label: 'Zone', render: (r) => <Badge tone={r.zone.includes('Cold') || r.zone.includes('Controlled') ? 'warning' : 'neutral'}>{r.zone}</Badge> },
    { key: 'type', label: 'Bin Type' },
    { key: 'occupancy', label: 'Occupancy', render: (r) => {
      const pct = Math.round((r.occupancy / r.capacity) * 100);
      return (
        <div className="w-[110px]">
          <div className="h-1.5 overflow-hidden rounded-full bg-border-soft">
            <div className="h-full" style={{ width: `${pct}%`, background: pct > 85 ? 'var(--critical)' : 'var(--primary)' }} />
          </div>
          <div className="mt-0.5 text-[11px] text-faint">{r.occupancy}/{r.capacity}</div>
        </div>
      );
    } },
    { key: 'coldChain', label: 'Temp. Controlled', render: (r) => r.coldChain ? <StatusBadge status="Active" /> : <span className="text-faint">No</span> },
  ];

  return (
    <Layout>
    <div>
      <PageHead
        title="Storage Bins"
        subtitle="Bin-level racking and capacity configuration for every store."
        actions={<Button variant="primary" onClick={() => toast('Bin created')}>＋ Add Bin</Button>}
      />
      <Panel title="All Bins" subtitle={`${bins.length} bins across ${activeStores} active stores`} flush>
        <DataTable columns={cols} rows={bins} pageSize={12} searchable searchPlaceholder="Search bins…" />
      </Panel>
    </div>
    </Layout>
  );
}
