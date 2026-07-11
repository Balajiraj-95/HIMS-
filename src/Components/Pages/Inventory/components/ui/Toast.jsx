import { useUI } from '../../context/UIContext';

export default function Toast() {
  const { toastMsg } = useUI();
  return (
    <div
      className={`fixed bottom-6 left-1/2 z-[200] flex -translate-x-1/2 items-center gap-2 rounded-lg bg-ink px-[18px] py-2.5 text-[12.5px] font-semibold text-white shadow-2xl transition-all ${
        toastMsg ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-5 opacity-0'
      }`}
    >
      <span>✓</span>
      <span>{toastMsg}</span>
    </div>
  );
}
