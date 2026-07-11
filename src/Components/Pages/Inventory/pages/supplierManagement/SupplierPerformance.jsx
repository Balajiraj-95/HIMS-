import Layout from '../../../../Layout/Layout';
import { PageHead, Panel, DataTable, BarChart } from '../../components/ui';
import { SUPPLIERS, seedShuffle } from '../../data/mockData';

export default function SupplierPerformance() {
  const topRated = seedShuffle(SUPPLIERS)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 6)
    .map((s) => ({ label: s.name.split(' ')[0], value: +s.rating }));

  const cols = [
    { key: 'name', label: 'Supplier' },
    { key: 'onTime', label: 'On-Time Delivery', align: 'right', render: (r) => (
      <span className="font-bold" style={{ color: r.onTime >= 90 ? 'var(--success)' : r.onTime >= 75 ? 'var(--warning)' : 'var(--critical)' }}>
        {r.onTime}%
      </span>
    ) },
    { key: 'rejection', label: 'Rejection Rate', align: 'right', render: (r) => (
      <span className="font-bold" style={{ color: r.rejection <= 3 ? 'var(--success)' : r.rejection <= 6 ? 'var(--warning)' : 'var(--critical)' }}>
        {r.rejection}%
      </span>
    ) },
    { key: 'leadTime', label: 'Avg. Lead Time', align: 'right', render: (r) => `${r.leadTime} days` },
    { key: 'rating', label: 'Overall Score', align: 'right', render: (r) => <b>★ {r.rating}</b> },
  ];

  return (
    <Layout>
    <div>
      <PageHead title="Supplier Performance" subtitle="Delivery reliability, quality and lead-time scorecards across all suppliers." />
      <Panel title="Top Rated Suppliers" subtitle="By overall score">
        <BarChart data={topRated} />
      </Panel>
      <Panel title="Performance Scorecard" flush>
        <DataTable columns={cols} rows={SUPPLIERS} pageSize={12} searchable searchPlaceholder="Search suppliers…" />
      </Panel>
    </div>
    </Layout>
  );
}
