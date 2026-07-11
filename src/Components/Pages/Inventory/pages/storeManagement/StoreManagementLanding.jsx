import { SectionLanding } from '../../components/ui';
import { STORES } from '../../data/mockData';

export default function StoreManagementLanding() {
  return (
    <SectionLanding
      title="Store Management"
      subtitle="Physical store network, location hierarchy and bin-level storage configuration."
      kpis={[
        { label: 'Total Stores', value: STORES.length },
        { label: 'Active Stores', value: STORES.filter((s) => s.status === 'Active').length },
        { label: 'Storage Bins', value: 84 },
        { label: 'Facilities', value: 1 },
      ]}
      cards={[
        { icon: '🏬', title: 'Store List', desc: 'All pharmacy stores, ward satellites, OT stores and the central warehouse.', meta: `${STORES.length} stores`, to: '/store-management/store-list' },
        { icon: '🧭', title: 'Location Hierarchy', desc: 'Facility → building → floor → store → zone structure used for stock tracking.', meta: '5-level hierarchy', to: '/store-management/location-hierarchy' },
        { icon: '🗄', title: 'Storage Bins', desc: 'Bin-level racking configuration including capacity and cold-chain zones.', meta: '84 bins', to: '/store-management/storage-bins' },
      ]}
    />
  );
}
