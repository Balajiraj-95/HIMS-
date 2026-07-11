import { SectionLanding } from '../../components/ui';
import { CURRENT_STOCK, BATCHES, STOCK_LEDGER } from '../../data/mockData';
import { money, daysBetween, TODAY } from '../../utils/format';

export default function InventoryLanding() {
  return (
    <SectionLanding
      title="Inventory"
      subtitle="Real-time stock position, batch tracking, expiry monitoring and full transaction ledger."
      kpis={[
        { label: 'Total Stock Value', value: money(CURRENT_STOCK.reduce((a, s) => a + s.value, 0)) },
        { label: 'Active Batches', value: BATCHES.filter((b) => b.status === 'Active').length },
        { label: 'Expired Batches', value: BATCHES.filter((b) => b.status === 'Expired').length, tone: 'down' },
        { label: 'Ledger Entries (30d)', value: STOCK_LEDGER.filter((l) => daysBetween(l.date, TODAY) <= 30).length },
      ]}
      cards={[
        { icon: '📊', title: 'Current Stock', desc: 'Live on-hand, reserved and available quantities by item, store and batch.', meta: `${CURRENT_STOCK.length} stock lines`, to: '/inventory/current-stock' },
        { icon: '🏷', title: 'Batch Management', desc: 'Every batch received, with manufacture date, expiry and remaining quantity.', meta: `${BATCHES.length} batches`, to: '/inventory/batch-management' },
        { icon: '⏳', title: 'Expiry Tracking', desc: 'Batches grouped by days-to-expiry with quarantine/return actions.', meta: 'Bucketed view', to: '/inventory/expiry-tracking' },
        { icon: '📜', title: 'Stock Ledger', desc: 'Full audit trail of every stock-affecting transaction.', meta: `${STOCK_LEDGER.length} entries`, to: '/inventory/stock-ledger' },
      ]}
    />
  );
}
