import Layout from '../../../../Layout/Layout';
import { PageHead, Panel, DataTable, Badge, Button } from '../../components/ui';
import { STOCK_LEDGER } from '../../data/mockData';
import { fmtDate } from '../../utils/format';

function txTone(type) {
  if (type.includes('Receipt') || type.includes('In')) return 'success';
  if (type.includes('Issue') || type.includes('Out')) return 'critical';
  return 'info';
}

export default function StockLedger() {
  const cols = [
    { key: 'date', label: 'Date', render: (r) => fmtDate(r.date) },
    { key: 'item', label: 'Item', render: (r) => (
      <>
        <span className="font-bold text-ink">{r.item}</span>
        <div className="mono text-[11px] text-faint">{r.code}</div>
      </>
    ) },
    { key: 'store', label: 'Store' },
    { key: 'type', label: 'Transaction', render: (r) => <Badge tone={txTone(r.type)}>{r.type}</Badge> },
    { key: 'ref', label: 'Reference', render: (r) => <span className="mono">{r.ref}</span> },
    { key: 'qtyIn', label: 'Qty In', align: 'right', render: (r) => r.qtyIn ? <span className="font-bold text-success">+{r.qtyIn}</span> : '—' },
    { key: 'qtyOut', label: 'Qty Out', align: 'right', render: (r) => r.qtyOut ? <span className="font-bold text-critical">−{r.qtyOut}</span> : '—' },
    { key: 'balance', label: 'Balance', align: 'right', render: (r) => <b>{r.balance}</b> },
  ];

  return (
    <Layout>
    <div>
      <PageHead
        title="Stock Ledger"
        subtitle="Complete, chronological audit trail of every stock-affecting transaction."
        actions={<Button>⇩ Export CSV</Button>}
      />
      <Panel title="Transaction Log" subtitle={`${STOCK_LEDGER.length} entries in the last 45 days`} flush>
        <DataTable columns={cols} rows={STOCK_LEDGER} pageSize={16} searchable searchPlaceholder="Search item, reference, store…" />
      </Panel>
    </div>
    </Layout>
  );
}
