import { useUI } from '../../context/UIContext';

export default function Drawer() {
  const { drawer, closeDrawer, setDrawerTab } = useUI();
  const open = !!drawer;

  return (
    <>
      <div
        className={`fixed inset-0 z-[90] bg-[rgba(15,22,35,0.35)] transition-opacity ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={closeDrawer}
      />
      <div
        className={`fixed right-0 top-0 z-[95] h-screen w-[560px] max-w-[92vw] transform bg-white shadow-2xl transition-transform duration-200 flex flex-col ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {drawer && (
          <>
            <div className="relative border-b border-border p-5">
              <button
                onClick={closeDrawer}
                className="absolute right-4 top-4 flex h-[30px] w-[30px] items-center justify-center rounded-md border border-border bg-white text-muted hover:text-ink"
              >
                ✕
              </button>
              <div className="text-[10.5px] font-extrabold uppercase tracking-wide text-accent">{drawer.eyebrow}</div>
              <div className="mt-1.5 text-[19px] font-extrabold text-ink">
                {drawer.title}
                {drawer.subMono ? (
                  <span className="mt-0.5 block font-mono text-[13px] font-medium text-muted">{drawer.subMono}</span>
                ) : null}
              </div>
            </div>
            <div className="flex gap-0 border-b border-border px-5">
              {Object.keys(drawer.tabs).map((k) => (
                <div
                  key={k}
                  onClick={() => setDrawerTab(k)}
                  className={`mr-[18px] cursor-pointer border-b-2 py-2.5 text-[12.5px] font-bold ${
                    drawer.activeTab === k ? 'border-primary text-primary' : 'border-transparent text-muted'
                  }`}
                >
                  {k}
                </div>
              ))}
            </div>
            <div className="flex-1 overflow-y-auto p-5">{drawer.tabs[drawer.activeTab]}</div>
          </>
        )}
      </div>
    </>
  );
}
