import Layout from '../../../../Layout/Layout';
import { PageHead, Panel, Badge } from '../../components/ui';

const TREE = [
  { name: 'City General Hospital', level: 'Facility', children: [
    { name: 'Block A — Outpatient', level: 'Building', children: [
      { name: 'Ground Floor', level: 'Floor', children: [
        { name: 'Main Pharmacy Store (STR-02)', level: 'Store', children: [
          { name: 'Zone A — Fast Moving', level: 'Zone' },
          { name: 'Zone B — Cold Chain', level: 'Zone' },
          { name: 'Zone C — Controlled Drugs Cage', level: 'Zone' },
        ] },
        { name: 'Outpatient Pharmacy (STR-07)', level: 'Store' },
      ] },
    ] },
    { name: 'Block B — Inpatient', level: 'Building', children: [
      { name: '1st Floor', level: 'Floor', children: [{ name: 'General Ward Store (STR-08)', level: 'Store' }] },
      { name: '3rd Floor — ICU', level: 'Floor', children: [{ name: 'ICU Satellite Store (STR-04)', level: 'Store' }] },
      { name: '4th Floor — Oncology', level: 'Floor', children: [{ name: 'Oncology Pharmacy (STR-06)', level: 'Store' }] },
    ] },
    { name: 'Block C — Surgical & Support', level: 'Building', children: [
      { name: 'Basement', level: 'Floor', children: [{ name: 'Central Warehouse (STR-01)', level: 'Store' }] },
      { name: '2nd Floor', level: 'Floor', children: [{ name: 'OT Store (STR-05)', level: 'Store' }] },
    ] },
    { name: 'Emergency Wing', level: 'Building', children: [{ name: 'Ground Floor', level: 'Floor', children: [{ name: 'Emergency Pharmacy (STR-03)', level: 'Store' }] }] },
  ] },
];

const LEVEL_TONE = { Facility: 'primary', Building: 'info', Floor: 'neutral', Store: 'success', Zone: 'warning' };

function Node({ node, depth }) {
  return (
    <div
      className={depth > 0 ? 'border-l border-border-soft pl-4' : ''}
      style={{ marginLeft: depth * 22 }}
    >
      <div className="flex items-center gap-2.5 py-2.5">
        <span
          className="text-ink"
          style={{
            fontWeight: depth < 2 ? 800 : 600,
            fontSize: depth === 0 ? '14.5px' : '13px',
            color: depth === 0 ? 'var(--ink)' : 'var(--ink-soft)',
          }}
        >
          {node.name}
        </span>
        <Badge tone={LEVEL_TONE[node.level] || 'neutral'}>{node.level}</Badge>
      </div>
      {(node.children || []).map((c) => (
        <Node key={c.name} node={c} depth={depth + 1} />
      ))}
    </div>
  );
}

export default function LocationHierarchy() {
  return (
    <Layout>
    <div>
      <PageHead
        title="Location Hierarchy"
        subtitle="Facility → building → floor → store → zone structure used for stock location tracking."
      />
      <Panel title="Facility Structure" subtitle="Click a store row elsewhere in the app to drill into stock at that location">
        {TREE.map((t) => <Node key={t.name} node={t} depth={0} />)}
      </Panel>
    </div>
    </Layout>
  );
}
